import { Router } from 'express';
import { analyzeScan, getScan, getStats, listScans, toggleSaved } from '../controllers/scanController.js';
import { requireAuth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { validateScan } from '../utils/validators.js';

export const scanRoutes = Router();

scanRoutes.use(requireAuth);
scanRoutes.post('/analyze', validateBody(validateScan), analyzeScan);
scanRoutes.get('/', listScans);
scanRoutes.get('/stats', getStats);
scanRoutes.get('/:id', getScan);
scanRoutes.patch('/:id/save', toggleSaved);
