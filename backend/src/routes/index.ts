import { Router } from 'express';
import authRoutes from '../modules/auth/auth.routes.js';
import userRoutes from '../modules/users/user.routes.js';
import { UserController } from '../modules/users/user.controller.js';
import onboardingRoutes from '../modules/onboarding/onboarding.routes.js';
import intakeRoutes from '../modules/intake/intake.routes.js';
import roomRoutes from '../modules/rooms/room.routes.js';
import messageRoutes from '../modules/messages/message.routes.js';
import moderationRoutes from '../modules/moderation/moderation.routes.js';
import { ModerationController } from '../modules/moderation/moderation.controller.js';
import companionRoutes from '../modules/companion/companion.routes.js';
import crisisRoutes from '../modules/crisis/crisis.routes.js';
import volunteerRoutes from '../modules/volunteers/volunteer.routes.js';
import alertRoutes from '../modules/alerts/alert.routes.js';
import resourceRoutes from '../modules/resources/resource.routes.js';
import adminRoutes from '../modules/admin/admin.routes.js';
import accountRoutes from '../modules/account/account.routes.js';
import { AccountController } from '../modules/account/account.controller.js';
import configRoutes from '../modules/config/config.routes.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { reportRateLimiter } from '../middleware/rateLimit.middleware.js';
import { validateRequest } from '../middleware/validation.middleware.js';
import {
  createProfileSchema,
  guidelinesAcceptSchema,
  messageIdParamSchema,
  messageReportSchema
} from '../shared/schemas/index.js';

// Import tool definitions to register them
import '../modules/tools/breathing.tool.js';
import '../modules/tools/journal.tool.js';
import '../modules/tools/suggest-room.tool.js';
import '../modules/tools/volunteer.tool.js';

const v1Router = Router();

// Design Doc documented top-level routes under /v1
v1Router.use('/config', configRoutes);
v1Router.get('/alias/suggest', UserController.suggestAliases);
v1Router.post(
  '/profile',
  authMiddleware,
  validateRequest({ body: createProfileSchema }),
  UserController.createProfile
);
v1Router.post(
  '/guidelines/accept',
  authMiddleware,
  validateRequest({ body: guidelinesAcceptSchema }),
  UserController.acceptGuidelines
);
v1Router.post(
  '/messages/:id/report',
  authMiddleware,
  reportRateLimiter,
  validateRequest({ params: messageIdParamSchema, body: messageReportSchema }),
  ModerationController.report
);
v1Router.delete('/me', authMiddleware, AccountController.deleteMyAccount);

// Modular routes (including Design Doc /v1/intake, /v1/rooms, /v1/companion, /v1/crisis, /v1/mod)
v1Router.use('/auth', authRoutes);
v1Router.use('/users', userRoutes);
v1Router.use('/onboarding', onboardingRoutes);
v1Router.use('/intake', intakeRoutes);
v1Router.use('/rooms', roomRoutes);
v1Router.use('/rooms', messageRoutes); // Mounts /rooms/:id/messages
v1Router.use('/mod', moderationRoutes);
v1Router.use('/moderation', moderationRoutes);
v1Router.use('/companion', companionRoutes);
v1Router.use('/crisis', crisisRoutes);
v1Router.use('/volunteers', volunteerRoutes);
v1Router.use('/alerts', alertRoutes);
v1Router.use('/resources', resourceRoutes);
v1Router.use('/admin', adminRoutes);
v1Router.use('/account', accountRoutes);

export default v1Router;
