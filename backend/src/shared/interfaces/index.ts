import {
  AllowedToolName,
  IntakeBand,
  CrisisRuleMatch,
  GenerateRequest,
  GenerateResponse,
  Result
} from '../types/index.js';

export interface ITool {
  name: AllowedToolName;
  description: string;
  parameters: Record<string, any>;
  execute(params: Record<string, any>, context: any): Promise<any>;
}

/**
 * Design Doc Section 5 Generator Provider Interface
 */
export interface Generator {
  generate(req: GenerateRequest, opts: { timeoutMs: number }): Promise<Result<GenerateResponse>>;
}

export interface ICompanionGenerator {
  generateResponse(
    userMessage: string,
    history: Array<{ role: 'user' | 'assistant'; content: string }>,
    profile: 'mellow' | 'clover' | 'juno',
    allowedTools: AllowedToolName[],
    intakeBand?: IntakeBand | null,
    requestId?: string
  ): Promise<{
    reply: string;
    suggestedTool?: AllowedToolName | null;
    fallbackUsed?: boolean;
    model?: string;
    validationOutcome?: string;
    attempts?: number;
  }>;
}

export interface IScoringEngine {
  calculateScore(responses: Array<{ questionId: string; score: number; isSafetyQuestion?: boolean }>): {
    score: number;
    band: IntakeBand;
    safetyTriggered: boolean;
  };
}

export interface ICrisisEngine {
  evaluate(text: string): CrisisRuleMatch;
}

export interface ICrisisClassifier {
  classify(text: string): Promise<{ severity: 'none' | 'moderate' | 'critical'; ruleId: string } | null>;
}
