import { Request, Response, NextFunction } from 'express';
import { ModerationService } from './moderation.service.js';

export class ModerationController {
  public static async report(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { messageId, reason, details } = req.body;
      const result = await ModerationService.reportMessage(req.user!.id, messageId, reason, details);
      res.status(201).json({ status: 'success', data: result });
    } catch (err) {
      next(err);
    }
  }

  public static async getQueue(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const queue = await ModerationService.getModerationQueue();
      res.status(200).json({ status: 'success', data: { queue } });
    } catch (err) {
      next(err);
    }
  }

  public static async actOnReport(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const reportId = req.params.reportId as string;
      const { action, notes } = req.body;
      const result = await ModerationService.takeAction(req.user!.id, reportId, action, notes);
      res.status(200).json({ status: 'success', data: result });
    } catch (err) {
      next(err);
    }
  }
}
