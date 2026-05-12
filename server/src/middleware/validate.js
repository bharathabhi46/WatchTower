import { ApiError } from '../utils/ApiError.js';

export const validateBody = (schema) => (req, _res, next) => {
  const errors = schema(req.body);
  if (errors.length > 0) {
    throw new ApiError(400, 'Validation failed', errors);
  }
  next();
};
