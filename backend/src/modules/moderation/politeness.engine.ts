import { ModerationStatus } from '../../shared/types/index.js';
import { normalizeText } from '../../shared/utils/index.js';

export interface PolitenessEvaluation {
  status: ModerationStatus;
  reasons: string[];
}

const HARSH_PATTERNS = [
  /\b(you are worthless|you suck|kill yourself|kys|go die|idiot|loser|moron)\b/i,
  /\b(shut up|retard|f\*ck you|bitch|bastard)\b/i
];

const QUESTIONABLE_PATTERNS = [
  /\b(stupid|hate everyone|annoying|leave me alone)\b/i
];

export class PolitenessEngine {
  public static evaluate(text: string): PolitenessEvaluation {
    if (!text || text.trim().length === 0) {
      return { status: 'pass', reasons: [] };
    }

    const normalized = normalizeText(text);

    // Severe harassment/abuse -> block immediately
    for (const pattern of HARSH_PATTERNS) {
      if (pattern.test(text) || pattern.test(normalized)) {
        return {
          status: 'blocked',
          reasons: ['Harassment or verbal abuse detected in violation of community safety principles']
        };
      }
    }

    // Borderline hostility -> hold for moderator review
    for (const pattern of QUESTIONABLE_PATTERNS) {
      if (pattern.test(text) || pattern.test(normalized)) {
        return {
          status: 'hold',
          reasons: ['Tone flagged for potential unsupportive atmosphere']
        };
      }
    }

    return { status: 'pass', reasons: [] };
  }
}
