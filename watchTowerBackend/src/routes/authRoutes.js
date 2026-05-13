import { Router } from 'express';
import { getMe, login, signup, updateMe } from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { validateLogin, validateSignup } from '../utils/validators.js';

export const authRoutes = Router();

authRoutes.post('/signup', validateBody(validateSignup), signup);
authRoutes.post('/login', validateBody(validateLogin), login);
authRoutes.get('/me', requireAuth, getMe);
authRoutes.patch('/me', requireAuth, updateMe);
