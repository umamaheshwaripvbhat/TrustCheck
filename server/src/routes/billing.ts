import express from 'express';
import { createCheckoutSession, handleWebhook } from '../controllers/subscriptionController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/create-checkout-session', authenticateToken, createCheckoutSession);
router.post('/webhook', express.raw({ type: 'application/json' }), handleWebhook);

export default router;
