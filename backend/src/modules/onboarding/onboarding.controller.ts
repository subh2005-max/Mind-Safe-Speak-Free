import { Request, Response, NextFunction } from 'express';
import { OnboardingService } from './onboarding.service.js';

export class OnboardingController {
  public static async complete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { alias, mascot, avatar_key, companion_key, guidelineAccepted } = req.body;
      const profile = await OnboardingService.completeOnboarding(
        req.user!.id,
        alias,
        mascot,
        guidelineAccepted,
        avatar_key,
        companion_key
      );
      res.status(200).json({ status: 'success', data: { profile } });
    } catch (err) {
      next(err);
    }
  }
}
