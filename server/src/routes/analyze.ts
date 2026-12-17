import { Router } from 'express';
import { analyzeUrl, getJobStatus } from '../controllers/analyzeController';
import { optionalAuthenticateToken } from '../middleware/optionalAuth';
import { validateScanRequest } from '../middleware/securityHardening';
import { checkPlanLimits } from '../middleware/subscriptionMiddleware';

const router = Router();

router.post('/',
    optionalAuthenticateToken,
    checkPlanLimits,
    validateScanRequest,
    analyzeUrl
);

router.get('/status/:jobId', getJobStatus);

export default router;
