import { Router } from 'express';
import { MessageController } from './message.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { validateRequest } from '../../middleware/validation.middleware.js';
import { sendMessageSchema } from '../../shared/schemas/index.js';

const router = Router();

router.get('/:roomId/messages', MessageController.getHistory);
router.post(
  ('/:roomId/messages'),
  authMiddleware,
  validateRequest({ body: sendMessageSchema }),
  MessageController.send
);

export default router;
