import { Router } from 'express';
import {
    getPlatformMetrics,
    getAllReports,
    deleteReport,
    updateUserRole
} from '../controllers/adminController';
import { authenticateToken, isAdmin } from '../middleware/authMiddleware';

const router = Router();

// All routes here require ADMIN role
router.use(authenticateToken);
router.use(isAdmin);

router.get('/metrics', getPlatformMetrics);
router.get('/reports', getAllReports);
router.delete('/reports/:id', deleteReport);
router.post('/user/role', updateUserRole);

export default router;
