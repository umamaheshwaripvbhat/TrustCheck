import { Router } from 'express';
import { createReport, getReports, voteReport } from '../controllers/reportController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.get('/', getReports);
router.post('/', authenticateToken, createReport);
router.post('/vote/:id', authenticateToken, voteReport);

export default router;
