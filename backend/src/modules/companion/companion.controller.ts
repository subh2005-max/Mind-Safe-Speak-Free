import { Request, Response, NextFunction } from 'express';
import { CompanionService } from './companion.service.js';

export class CompanionController {
  public static async sendMessage(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { message, profile, history } = req.body;
      const result = await CompanionService.chat(req.user!.id, message, profile, history);
      res.status(200).json({ status: 'success', data: result });
    } catch (err) {
      next(err);
    }
  }
}
