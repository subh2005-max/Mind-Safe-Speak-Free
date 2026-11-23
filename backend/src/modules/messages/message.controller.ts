import { Request, Response, NextFunction } from 'express';
import { MessageService } from './message.service.js';

export class MessageController {
  public static async getHistory(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const roomId = req.params.roomId as string;
      const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 50;
      const before = req.query.before as string | undefined;

      const messages = await MessageService.getRoomMessages(roomId, limit, before);
      res.status(200).json({ status: 'success', data: { messages } });
    } catch (err) {
      next(err);
    }
  }

  public static async send(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const roomId = req.params.roomId as string;
      const { content } = req.body;

      const result = await MessageService.postMessage(req.user!.id, roomId, content);
      res.status(201).json({ status: 'success', data: result });
    } catch (err) {
      next(err);
    }
  }
}
