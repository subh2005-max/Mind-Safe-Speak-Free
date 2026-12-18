import { Router } from 'express';
import { AuthController } from './auth.controller.js';
import { validateRequest } from '../../middleware/validation.middleware.js';
import {
  authIpRateLimiter,
  authEmailRateLimiter,
  authVerifyRateLimiter
} from '../../middleware/rateLimit.middleware.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { emailAuthSchema, verifyEmailSchema } from '../../shared/schemas/index.js';

const router = Router();

router.post(
  '/send-verification',
  validateRequest({ body: emailAuthSchema }),
  authIpRateLimiter,
  authEmailRateLimiter,
  AuthController.sendVerification
);

router.post(
  '/verify',
  authVerifyRateLimiter,
  validateRequest({ body: verifyEmailSchema }),
  AuthController.verifyVerification
);

router.get('/session', authMiddleware, AuthController.getSession);

export default router;
