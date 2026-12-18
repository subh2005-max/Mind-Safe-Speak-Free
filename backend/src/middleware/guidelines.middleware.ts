import { Request, Response, NextFunction } from 'express';
import { supabaseAdmin } from '../config/supabase.js';
import { AppError } from '../shared/errors/index.js';

/**
 * Middleware: Requires that the authenticated user has accepted community guidelines.
 * Design Doc F3: "Accept community guidelines before entering any room"
 * Returns GUIDELINES_REQUIRED (403) if not accepted.
 */
export async function requireGuidelines(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) {
      return next(new AppError('Authentication required', 401, 'AUTH_REQUIRED'));
    }

    const { data: profile } = await supabaseAdmin
      .from('profiles')
      .select('guidelines_accepted_at')
      .eq('user_id', req.user.id)
      .maybeSingle();

    if (profile?.guidelines_accepted_at) {
      return next();
    }

    const { data: acceptance } = await supabaseAdmin
      .from('guideline_acceptances')
      .select('accepted_at')
      .eq('user_id', req.user.id)
      .limit(1)
      .maybeSingle();

    if (!acceptance?.accepted_at) {
      return next(
        new AppError(
          'You must accept the community guidelines before accessing community rooms.',
          403,
          'GUIDELINES_REQUIRED'
        )
      );
    }

    next();
  } catch (err) {
    next(err);
  }
}
