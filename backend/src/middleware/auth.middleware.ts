import { Request, Response, NextFunction } from 'express';
import { supabaseAdmin } from '../config/supabase.js';
import { UnauthorizedError } from '../shared/errors/index.js';
import { AuthenticatedUser, UserRole } from '../shared/types/index.js';

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export async function authMiddleware(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('Missing or malformed Authorization header');
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      throw new UnauthorizedError('Bearer token is required');
    }

    // Verify token with Supabase Auth
    const { data, error } = await supabaseAdmin.auth.getUser(token);

    if (error || !data.user) {
      throw new UnauthorizedError('Invalid, expired, or revoked authentication session');
    }

    const email = data.user.email || '';
    const domain = email.split('@')[1] || '';
    const role: UserRole = (data.user.app_metadata?.role as UserRole) || 'student';

    req.user = {
      id: data.user.id,
      email,
      role,
      domain
    };

    next();
  } catch (err) {
    next(err);
  }
}
