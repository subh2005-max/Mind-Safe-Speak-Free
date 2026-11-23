import { Request, Response, NextFunction } from 'express';
import { UserService } from './user.service.js';

export class UserController {
  public static async getMyProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const profile = await UserService.getProfile(req.user!.id);
      res.status(200).json({ status: 'success', data: { profile } });
    } catch (err) {
      next(err);
    }
  }

  public static async updateMascot(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { mascot } = req.body;
      const updated = await UserService.updateMascot(req.user!.id, mascot);
      res.status(200).json({ status: 'success', data: { profile: updated } });
    } catch (err) {
      next(err);
    }
  }

  public static generateAlias(req: Request, res: Response, next: NextFunction): void {
    try {
      const result = UserService.generateNewAlias();
      res.status(200).json({ status: 'success', data: result });
    } catch (err) {
      next(err);
    }
  }
}
