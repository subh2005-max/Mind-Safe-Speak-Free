import express, { Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';
import { requestIdMiddleware } from './middleware/requestId.middleware.js';
import { apiRateLimiter } from './middleware/rateLimit.middleware.js';
import { errorMiddleware } from './middleware/error.middleware.js';
import v1Router from './routes/index.js';

export function createApp(): Express {
  const app = express();

  // Security headers
  app.use(helmet());

  // CORS configured strictly for the existing frontend
  app.use(
    cors({
      origin: [
        env.FRONTEND_URL,
        'http://localhost:3000',
        'http://127.0.0.1:3000',
        'http://localhost:5173',
        'http://127.0.0.1:5173'
      ],
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'x-request-id']
    })
  );

  // Request parsing
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));

  // Tracing and rate limiting
  app.use(requestIdMiddleware);
  app.use('/v1', apiRateLimiter);

  // Healthcheck endpoint
  app.get('/health', (req, res) => {
    res.status(200).json({
      status: 'ok',
      service: 'mind-safe-backend',
      timestamp: new Date().toISOString(),
      requestId: req.requestId,
      request_id: req.requestId
    });
  });

  // API v1 routes
  app.use('/v1', v1Router);

  // 404 handler for unknown routes (RFC 7807 application/problem+json)
  app.use('*', (req, res) => {
    res.status(404).set('Content-Type', 'application/problem+json').json({
      type: 'https://mindsafe.dev/errors/NOT_FOUND',
      title: 'NOT_FOUND',
      status: 404,
      code: 'NOT_FOUND',
      detail: `Endpoint ${req.method} ${req.originalUrl} not found`,
      request_id: req.requestId
    });
  });

  // Central error handling
  app.use(errorMiddleware);

  return app;
}

export default createApp();
