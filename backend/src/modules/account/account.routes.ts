import { Router } from 'express';
import { AccountController } from './account.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';

const router = Router();

router.delete('/me', authMiddleware, AccountController.deleteMyAccount);

export default router;
