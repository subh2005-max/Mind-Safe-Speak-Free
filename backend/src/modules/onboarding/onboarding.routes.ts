import { Router } from 'express';
import { OnboardingController } from './onboarding.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { validateRequest } from '../../middleware/validation.middleware.js';
import { profileCreationSchema } from '../../shared/schemas/index.js';

const router = Router();

router.post(
  '/complete',
  authMiddleware,
  validateRequest({ body: profileCreationSchema }),
  OnboardingController.complete
);

export default router;
