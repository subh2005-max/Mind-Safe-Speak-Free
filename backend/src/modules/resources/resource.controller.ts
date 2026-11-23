import { Request, Response, NextFunction } from 'express';
import { ResourceService } from './resource.service.js';

export class ResourceController {
  public static async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const category = req.query.category as string | undefined;
      const resources = await ResourceService.listResources(category);
      res.status(200).json({ status: 'success', data: { resources } });
    } catch (err) {
      next(err);
    }
  }
}
