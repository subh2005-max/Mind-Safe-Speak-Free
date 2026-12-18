import { Request, Response, NextFunction } from 'express';
import { CompanionService } from './companion.service.js';
import { AICompanionProfile } from '../../shared/types/index.js';

export class CompanionController {
  public static async sendMessage(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const message = req.body.message as string;
      const companion = (req.body.companion || req.body.profile || 'mellow') as AICompanionProfile;

      // Normalize both Design Doc `context` ([{role: 'user'|'companion', text}]) and legacy `history`
      const rawContext: Array<{ role: string; text?: string; content?: string }> =
        req.body.context?.length ? req.body.context : req.body.history || [];

      const normalizedHistory = rawContext
        .filter((item) => Boolean(item.text || item.content))
        .map((item) => ({
          role: (item.role === 'user' ? 'user' : 'assistant') as 'user' | 'assistant',
          content: (item.text || item.content || '').slice(0, 500)
        }));

      const result = await CompanionService.chat(
        req.user!.id,
        message,
        companion,
        normalizedHistory,
        req.requestId || 'unknown'
      );

      res.status(200).json({ status: 'success', data: result, ...result });
    } catch (err) {
      next(err);
    }
  }
}
