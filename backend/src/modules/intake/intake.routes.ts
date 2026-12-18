import { Router } from 'express';
import { IntakeController } from './intake.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { validateRequest } from '../../middleware/validation.middleware.js';
import { intakeSubmitSchema } from '../../shared/schemas/index.js';

const router = Router();

// Design Doc endpoint: POST /v1/intake
router.post(
  '/',
  authMiddleware,
  validateRequest({ body: intakeSubmitSchema }),
  IntakeController.submit
);

// Legacy alias: POST /v1/intake/submit
router.post(
  '/submit',
  authMiddleware,
  validateRequest({ body: intakeSubmitSchema }),
  IntakeController.submit
);

export default router;
