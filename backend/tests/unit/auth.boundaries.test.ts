import { describe, expect, it, vi, beforeEach } from 'vitest';
import request from 'supertest';

const { mockGetUser, mockFrom } = vi.hoisted(() => ({
  mockGetUser: vi.fn(),
  mockFrom: vi.fn()
}));

vi.mock('../../src/config/supabase.js', () => ({
  supabase: { auth: {} },
  supabaseAdmin: {
    auth: {
      getUser: mockGetUser,
      admin: { deleteUser: vi.fn() }
    },
    from: mockFrom
  }
}));

import { createApp } from '../../src/app.js';

function createBuilder(result: { data?: any; error?: any }) {
  const builder: any = {
    select: () => builder,
    eq: () => builder,
    order: () => builder,
    limit: () => builder,
    maybeSingle: async () => result,
    single: async () => result
  };
  return builder;
}

describe('Auth Boundaries, Guidelines Gate & RFC 7807 Problem+JSON', () => {
  const app = createApp();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns 401 AUTH_REQUIRED in application/problem+json when unauthenticated', async () => {
    const res = await request(app).get('/v1/rooms/calm-waves/messages');
    expect(res.status).toBe(401);
    expect(res.headers['content-type']).toContain('application/problem+json');
    expect(res.body.code).toBe('AUTH_REQUIRED');
    expect(res.body.request_id).toBeDefined();
  });

  it('blocks room access with 403 GUIDELINES_REQUIRED if user has not accepted guidelines', async () => {
    mockGetUser.mockResolvedValueOnce({
      data: { user: { id: 'user-1', email: 'a@college.edu.in', app_metadata: { role: 'student' } } },
      error: null
    });
    mockFrom.mockImplementation(() => createBuilder({ data: null, error: null }));

    const res = await request(app)
      .get('/v1/rooms/calm-waves/messages')
      .set('Authorization', 'Bearer valid-token');

    expect(res.status).toBe(403);
    expect(res.headers['content-type']).toContain('application/problem+json');
    expect(res.body.code).toBe('GUIDELINES_REQUIRED');
    expect(res.body.request_id).toBeDefined();
  });

  it('forbids students from accessing moderator queue (/v1/mod/queue)', async () => {
    mockGetUser.mockResolvedValueOnce({
      data: { user: { id: 'user-1', email: 'a@college.edu.in', app_metadata: { role: 'student' } } },
      error: null
    });

    const res = await request(app)
      .get('/v1/mod/queue')
      .set('Authorization', 'Bearer student-token');

    expect(res.status).toBe(403);
    expect(res.body.code).toBe('FORBIDDEN');
    expect(res.body.request_id).toBeDefined();
  });

  it('allows moderators to access /v1/mod/queue', async () => {
    mockGetUser.mockResolvedValueOnce({
      data: { user: { id: 'mod-1', email: 'mod@college.edu.in', app_metadata: { role: 'moderator' } } },
      error: null
    });
    mockFrom.mockImplementation(() => ({
      select: () => ({
        eq: () => ({
          order: async () => ({ data: [], error: null })
        })
      })
    }));

    const res = await request(app)
      .get('/v1/mod/queue')
      .set('Authorization', 'Bearer mod-token');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('success');
    expect(res.body.request_id).toBeDefined();
  });

  it('returns 422 VALIDATION_FAILED in problem+json for invalid request payload', async () => {
    mockGetUser.mockResolvedValueOnce({
      data: { user: { id: 'user-1', email: 'a@college.edu.in', app_metadata: { role: 'student' } } },
      error: null
    });

    const res = await request(app)
      .post('/v1/profile')
      .set('Authorization', 'Bearer student-token')
      .send({ alias: 'x' }); // Too short

    expect(res.status).toBe(422);
    expect(res.headers['content-type']).toContain('application/problem+json');
    expect(res.body.code).toBe('VALIDATION_FAILED');
    expect(res.body.request_id).toBeDefined();
  });

  it('exposes /v1/config with unverified-draft helpline notice and ruleset versions', async () => {
    const res = await request(app).get('/v1/config');
    expect(res.status).toBe(200);
    expect(res.body.data.ruleset_versions).toBeDefined();
    expect(res.body.data.feature_flags).toBeDefined();
    expect(res.body.data.helplines.length).toBeGreaterThan(0);
    expect(res.body.data.helplines[0].verifiedForRelease).toBe(false);
    expect(res.body.request_id).toBeDefined();
  });
});
