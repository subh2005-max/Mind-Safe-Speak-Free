import { Request, Response, NextFunction } from 'express';
import { VolunteerService } from './volunteer.service.js';

export class VolunteerController {
  public static async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { skills } = req.body;
      const result = await VolunteerService.registerInterest(req.user!.id, skills || []);
      res.status(200).json({ status: 'success', data: result });
    } catch (err) {
      next(err);
    }
  }

  public static async getStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const status = await VolunteerService.getVolunteerStatus(req.user!.id);
      res.status(200).json({ status: 'success', data: status });
    } catch (err) {
      next(err);
    }
  }
}
