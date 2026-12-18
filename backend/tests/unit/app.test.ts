import { describe, expect, it, afterEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app.js';

describe('App', () => {
  const originalVercelUrl = process.env.VERCEL_URL;

  afterEach(() => {
    if (originalVercelUrl === undefined) {
      delete process.env.VERCEL_URL;
    } else {
      process.env.VERCEL_URL = originalVercelUrl;
    }
  });

  it('allows the configured local Vite frontend origin', async () => {
    const response = await request(createApp())
      .get('/health')
      .set('Origin', 'http://localhost:3000');

    expect(response.status).toBe(200);
    expect(response.headers['access-control-allow-origin']).toBe('http://localhost:3000');
  });

  it('serves health and v1 routes under the /api prefix for Vercel Services rewrites', async () => {
    const app = createApp();

    const healthRes = await request(app).get('/api/health');
    expect(healthRes.status).toBe(200);
    expect(healthRes.body.status).toBe('ok');

    const configRes = await request(app).get('/api/v1/config');
    expect(configRes.status).toBe(200);
    expect(configRes.body.data.helplines.length).toBeGreaterThan(0);
  });

  it('allows Vercel deployment origins when VERCEL_URL is set', async () => {
    process.env.VERCEL_URL = 'mind-safe-preview.vercel.app';
    const response = await request(createApp())
      .get('/api/health')
      .set('Origin', 'https://mind-safe-preview.vercel.app');

    expect(response.status).toBe(200);
    expect(response.headers['access-control-allow-origin']).toBe('https://mind-safe-preview.vercel.app');
  });
});
