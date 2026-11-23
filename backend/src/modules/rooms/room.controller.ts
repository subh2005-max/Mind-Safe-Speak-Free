import { Request, Response, NextFunction } from 'express';
import { RoomService } from './room.service.js';

export class RoomController {
  public static async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const rooms = await RoomService.listRooms();
      res.status(200).json({ status: 'success', data: { rooms } });
    } catch (err) {
      next(err);
    }
  }

  public static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const roomId = req.params.roomId as string;
      const room = await RoomService.getRoomById(roomId);
      res.status(200).json({ status: 'success', data: { room } });
    } catch (err) {
      next(err);
    }
  }

  public static async join(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const roomId = req.params.roomId as string;
      const result = await RoomService.joinRoom(req.user!.id, roomId);
      res.status(200).json({ status: 'success', data: result });
    } catch (err) {
      next(err);
    }
  }
}
