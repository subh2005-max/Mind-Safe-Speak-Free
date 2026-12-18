import { Router } from 'express';
import { RoomController } from './room.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { requireGuidelines } from '../../middleware/guidelines.middleware.js';

const router = Router();

router.get('/', RoomController.list);
router.get('/:id', RoomController.getById);
router.post('/:id/join', authMiddleware, requireGuidelines, RoomController.join);

export default router;
