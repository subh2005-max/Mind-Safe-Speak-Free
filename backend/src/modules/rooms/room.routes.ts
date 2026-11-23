import { Router } from 'express';
import { RoomController } from './room.controller.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';

const router = Router();

router.get('/', RoomController.list);
router.get('/:roomId', RoomController.getById);
router.post('/:roomId/join', authMiddleware, RoomController.join);

export default router;
