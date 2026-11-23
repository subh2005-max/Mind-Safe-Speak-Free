import { Router } from 'express';
import { UserController } from './user.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { validateRequest } from '../../middleware/validation.middleware.js';
import { z } from 'zod';
import { ALLOWED_MASCOTS } from '../../shared/constants/index.js';

const router = Router();

router.get('/me', authMiddleware, UserController.getMyProfile);
router.post('/generate-alias', UserController.generateAlias);
router.patch(
  '/me/mascot',
  authMiddleware,
  validateRequest({
    body: z.object({
      mascot: z.enum(ALLOWED_MASCOTS)
    })
  }),
  UserController.updateMascot
);

export default router;
