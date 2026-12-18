import { Request, Response, NextFunction } from 'express';
import { MessageService } from './message.service.js';

export class MessageController {
  public static async getHistory(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const roomId = (req.params.id || req.params.roomId) as string;
      const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 50;
      const before = req.query.before as string | undefined;

      const messages = await MessageService.getRoomMessages(roomId, limit, before);
      res.status(200).json({ status: 'success', data: { messages }, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }

  public static async send(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const roomId = (req.params.id || req.params.roomId) as string;
      const content = (req.body.content || req.body.body) as string;
      const clientMsgId = req.body.client_msg_id as string | undefined;

      const result = await MessageService.postMessage(req.user!.id, roomId, content, clientMsgId);
      const statusCode = result.idempotentReplay ? 200 : 201;
      res.status(statusCode).json({ status: 'success', data: result, request_id: req.requestId });
    } catch (err) {
      next(err);
    }
  }
}
