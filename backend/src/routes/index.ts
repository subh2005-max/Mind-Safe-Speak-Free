import { Router } from 'express';
import authRoutes from '../modules/auth/auth.routes.js';
import userRoutes from '../modules/users/user.routes.js';
import onboardingRoutes from '../modules/onboarding/onboarding.routes.js';
import intakeRoutes from '../modules/intake/intake.routes.js';
import roomRoutes from '../modules/rooms/room.routes.js';
import messageRoutes from '../modules/messages/message.routes.js';
import moderationRoutes from '../modules/moderation/moderation.routes.js';
import companionRoutes from '../modules/companion/companion.routes.js';
import crisisRoutes from '../modules/crisis/crisis.routes.js';
import volunteerRoutes from '../modules/volunteers/volunteer.routes.js';
import alertRoutes from '../modules/alerts/alert.routes.js';
import resourceRoutes from '../modules/resources/resource.routes.js';
import adminRoutes from '../modules/admin/admin.routes.js';
import accountRoutes from '../modules/account/account.routes.js';

// Import tool definitions to register them
import '../modules/tools/breathing.tool.js';
import '../modules/tools/journal.tool.js';
import '../modules/tools/suggest-room.tool.js';
import '../modules/tools/volunteer.tool.js';

const v1Router = Router();

v1Router.use('/auth', authRoutes);
v1Router.use('/users', userRoutes);
v1Router.use('/onboarding', onboardingRoutes);
v1Router.use('/intake', intakeRoutes);
v1Router.use('/rooms', roomRoutes);
v1Router.use('/rooms', messageRoutes); // Mounts /rooms/:roomId/messages
v1Router.use('/moderation', moderationRoutes);
v1Router.use('/companion', companionRoutes);
v1Router.use('/crisis', crisisRoutes);
v1Router.use('/volunteers', volunteerRoutes);
v1Router.use('/alerts', alertRoutes);
v1Router.use('/resources', resourceRoutes);
v1Router.use('/admin', adminRoutes);
v1Router.use('/account', accountRoutes);

export default v1Router;
