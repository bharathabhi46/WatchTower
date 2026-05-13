const scamPatterns = [
  { regex: /\burgent\b|\bimmediately\b|\blast chance\b/i, signal: 'Creates urgency or pressure', points: 14 },
  { regex: /\bverify\b.*\baccount\b|\bpassword\b|\blogin\b/i, signal: 'Requests credential or account verification', points: 18 },
  { regex: /\bwire transfer\b|\bgift card\b|\bcrypto\b|\bbitcoin\b|\busdt\b/i, signal: 'Requests hard-to-recover payment method', points: 22 },
  { regex: /\bprize\b|\bwinner\b|\blottery\b|\bclaim\b/i, signal: 'Promises prize or unexpected reward', points: 16 },
  { regex: /\bssn\b|\bsocial security\b|\bbank account\b|\botp\b|\b2fa\b/i, signal: 'Requests sensitive personal or financial data', points: 24 },
  { regex: /\bkindly\b|\bdear customer\b|\bdear applicant\b/i, signal: 'Uses generic or scripted wording', points: 8 },
  { regex: /\bremote job\b|\btraining fee\b|\bequipment fee\b|\bprocessing fee\b/i, signal: 'Job post includes common hiring-scam payment language', points: 20 },
  { regex: /\btelegram\b|\bwhatsapp\b|\bsignal\b/i, signal: 'Moves conversation to private messaging channels', points: 12 }
];

const riskyTlds = ['.zip', '.mov', '.top', '.xyz', '.click', '.support', '.work'];

const verdictForScore = (score) => {
  if (score >= 85) return 'Critical';
  if (score >= 65) return 'High Risk';
  if (score >= 35) return 'Suspicious';
  return 'Low Risk';
};

const categoryFor = (type, content) => {
  if (type === 'url') return 'Phishing URL';
  if (type === 'job') return 'Fake Job Post';
  if (/\bcrypto\b|\bbitcoin\b|\binvestment\b|\breturns\b/i.test(content)) return 'Investment Scam';
  if (/\bverify\b|\bpassword\b|\blogin\b/i.test(content)) return 'Credential Phishing';
  if (/\bprize\b|\blottery\b|\bwinner\b/i.test(content)) return 'Prize Scam';
  return 'General Scam Risk';
};

export const heuristicAnalyze = ({ type, content }) => {
  const normalized = content.trim();
  const signals = [];
  let score = type === 'url' ? 18 : 10;

  for (const pattern of scamPatterns) {
    if (pattern.regex.test(normalized)) {
      score += pattern.points;
      signals.push(pattern.signal);
    }
  }

  if (type === 'url') {
    try {
      const url = new URL(normalized.startsWith('http') ? normalized : `https://${normalized}`);
      if (url.hostname.split('.').length > 3) {
        score += 10;
        signals.push('Uses a deep or unusual subdomain');
      }
      if (riskyTlds.some((tld) => url.hostname.endsWith(tld))) {
        score += 16;
        signals.push('Uses a high-abuse top-level domain');
      }
      if (/\d+\.\d+\.\d+\.\d+/.test(url.hostname)) {
        score += 18;
        signals.push('Uses an IP address instead of a recognizable domain');
      }
      if (url.hostname.includes('-') || url.hostname.length > 32) {
        score += 8;
        signals.push('Domain structure may be trying to imitate a brand');
      }
    } catch {
      score += 20;
      signals.push('URL is malformed or intentionally obfuscated');
    }
  }

  if (type === 'job' && !/\bcompany\b|\bsalary\b|\bexperience\b|\brole\b/i.test(normalized)) {
    score += 10;
    signals.push('Job post lacks standard hiring details');
  }

  score = Math.min(100, score);

  if (signals.length === 0) {
    signals.push('No strong scam indicators were found, but manual verification is still recommended');
  }

  return {
    riskScore: score,
    verdict: verdictForScore(score),
    category: categoryFor(type, normalized),
    signals,
    explanation:
      score >= 65
        ? 'The content contains multiple high-risk scam indicators, including pressure tactics, sensitive-data requests, or unsafe payment patterns.'
        : 'The content has limited scam indicators. WatchTower still recommends verifying the sender, domain, and request through an independent trusted channel.',
    suggestions: [
      'Do not share passwords, OTPs, bank details, or identity documents through links or chat.',
      'Verify the sender or organization using an official website, phone number, or known contact.',
      'Avoid payments through gift cards, cryptocurrency, wire transfer, or processing fees.',
      'Preserve the message and report it to the relevant platform or security team if risk remains.'
    ],
    model: 'heuristic'
  };
};

export const normalizeAiResult = (result, fallback) => {
  const score = Number.isFinite(Number(result.riskScore)) ? Math.max(0, Math.min(100, Number(result.riskScore))) : fallback.riskScore;
  return {
    riskScore: score,
    verdict: result.verdict || verdictForScore(score),
    category: result.category || fallback.category,
    signals: Array.isArray(result.signals) && result.signals.length ? result.signals.slice(0, 8) : fallback.signals,
    explanation: result.explanation || fallback.explanation,
    suggestions: Array.isArray(result.suggestions) && result.suggestions.length ? result.suggestions.slice(0, 6) : fallback.suggestions
  };
};
