import { describe, it, expect } from 'vitest';
import { AliasService } from '../../src/modules/users/alias.service.js';

describe('Alias Generation Service', () => {
  it('generates non-empty string aliases', () => {
    const alias = AliasService.generate();
    expect(alias).toBeDefined();
    expect(typeof alias).toBe('string');
    expect(alias.length).toBeGreaterThan(5);
  });

  it('generates format containing adjective, noun, and number', () => {
    const alias = AliasService.generate();
    const parts = alias.split(' ');
    expect(parts.length).toBe(3);
    // 3rd part should be 3-digit number
    expect(parseInt(parts[2], 10)).toBeGreaterThanOrEqual(100);
  });

  it('generates distinct randomized aliases', () => {
    const a1 = AliasService.generate();
    const a2 = AliasService.generate();
    expect(a1).not.toBe(a2);
  });
});
