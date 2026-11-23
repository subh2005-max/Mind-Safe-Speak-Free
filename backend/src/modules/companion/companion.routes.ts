import { Router } from 'express';
import { CompanionController } from './companion.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { companionRateLimiter } from '../../middleware/rateLimit.middleware.js';
import { validateRequest } from '../../middleware/validation.middleware.js';
import { companionChatSchema } from '../../shared/schemas/index.js';

const router = Router();

router.post(
  '/chat',
  authMiddleware,
  companionRateLimiter,
  validateRequest({ body: companionChatSchema }),
  CompanionController.sendMessage
);

export default router;
