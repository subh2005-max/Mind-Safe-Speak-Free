import { Router } from 'express';
import { CompanionController } from './companion.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import {
  companionMinuteRateLimiter,
  companionHourlyRateLimiter
} from '../../middleware/rateLimit.middleware.js';
import { validateRequest } from '../../middleware/validation.middleware.js';
import { companionChatSchema } from '../../shared/schemas/index.js';

const router = Router();

router.post(
  '/chat',
  authMiddleware,
  companionMinuteRateLimiter,
  companionHourlyRateLimiter,
  validateRequest({ body: companionChatSchema }),
  CompanionController.sendMessage
);

export default router;
