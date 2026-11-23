import { describe, it, expect } from 'vitest';
import { FallbackService } from '../../src/modules/companion/fallback.service.js';

describe('Fallback Service', () => {
  it('returns valid fallback reply for Mellow profile', () => {
    const fallback = FallbackService.getFallbackReply('mellow');
    expect(fallback.reply).toBeDefined();
    expect(fallback.reply.length).toBeGreaterThan(10);
    expect(fallback.suggestedTool).toBe('start_breathing');
  });

  it('returns valid fallback reply for Clover profile', () => {
    const fallback = FallbackService.getFallbackReply('clover');
    expect(fallback.reply).toBeDefined();
    expect(fallback.suggestedTool).toBe('start_breathing');
  });

  it('returns valid fallback reply for Juno profile', () => {
    const fallback = FallbackService.getFallbackReply('juno');
    expect(fallback.reply).toBeDefined();
    expect(fallback.suggestedTool).toBe('start_breathing');
  });
});
