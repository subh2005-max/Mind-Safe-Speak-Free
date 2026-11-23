import { Router } from 'express';
import { CrisisController } from './crisis.controller.js';
import { validateRequest } from '../../middleware/validation.middleware.js';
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

export default router;
