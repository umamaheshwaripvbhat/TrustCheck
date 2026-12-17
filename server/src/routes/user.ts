import { Router } from 'express';
import {
    getUserStats,
    getUserSettings,
    updateUserSettings,
    updatePassword,
    deleteAccount
} from '../controllers/userController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.get('/stats', authenticateToken, getUserStats);
router.get('/settings', authenticateToken, getUserSettings);
router.put('/settings', authenticateToken, updateUserSettings);
router.put('/password', authenticateToken, updatePassword);
router.delete('/account', authenticateToken, deleteAccount);

export default router;
