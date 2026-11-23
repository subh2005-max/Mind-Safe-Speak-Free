import { describe, it, expect } from 'vitest';
import { env } from '../../src/config/env.js';

describe('Environment Validation', () => {
  it('loads valid default configurations', () => {
    expect(env.PORT).toBeDefined();
    expect(typeof env.PORT).toBe('number');
    expect(env.NODE_ENV).toBeDefined();
    expect(Array.isArray(env.ALLOWED_COLLEGE_DOMAINS)).toBe(true);
    expect(env.ALLOWED_COLLEGE_DOMAINS.length).toBeGreaterThan(0);
  });

  it('contains expected academic domains in allowlist', () => {
    expect(env.ALLOWED_COLLEGE_DOMAINS).toContain('edu.in');
    expect(env.ALLOWED_COLLEGE_DOMAINS).toContain('ac.in');
  });
});
