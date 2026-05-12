import validator from 'validator';

export const validateSignup = (body) => {
  const errors = [];
  if (!body.name || body.name.trim().length < 2) errors.push('Name must be at least 2 characters');
  if (!body.email || !validator.isEmail(body.email)) errors.push('A valid email is required');
  if (!body.password || body.password.length < 8) errors.push('Password must be at least 8 characters');
  return errors;
};

export const validateLogin = (body) => {
  const errors = [];
  if (!body.email || !validator.isEmail(body.email)) errors.push('A valid email is required');
  if (!body.password) errors.push('Password is required');
  return errors;
};

export const validateScan = (body) => {
  const errors = [];
  if (!['message', 'url', 'job'].includes(body.type)) errors.push('Type must be message, url, or job');
  if (!body.content || body.content.trim().length < 6) errors.push('Content must be at least 6 characters');
  if (body.content && body.content.length > 12000) errors.push('Content must be 12,000 characters or fewer');
  return errors;
};
