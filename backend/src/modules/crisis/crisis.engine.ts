import { ICrisisEngine, ICrisisClassifier } from '../../shared/interfaces/index.js';
import { CrisisRuleMatch } from '../../shared/types/index.js';
import { CRISIS_RULES, CRISIS_RULES_VERSION } from './crisis.rules.js';
import { normalizeText } from '../../shared/utils/index.js';

const SEVERITY_RANK: Record<'none' | 'moderate' | 'critical', number> = {
  none: 0,
  moderate: 1,
  critical: 2
};

export class CrisisEngine implements ICrisisEngine {
  public readonly version = CRISIS_RULES_VERSION;
  private readonly optionalClassifier?: ICrisisClassifier;

  constructor(optionalClassifier?: ICrisisClassifier) {
    this.optionalClassifier = optionalClassifier;
  }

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
            ruleId: rule.id,
            matchedKeywords: [rule.id]
          };
        }
      }
    }

    return { detected: false, severity: 'none', category: 'none' };
  }

  /**
   * Rules + optional classifier evaluation.
   * Design Doc Invariant: An optional classifier may RAISE a crisis level,
   * but must NEVER lower it. Rules-only fallback always works.
   */
  public async evaluateWithOptionalClassifier(rawText: string): Promise<CrisisRuleMatch> {
    const ruleResult = this.evaluate(rawText);
    if (ruleResult.severity === 'critical' || !this.optionalClassifier) {
      return ruleResult;
    }

    try {
      const classified = await this.optionalClassifier.classify(rawText);
      if (classified && SEVERITY_RANK[classified.severity] > SEVERITY_RANK[ruleResult.severity]) {
        return {
          detected: true,
          severity: classified.severity,
          category: ruleResult.category !== 'none' ? ruleResult.category : 'urgency',
          ruleId: classified.ruleId,
          matchedKeywords: [classified.ruleId]
        };
      }
    } catch {
      // Rules-only fallback always works when optional classifier fails
    }

    return ruleResult;
  }
}

export const crisisEngine = new CrisisEngine();
