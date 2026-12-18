import { Request, Response, NextFunction } from 'express';
import { AppError } from '../shared/errors/index.js';
import { logger } from '../config/logger.js';

/**
 * RFC 7807 application/problem+json error handler.
 * Every error response includes a request_id and a stable error code.
 */
export function errorMiddleware(
  err: Error | AppError,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  const requestId = req.requestId || 'unknown';

  if (err instanceof AppError) {
    if (err.statusCode >= 500) {
      logger.error(`Server Error: ${err.code}`, err, { requestId, code: err.code });
    } else {
      logger.warn(`Client Error: ${err.code}`, { requestId, code: err.code, statusCode: err.statusCode });
    }

    res.status(err.statusCode).set('Content-Type', 'application/problem+json').json({
      type: `https://mindsafe.dev/errors/${err.code}`,
      title: err.code,
      status: err.statusCode,
      detail: err.message,
      code: err.code,
      request_id: requestId,
      ...(('details' in err && (err as any).details) ? { validation_errors: (err as any).details } : {}),
      ...(('resources' in err && (err as any).resources) ? { resources: (err as any).resources } : {})
    });
    return;
  }

  // Unhandled unexpected exceptions – never expose internals
  logger.error('Unhandled Exception caught by error middleware', err, { requestId });

  res.status(500).set('Content-Type', 'application/problem+json').json({
    type: 'https://mindsafe.dev/errors/INTERNAL_SERVER_ERROR',
    title: 'INTERNAL_SERVER_ERROR',
    status: 500,
    detail: 'An unexpected internal error occurred. Please try again.',
    code: 'INTERNAL_SERVER_ERROR',
    request_id: requestId
  });
}
