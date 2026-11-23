import { Router } from 'express';
import { IntakeController } from './intake.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { validateRequest } from '../../middleware/validation.middleware.js';
import { intakeSubmitSchema } from '../../shared/schemas/index.js';

const router = Router();

router.post(
  '/submit',
  authMiddleware,
  validateRequest({ body: intakeSubmitSchema }),
  IntakeController.submit
);

export default router;
