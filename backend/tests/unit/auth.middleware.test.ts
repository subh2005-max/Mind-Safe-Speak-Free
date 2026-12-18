import { describe, it, expect, vi } from 'vitest';
import { authMiddleware } from '../../src/middleware/auth.middleware.js';
import { Request, Response, NextFunction } from 'express';

describe('Auth Middleware', () => {
  it('rejects requests with missing Authorization header', async () => {
    const req = { headers: {} } as Request;
    const res = {} as Response;
    const next = vi.fn();

    await authMiddleware(req, res, next);
    expect(next).toHaveBeenCalled();
    const error = next.mock.calls[0][0];
    expect(error).toBeDefined();
    expect(error.statusCode).toBe(401);
    expect(error.code).toBe('AUTH_REQUIRED');
  });

  it('rejects requests without Bearer prefix', async () => {
    const req = { headers: { authorization: 'Basic 12345' } } as Request;
    const res = {} as Response;
    const next = vi.fn();

    await authMiddleware(req, res, next);
    expect(next).toHaveBeenCalled();
    const error = next.mock.calls[0][0];
    expect(error.statusCode).toBe(401);
  });
});
