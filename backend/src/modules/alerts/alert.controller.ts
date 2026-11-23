import { Request, Response, NextFunction } from 'express';
import { AlertService } from './alert.service.js';

export class AlertController {
  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { roomId, reason, urgency } = req.body;
      const alert = await AlertService.createAlert(req.user!.id, roomId, reason, urgency || 'medium');
      res.status(201).json({ status: 'success', data: { alert } });
    } catch (err) {
      next(err);
    }
  }

  public static async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const alerts = await AlertService.getActiveAlerts();
      res.status(200).json({ status: 'success', data: { alerts } });
    } catch (err) {
      next(err);
    }
  }
}
