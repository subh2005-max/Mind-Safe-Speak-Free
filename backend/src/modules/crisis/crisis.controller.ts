import { Request, Response, NextFunction } from 'express';
import { CrisisService } from './crisis.service.js';

export class CrisisController {
  public static getResources(req: Request, res: Response): void {
    res.status(200).json({ status: 'success', data: CrisisService.getResources(), request_id: req.requestId });
  }

  public static evaluate(req: Request, res: Response, next: NextFunction): void {
    try {
      const { text } = req.body;
      const result = CrisisService.evaluateAndLog(req.user?.id || null, text || '');
      res.status(200).json({ status: 'success', data: result, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }

  public static async createAlert(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await CrisisService.createCrisisAlert(req.user!.id, req.body);
      res.status(201).json({ status: 'success', data: result, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }
}
