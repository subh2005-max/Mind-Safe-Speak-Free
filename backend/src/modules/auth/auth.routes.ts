import { Router } from 'express';
import { AuthController } from './auth.controller.js';
import { validateRequest } from '../../middleware/validation.middleware.js';
import { authRateLimiter } from '../../middleware/rateLimit.middleware.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { emailAuthSchema } from '../../shared/schemas/index.js';

const router = Router();

router.post(
  '/send-verification',
  authRateLimiter,
  validateRequest({ body: emailAuthSchema }),
  AuthController.sendVerification
);

router.get('/session', authMiddleware, AuthController.getSession);

export default router;
