import { Router } from 'express';
import { analyzeEmail } from '../controllers/emailController';

const router = Router();

router.post('/analyze', analyzeEmail);

export default router;
