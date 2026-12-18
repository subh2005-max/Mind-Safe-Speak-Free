import rateLimit from 'express-rate-limit';
import { Request, Response } from 'express';

/**
 * Rate limit configuration matching Design Document Section 7.
 *
 * PROTOTYPE-ONLY NOTE: These are in-memory counters that reset on server restart.
 * They are NOT suitable for multi-instance deployments or safety-critical enforcement.
 * Production deployments must use a persistent store (Redis, database) for rate limits.
 * Rate limits should never be relied upon for authorization or safety correctness.
 */

function createProblemHandler(code: string, detail: string) {
  return (req: Request, res: Response) => {
    res.status(429).set('Content-Type', 'application/problem+json').json({
      type: `https://mindsafe.dev/errors/${code}`,
      title: code,
      status: 429,
      code,
      detail,
      request_id: req.requestId || 'unknown'
    });
  };
}

/** Global API rate limit: 120 requests per minute */
export const apiRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  handler: createProblemHandler('RATE_LIMITED', 'Slow down for a moment and try again shortly.')
});

/**
 * Room messages: 15 per minute per user (Design Doc)
 */
export const messageRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => req.user?.id || req.ip || 'unknown',
  handler: createProblemHandler('RATE_LIMITED', 'Slow down for a moment before sending another message.')
});

/**
 * Companion turns: 8 per minute per user (Design Doc)
 */
export const companionMinuteRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 8,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => req.user?.id || req.ip || 'unknown',
  handler: createProblemHandler('RATE_LIMITED', 'Slow down for a moment. Take a mindful breath and try again shortly.')
});

/**
 * Companion turns: 40 per hour per user (Design Doc)
 */
export const companionHourlyRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => req.user?.id || req.ip || 'unknown',
  handler: createProblemHandler('RATE_LIMITED', 'Hourly companion limit reached. Perhaps try journaling or a breathing exercise?')
});

/**
 * Reports: 10 per hour per user (Design Doc)
 */
export const reportRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => req.user?.id || req.ip || 'unknown',
  handler: createProblemHandler('RATE_LIMITED', 'Report rate limit reached. Your previous reports are being reviewed.')
});

/**
 * Sign-in codes: per IP limit (higher in dev/test to allow testing multiple emails)
 */
export const authIpRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: process.env.NODE_ENV === 'production' ? 20 : 100,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => req.ip || 'unknown',
  handler: createProblemHandler('RATE_LIMITED', 'Too many sign-in attempts from this network. Please try again later.')
});

/**
 * Sign-in codes: 5 per hour per email (Design Doc)
 */
export const authEmailRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    return email || req.ip || 'unknown';
  },
  handler: createProblemHandler('RATE_LIMITED', 'Too many sign-in attempts for this email. Please try again later.')
});

// Combined export for backward compatibility
export const authRateLimiter = authIpRateLimiter;

/**
 * OTP verification attempts: 20 per 15 minutes per IP
 */
export const authVerifyRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => req.ip || 'unknown',
  handler: createProblemHandler('RATE_LIMITED', 'Too many verification attempts. Please try again shortly.')
});

/**
 * Crisis alerts: 3 per hour per user (Design Doc)
 * NOTE: This rate limit must NEVER disable access to helpline buttons.
 * The crisis screen, helpline numbers, and call buttons remain accessible regardless.
 */
export const crisisAlertRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 3,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => req.user?.id || req.ip || 'unknown',
  handler: (req: Request, res: Response) => {
    res.status(429).set('Content-Type', 'application/problem+json').json({
      type: 'https://mindsafe.dev/errors/RATE_LIMITED',
      title: 'RATE_LIMITED',
      status: 429,
      code: 'RATE_LIMITED',
      detail: 'Alert rate limit reached. Helpline buttons remain available on the crisis screen.',
      helpline_buttons_available: true,
      request_id: req.requestId || 'unknown'
    });
  }
});

// Legacy alias for backward compatibility
export const companionRateLimiter = companionMinuteRateLimiter;
