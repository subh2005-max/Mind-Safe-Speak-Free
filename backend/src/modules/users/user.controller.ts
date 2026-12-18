import { Request, Response, NextFunction } from 'express';
import { UserService } from './user.service.js';

export class UserController {
  public static async getMyProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const profile = await UserService.getProfile(req.user!.id);
      res.status(200).json({ status: 'success', data: { profile }, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }

  public static async createProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const profile = await UserService.createProfile(req.user!.id, req.body);
      res.status(201).json({ status: 'success', data: { profile }, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }

  public static async acceptGuidelines(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const version = req.body?.version || '1.0.0';
      const result = await UserService.acceptGuidelines(req.user!.id, version);
      res.status(200).json({ status: 'success', data: result, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }

  public static async updateMascot(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { mascot } = req.body;
      const updated = await UserService.updateMascot(req.user!.id, mascot);
      res.status(200).json({ status: 'success', data: { profile: updated }, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }

  public static generateAlias(req: Request, res: Response, next: NextFunction): void {
    try {
      const result = UserService.generateNewAlias();
      res.status(200).json({ status: 'success', data: result, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }

  public static async suggestAliases(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await UserService.suggestAliases(5);
      res.status(200).json({ status: 'success', data: result, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }
}
