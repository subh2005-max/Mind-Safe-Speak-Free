import { Request, Response, NextFunction } from 'express';
import { ModerationService } from './moderation.service.js';

export class ModerationController {
  public static async report(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const messageId = (req.params.id || req.body.messageId) as string;
      const { reason, details } = req.body;
      const result = await ModerationService.reportMessage(req.user!.id, messageId, reason, details);
      res.status(201).json({ status: 'success', data: result, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }

  public static async getQueue(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const queue = await ModerationService.getModerationQueue();
      res.status(200).json({ status: 'success', data: { queue }, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }

  public static async actOnReport(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const reportId = (req.params.reportId || req.body.report_id) as string | undefined;
      const messageId = req.body.message_id as string | undefined;
      const targetUserId = req.body.target_user_id as string | undefined;
      const action = req.body.action;
      const notes = (req.body.note || req.body.notes) as string | undefined;

      const result = await ModerationService.takeAction(req.user!.id, {
        reportId,
        messageId,
        targetUserId,
        action,
        notes
      });
      res.status(200).json({ status: 'success', data: result, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }
}
