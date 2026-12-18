import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service.js';

export class AuthController {
  public static async sendVerification(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email } = req.body;
      const result = await AuthService.requestEmailVerification(email);
      res.status(200).json({ status: 'success', data: result, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }

  public static async verifyVerification(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, token } = req.body;
      const result = await AuthService.verifyEmailVerification(email, token);
      res.status(200).json({ status: 'success', data: result, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }

  public static async getSession(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      res.status(200).json({
        status: 'success',
        data: {
          user: req.user
        },
        request_id: req.requestId
      });
    } catch (err) {
      next(err);
    }
  }
}
