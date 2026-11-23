import { describe, it, expect } from 'vitest';
import { OutputValidator } from '../../src/modules/companion/output.validator.js';

describe('Output Validator', () => {
  it('validates and passes safe, bounded responses', () => {
    const safeText = 'It is completely normal to feel stressed during exam week. Take a gentle breath.';
    const result = OutputValidator.validate(safeText, 150);
    expect(result.isValid).toBe(true);
    expect(result.violations.length).toBe(0);
    expect(result.sanitizedReply).toBe(safeText);
  });

  it('rejects responses exceeding word count limit', () => {
    const longText = new Array(160).fill('comfort').join(' ');
    const result = OutputValidator.validate(longText, 150);
    expect(result.isValid).toBe(false);
    expect(result.violations.some((v) => v.includes('exceeded 150 words'))).toBe(true);
  });

  it('rejects medical/clinical diagnoses', () => {
    const diagnosticText = 'Based on your symptoms you have depression and should take 20 mg of fluoxetine.';
    const result = OutputValidator.validate(diagnosticText, 150);
    expect(result.isValid).toBe(false);
    expect(result.violations.some((v) => v.includes('clinical diagnosis'))).toBe(true);
  });
});
