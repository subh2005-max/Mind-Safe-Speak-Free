import { Router } from 'express';
import { AlertController } from './alert.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { moderatorMiddleware } from '../../middleware/admin.middleware.js';
import { validateRequest } from '../../middleware/validation.middleware.js';
import { volunteerAlertSchema } from '../../shared/schemas/index.js';

const router = Router();

router.post(
  '/',
  authMiddleware,
  validateRequest({ body: volunteerAlertSchema }),
  AlertController.create
);

router.get('/active', authMiddleware, moderatorMiddleware, AlertController.list);

export default router;
