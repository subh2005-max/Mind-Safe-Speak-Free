import { Request, Response, NextFunction } from 'express';
import { IntakeService } from './intake.service.js';

export class IntakeController {
  public static async submit(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { responses } = req.body;
      const result = await IntakeService.evaluateAndRecord(req.user!.id, responses);
      res.status(200).json({ status: 'success', data: result, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }
}
