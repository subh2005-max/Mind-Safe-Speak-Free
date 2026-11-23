import { Request, Response, NextFunction } from 'express';
import { AdminService } from './admin.service.js';

export class AdminController {
  public static async getMetrics(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const metrics = await AdminService.getSystemMetrics();
      res.status(200).json({ status: 'success', data: { metrics } });
    } catch (err) {
      next(err);
    }
  }
}
