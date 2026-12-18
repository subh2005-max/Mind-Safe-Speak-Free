import express, { Express, Router } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';
import { requestIdMiddleware } from './middleware/requestId.middleware.js';
import { apiRateLimiter } from './middleware/rateLimit.middleware.js';
import { errorMiddleware } from './middleware/error.middleware.js';
import v1Router from './routes/index.js';

function getAllowedOrigins(): string[] {
  const candidates = [
    env.FRONTEND_URL,
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '',
    process.env.VERCEL_BRANCH_URL ? `https://${process.env.VERCEL_BRANCH_URL}` : '',
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : ''
  ];
  return Array.from(new Set(candidates.map((origin) => origin.trim()).filter(Boolean)));
}

function createApiMountRouter(): Router {
  const router = Router();

  router.use('/v1', apiRateLimiter);

  // Healthcheck endpoint
  router.get('/health', (req, res) => {
    res.status(200).json({
      status: 'ok',
      service: 'mind-safe-backend',
      timestamp: new Date().toISOString(),
      requestId: req.requestId,
      request_id: req.requestId
    });
  });

  // API v1 routes
  router.use('/v1', v1Router);

  return router;
}

export function createApp(): Express {
  const app = express();

  // Trust Vercel / reverse-proxy headers for accurate rate-limit IP identification
  app.set('trust proxy', 1);

  // Security headers
  app.use(helmet());

  // CORS configured for local dev, configured FRONTEND_URL, and Vercel deployment origins
  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) {
          callback(null, true);
          return;
        }
        const allowedOrigins = getAllowedOrigins();
        if (allowedOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(null, false);
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'x-request-id']
    })
  );

  // Request parsing
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));

  // Tracing
  app.use(requestIdMiddleware);

  // Mount under both /api (Vercel rewrite prefix) and / (direct local/test calls)
  const apiMountRouter = createApiMountRouter();
  app.use('/api', apiMountRouter);
  app.use('/', apiMountRouter);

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
