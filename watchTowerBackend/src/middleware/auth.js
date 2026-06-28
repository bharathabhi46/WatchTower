import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { isFallbackMode } from '../config/db.js';
import { User } from '../models/User.js';
import { createMemoryUserModel } from '../utils/memoryStore.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const requireAuth = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    throw new ApiError(401, 'Authentication token is required');
  }

  const decoded = jwt.verify(token, env.jwtSecret);
  const userModel = isFallbackMode() ? createMemoryUserModel() : User;
  const user = await userModel.findById(decoded.sub);

  if (!user) {
    throw new ApiError(401, 'User no longer exists');
  }

  req.user = user;
  next();
});
