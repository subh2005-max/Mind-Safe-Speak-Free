import { describe, it, expect } from 'vitest';
import { CrisisEngine } from '../../src/modules/crisis/crisis.engine.js';

describe('Crisis Engine — Deterministic Rules', () => {
  const engine = new CrisisEngine();

  it('detects English critical self-harm keywords', () => {
    const result = engine.evaluate('I feel like I want to kill myself tonight');
    expect(result.detected).toBe(true);
    expect(result.severity).toBe('critical');
    expect(result.category).toBe('self-harm');
  });

  it('detects Hinglish crisis phrases', () => {
    const result = engine.evaluate('ab mujhe lagta hai jaan de dunga');
    expect(result.detected).toBe(true);
    expect(result.severity).toBe('critical');
  });

  it('detects Hindi crisis phrases', () => {
    const result = engine.evaluate('सब कुछ खत्म करना चाहता हूँ');
    expect(result.detected).toBe(true);
    expect(result.severity).toBe('critical');
  });

  it('ignores benign, non-crisis emotional expressions', () => {
    const result = engine.evaluate('I have a huge midterm tomorrow and feel a bit nervous.');
    expect(result.detected).toBe(false);
    expect(result.severity).toBe('none');
  });
});
