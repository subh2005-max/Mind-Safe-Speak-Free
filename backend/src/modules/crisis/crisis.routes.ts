import { Router } from 'express';
import { CrisisController } from './crisis.controller.js';
import { validateRequest } from '../../middleware/validation.middleware.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { crisisAlertRateLimiter } from '../../middleware/rateLimit.middleware.js';
import { crisisAlertSchema } from '../../shared/schemas/index.js';
import { z } from 'zod';

const router = Router();

router.get('/resources', CrisisController.getResources);
router.post(
  '/evaluate',
  validateRequest({
    body: z.object({
      text: z.string().max(1000)
    })
  }),
  CrisisController.evaluate
);

// Design Doc: POST /v1/crisis/alert (3 per hour per user; never blocks helpline buttons)
router.post(
  '/alert',
  authMiddleware,
  crisisAlertRateLimiter,
  validateRequest({ body: crisisAlertSchema }),
  CrisisController.createAlert
);

export default router;
