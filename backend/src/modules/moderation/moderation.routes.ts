import { Router } from 'express';
import { ModerationController } from './moderation.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { moderatorMiddleware } from '../../middleware/admin.middleware.js';
import { reportRateLimiter } from '../../middleware/rateLimit.middleware.js';
import { validateRequest } from '../../middleware/validation.middleware.js';
import { messageReportSchema, moderationActionSchema } from '../../shared/schemas/index.js';

const router = Router();

// Legacy student-accessible report endpoint
router.post(
  '/report',
  authMiddleware,
  reportRateLimiter,
  validateRequest({ body: messageReportSchema }),
  ModerationController.report
);

// Moderator-protected queue & action endpoints (mounted at /v1/mod and /v1/moderation)
router.get('/queue', authMiddleware, moderatorMiddleware, ModerationController.getQueue);

router.post(
  '/actions',
  authMiddleware,
  moderatorMiddleware,
  validateRequest({ body: moderationActionSchema }),
  ModerationController.actOnReport
);

router.post(
  '/queue/:reportId/action',
  authMiddleware,
  moderatorMiddleware,
  validateRequest({ body: moderationActionSchema }),
  ModerationController.actOnReport
);

export default router;
