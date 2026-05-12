import { Router } from 'express';
import { downloadReport, savedReports } from '../controllers/reportController.js';
import { requireAuth } from '../middleware/auth.js';

export const reportRoutes = Router();

reportRoutes.use(requireAuth);
reportRoutes.get('/saved', savedReports);
reportRoutes.get('/:id/download', downloadReport);
