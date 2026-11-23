import { Request, Response, NextFunction } from 'express';
import { CrisisService } from './crisis.service.js';

export class CrisisController {
  public static getResources(req: Request, res: Response): void {
    res.status(200).json({ status: 'success', data: CrisisService.getResources() });
  }

  public static evaluate(req: Request, res: Response, next: NextFunction): void {
    try {
      const { text } = req.body;
      const result = CrisisService.evaluateAndLog(req.user?.id || null, text || '');
      res.status(200).json({ status: 'success', data: result });
    } catch (err) {
      next(err);
    }
  }
}
