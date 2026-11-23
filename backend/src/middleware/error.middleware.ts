import { Request, Response, NextFunction } from 'express';
import { AppError } from '../shared/errors/index.js';
import { logger } from '../config/logger.js';

export function errorMiddleware(
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const requestId = req.requestId || 'unknown';

  if (err instanceof AppError) {
    if (err.statusCode >= 500) {
      logger.error(`Server Error: ${err.message}`, err, { requestId, code: err.code });
    } else {
      logger.warn(`Client Error: ${err.message}`, { requestId, code: err.code, statusCode: err.statusCode });
    }

    res.status(err.statusCode).json({
      status: 'error',
      code: err.code,
      message: err.message,
      details: (err as any).details || (err as any).resources || null,
      requestId
    });
    return;
  }

  // Unhandled unexpected exceptions
  logger.error('Unhandled Exception caught by error middleware', err, { requestId });

  res.status(500).json({
    status: 'error',
    code: 'INTERNAL_SERVER_ERROR',
    message: 'An unexpected internal error occurred. Please try again.',
    requestId
  });
}
