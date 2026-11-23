import { ICrisisEngine } from '../../shared/interfaces/index.js';
import { CrisisRuleMatch } from '../../shared/types/index.js';
import { CRISIS_RULES, CRISIS_RULES_VERSION } from './crisis.rules.js';
import { normalizeText } from '../../shared/utils/index.js';

export class CrisisEngine implements ICrisisEngine {
  public readonly version = CRISIS_RULES_VERSION;

  public evaluate(rawText: string): CrisisRuleMatch {
    if (!rawText || rawText.trim().length === 0) {
      return { detected: false, severity: 'none', category: 'none' };
    }

    const normalized = normalizeText(rawText);

    for (const rule of CRISIS_RULES) {
      for (const pattern of rule.patterns) {
        if (pattern.test(rawText) || pattern.test(normalized)) {
          return {
            detected: true,
            severity: rule.severity,
            category: rule.category,
            matchedKeywords: [rule.id]
          };
        }
      }
    }

    return { detected: false, severity: 'none', category: 'none' };
  }
}

export const crisisEngine = new CrisisEngine();
