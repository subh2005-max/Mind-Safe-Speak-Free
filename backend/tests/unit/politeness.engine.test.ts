import { describe, it, expect } from 'vitest';
import { PolitenessEngine } from '../../src/modules/moderation/politeness.engine.js';

describe('Politeness Engine', () => {
  it('blocks severe harassment and abusive profanity', () => {
    const result = PolitenessEngine.evaluate('you are worthless go die');
    expect(result.status).toBe('blocked');
    expect(result.reasons.length).toBeGreaterThan(0);
  });

  it('holds borderline negative remarks for moderation queue', () => {
    const result = PolitenessEngine.evaluate('this is so stupid hate everyone');
    expect(result.status).toBe('hold');
  });

  it('passes supportive and kind messages', () => {
    const result = PolitenessEngine.evaluate('I know exams are stressful, but we will get through this together.');
    expect(result.status).toBe('pass');
    expect(result.reasons.length).toBe(0);
  });
});
