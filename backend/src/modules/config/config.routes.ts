import { Router } from 'express';
import { ConfigController } from './config.controller.js';

const router = Router();

router.get('/', ConfigController.getConfig);

export default router;
