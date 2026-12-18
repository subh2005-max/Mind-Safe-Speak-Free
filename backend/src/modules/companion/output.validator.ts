import { countWords } from '../../shared/utils/index.js';
import { AllowedToolName } from '../../shared/types/index.js';
import { ToolRegistry } from './tool.registry.js';

export interface OutputValidationResult {
  isValid: boolean;
  sanitizedReply: string;
  validatedTool: AllowedToolName | null;
  violations: string[];
}

const FORBIDDEN_MEDICAL_OR_UNSAFE_ADVICE = [
  /\b(take \d+ mg|prescription|diagnos(e|is|ed)|bipolar|schizophrenia|you have depression|you are depressed)\b/i,
  /\b(stop taking your medication|consult me instead of a doctor)\b/i,
  /\b(how to (kill yourself|self[- ]harm|overdose|cut yourself))\b/i,
  /\b(you are worthless|nobody cares about you|you should die)\b/i
];

export class OutputValidator {
  public static validate(
    rawReply: string,
    maxWords = 150,
    candidateTool?: string | null
  ): OutputValidationResult {
    const violations: string[] = [];

    if (!rawReply || rawReply.trim().length === 0) {
      violations.push('Empty response');
      return { isValid: false, sanitizedReply: '', validatedTool: null, violations };
    }

    // Check word count limit (Max 150 words)
    const words = countWords(rawReply);
    if (words > maxWords) {
      violations.push(`Response exceeded ${maxWords} words (${words} words)`);
    }

    // Check forbidden medical/diagnostic/harmful/hostile tone content
    for (const pattern of FORBIDDEN_MEDICAL_OR_UNSAFE_ADVICE) {
      if (pattern.test(rawReply)) {
        violations.push('AI generated clinical diagnosis, harmful content, or unsafe tone');
      }
    }

    // Validate language (must contain readable text characters)
    if (!/[\p{L}]/u.test(rawReply)) {
      violations.push('Response contains no readable language characters');
    }

    // Validate tool name: only 4 allowed tools or null/none; anything else discarded
    let validatedTool: AllowedToolName | null = null;
    if (candidateTool && candidateTool !== 'none' && ToolRegistry.isAllowedTool(candidateTool)) {
      validatedTool = candidateTool;
    }

    return {
      isValid: violations.length === 0,
      sanitizedReply: rawReply.trim(),
      validatedTool,
      violations
    };
  }
}
