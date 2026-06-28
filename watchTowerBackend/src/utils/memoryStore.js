import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';

const users = [];
const scans = [];

const createUserDoc = async (data) => {
  const password = typeof data.password === 'string' ? data.password : '';
  const hashedPassword = await bcrypt.hash(password, 12);
  const now = new Date();
  return {
    _id: data._id || crypto.randomUUID(),
    name: data.name || '',
    email: data.email || '',
    password: hashedPassword,
    organization: data.organization || '',
    role: data.role || 'user',
    alertEmails: Array.isArray(data.alertEmails) ? data.alertEmails : [],
    createdAt: data.createdAt || now,
    updatedAt: data.updatedAt || now,
    async save() {
      this.updatedAt = new Date();
      return this;
    },
    async comparePassword(candidate) {
      return bcrypt.compare(candidate, this.password);
    },
    toJSON() {
      const { password: _password, ...rest } = this;
      return rest;
    }
  };
};

const createScanDoc = (data) => ({
  _id: data._id || crypto.randomUUID(),
  user: data.user,
  type: data.type,
  content: data.content,
  riskScore: data.riskScore,
  verdict: data.verdict,
  category: data.category || 'Unknown',
  signals: Array.isArray(data.signals) ? data.signals : [],
  explanation: data.explanation || '',
  suggestions: Array.isArray(data.suggestions) ? data.suggestions : [],
  model: data.model || 'heuristic',
  saved: Boolean(data.saved),
  emailed: Boolean(data.emailed),
  createdAt: data.createdAt || new Date(),
  updatedAt: data.updatedAt || new Date(),
  async save() {
    this.updatedAt = new Date();
    return this;
  }
});

const getUserById = (id) => users.find((user) => String(user._id) === String(id));
const getUserByEmail = (email) => users.find((user) => String(user.email).toLowerCase() === String(email).toLowerCase());

export const resetMemoryStore = () => {
  users.splice(0, users.length);
  scans.splice(0, scans.length);
};

export const createMemoryUserModel = () => ({
  async findOne(query = {}) {
    if (query.email) return getUserByEmail(query.email);
    if (query._id) return getUserById(query._id);
    return null;
  },
  async findById(id) {
    return getUserById(id);
  },
  async create(payload) {
    const doc = await createUserDoc(payload);
    users.push(doc);
    return doc;
  }
});

const toPlainDoc = (doc) => ({ ...doc });

const applyMatch = (doc, match = {}) => {
  return Object.entries(match).every(([key, value]) => {
    if (key === 'user') {
      return String(doc.user) === String(value);
    }
    if (key === 'saved') {
      return Boolean(doc.saved) === Boolean(value);
    }
    if (key === 'type') {
      return doc.type === value;
    }
    if (key === '_id') {
      return String(doc._id) === String(value);
    }
    return doc[key] === value;
  });
};

const getScanValue = (doc, expr) => {
  if (expr === 1) return 1;
  if (typeof expr === 'number') return expr;
  if (expr && typeof expr === 'string' && expr.startsWith('$')) return doc[expr.slice(1)];
  if (expr && typeof expr === 'object' && expr.$cond) {
    const [condition, trueValue, falseValue] = expr.$cond;
    const passes = evaluateCondition(doc, condition);
    return passes ? getScanValue(doc, trueValue) : getScanValue(doc, falseValue);
  }
  return expr;
};

const evaluateCondition = (doc, condition) => {
  if (!condition || typeof condition !== 'object') return Boolean(condition);
  if (condition.$gte) {
    const [field, value] = condition.$gte;
    return doc[field.slice(1)] >= value;
  }
  return false;
};

export const createMemoryScanModel = () => ({
  async create(payload) {
    const doc = createScanDoc(payload);
    scans.push(doc);
    return doc;
  },
  async find(query = {}) {
    const docs = scans.filter((doc) => applyMatch(doc, query));
    return docs.map(toPlainDoc);
  },
  async findOne(query = {}) {
    return scans.find((doc) => applyMatch(doc, query)) || null;
  },
  async countDocuments(query = {}) {
    return scans.filter((doc) => applyMatch(doc, query)).length;
  },
  async aggregate(pipeline = []) {
    const match = pipeline.find((stage) => stage.$match)?.$match || {};
    const filtered = scans.filter((doc) => applyMatch(doc, match));

    const groupStage = pipeline.find((stage) => stage.$group);
    if (groupStage?.$group) {
      const group = groupStage.$group;
      const groups = new Map();
      for (const doc of filtered) {
        const key = group._id === null ? '__global__' : group._id === '$type' ? doc.type : '__global__';
        if (!groups.has(key)) {
          groups.set(key, { _id: key === '__global__' ? null : key });
        }
        const entry = groups.get(key);
        if (group.count) {
          entry.count = (entry.count || 0) + 1;
        }
        if (group.averageRisk) {
          entry.averageRisk = ((entry.averageRisk || 0) * (entry.count || 0) + doc.riskScore) / ((entry.count || 0) + 1);
        }
        if (group.total) {
          entry.total = (entry.total || 0) + 1;
        }
        if (group.highRisk) {
          entry.highRisk = (entry.highRisk || 0) + (doc.riskScore >= 65 ? 1 : 0);
        }
        if (group.saved) {
          entry.saved = (entry.saved || 0) + (doc.saved ? 1 : 0);
        }
      }
      return Array.from(groups.values()).map((entry) => ({ ...entry }));
    }

    const bucketStage = pipeline.find((stage) => stage.$bucket);
    if (bucketStage?.$bucket) {
      const { boundaries, default: defaultValue } = bucketStage.$bucket;
      const buckets = boundaries.map((boundary) => ({ _id: boundary, count: 0 }));
      for (const doc of filtered) {
        let bucketId = defaultValue;
        for (let index = 0; index < boundaries.length; index += 1) {
          if (doc.riskScore < boundaries[index]) {
            bucketId = boundaries[index - 1] ?? defaultValue;
            break;
          }
        }
        const target = buckets.find((bucket) => bucket._id === bucketId);
        if (target) {
          target.count += 1;
        }
      }
      return buckets.filter((bucket) => bucket.count > 0);
    }

    return filtered.map(toPlainDoc);
  }
});
