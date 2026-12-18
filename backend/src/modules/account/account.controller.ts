import { Request, Response, NextFunction } from 'express';
import { AccountService } from './account.service.js';

export class AccountController {
  public static async deleteMyAccount(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await AccountService.deleteAccount(req.user!.id);
      res.status(200).json({ status: 'success', data: result, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }
}
