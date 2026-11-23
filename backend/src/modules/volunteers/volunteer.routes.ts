import { Router } from 'express';
import { VolunteerController } from './volunteer.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';

const router = Router();

router.get('/status', authMiddleware, VolunteerController.getStatus);
router.post('/register', authMiddleware, VolunteerController.register);

export default router;
