import { Router } from 'express';
import { AdminController } from './admin.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { adminMiddleware } from '../../middleware/admin.middleware.js';

const router = Router();

router.get('/metrics', authMiddleware, adminMiddleware, AdminController.getMetrics);

export default router;
