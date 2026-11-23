import rateLimit from 'express-rate-limit';

// Global API rate limit: 120 requests per minute
export const apiRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'error',
    code: 'RATE_LIMIT_EXCEEDED',
    message: 'Too many requests, please slow down and try again later.'
  }
});

// Stricter rate limit for authentication & email verification
export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'error',
    code: 'AUTH_RATE_LIMIT_EXCEEDED',
    message: 'Too many authentication attempts. Please try again after 15 minutes.'
  }
});

// Stricter rate limit for AI companion requests
export const companionRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'error',
    code: 'AI_RATE_LIMIT_EXCEEDED',
    message: 'AI companion rate limit reached. Please take a mindful breath and try again shortly.'
  }
});
