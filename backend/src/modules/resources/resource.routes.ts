import { Router } from 'express';
import { ResourceController } from './resource.controller.js';

const router = Router();

router.get('/', ResourceController.list);

export default router;
