import { Router } from 'express';
import { MessageController } from './message.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { requireGuidelines } from '../../middleware/guidelines.middleware.js';
import { messageRateLimiter } from '../../middleware/rateLimit.middleware.js';
import { validateRequest } from '../../middleware/validation.middleware.js';
import { sendMessageSchema, messagesQuerySchema } from '../../shared/schemas/index.js';

const router = Router();

router.get(
  '/:id/messages',
  authMiddleware,
  requireGuidelines,
  validateRequest({ query: messagesQuerySchema }),
  MessageController.getHistory
);

router.post(
  '/:id/messages',
  authMiddleware,
  requireGuidelines,
  messageRateLimiter,
  validateRequest({ body: sendMessageSchema }),
  MessageController.send
);

export default router;
