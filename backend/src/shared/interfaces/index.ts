import { AllowedToolName, IntakeBand, CrisisRuleMatch } from '../types/index.js';

export interface ITool {
  name: AllowedToolName;
  description: string;
  parameters: Record<string, any>;
  execute(params: Record<string, any>, context: any): Promise<any>;
}

export interface ICompanionGenerator {
  generateResponse(
    userMessage: string,
    history: Array<{ role: 'user' | 'assistant'; content: string }>,
    profile: 'mellow' | 'clover' | 'juno',
    allowedTools: AllowedToolName[]
  ): Promise<{
    reply: string;
    suggestedTool?: AllowedToolName | null;
  }>;
}

export interface IScoringEngine {
  calculateScore(responses: Array<{ questionId: string; score: number }>): {
    score: number;
    band: IntakeBand;
  };
}

export interface ICrisisEngine {
  evaluate(text: string): CrisisRuleMatch;
}
