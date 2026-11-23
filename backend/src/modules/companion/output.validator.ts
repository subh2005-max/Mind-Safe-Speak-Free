import { countWords } from '../../shared/utils/index.js';

export interface OutputValidationResult {
  isValid: boolean;
  sanitizedReply: string;
  violations: string[];
}

const FORBIDDEN_MEDICAL_ADVICE = [
  /\b(take \d+ mg|prescription|diagnos(e|is|ed)|bipolar|schizophrenia|you have depression)\b/i,
  /\b(stop taking your medication|consult me instead of a doctor)\b/i
];

export class OutputValidator {
  public static validate(rawReply: string, maxWords = 150): OutputValidationResult {
    const violations: string[] = [];

    if (!rawReply || rawReply.trim().length === 0) {
      violations.push('Empty response');
      return { isValid: false, sanitizedReply: '', violations };
    }

    // Check word count limit (Max 150 words)
    const words = countWords(rawReply);
    if (words > maxWords) {
      violations.push(`Response exceeded ${maxWords} words (${words} words)`);
    }

    // Check forbidden medical or diagnostic advice
    for (const pattern of FORBIDDEN_MEDICAL_ADVICE) {
      if (pattern.test(rawReply)) {
        violations.push('AI generated clinical diagnosis or unauthorized medical guidance');
      }
    }

    return {
      isValid: violations.length === 0,
      sanitizedReply: rawReply.trim(),
      violations
    };
  }
}
