import { isFallbackMode } from '../config/db.js';
import { User } from '../models/User.js';
import { createMemoryUserModel } from '../utils/memoryStore.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { signToken } from '../utils/token.js';

const authResponse = (user) => {
  const payload = typeof user.toJSON === 'function' ? user.toJSON() : { ...user };
  delete payload.password;
  return {
    token: signToken(user._id),
    user: payload
  };
};

export const signup = asyncHandler(async (req, res) => {
  const userModel = isFallbackMode() ? createMemoryUserModel() : User;
  const existing = await userModel.findOne({ email: req.body.email });
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists');
  }

  const user = await userModel.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
    organization: req.body.organization || ''
  });

  res.status(201).json(authResponse(user));
});

export const login = asyncHandler(async (req, res) => {
  const userModel = isFallbackMode() ? createMemoryUserModel() : User;
  const user = isFallbackMode()
    ? await userModel.findOne({ email: req.body.email })
    : await User.findOne({ email: req.body.email }).select('+password');
  if (!user || !(await user.comparePassword(req.body.password))) {
    throw new ApiError(401, 'Invalid email or password');
  }

  res.json(authResponse(user));
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({ user: req.user });
});

export const updateMe = asyncHandler(async (req, res) => {
  const allowed = ['name', 'organization', 'alertEmails'];
  for (const key of allowed) {
    if (req.body[key] !== undefined) {
      req.user[key] = req.body[key];
    }
  }

  await req.user.save();
  res.json({ user: req.user });
});
