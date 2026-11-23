import { IntakeBand } from '../../shared/types/index.js';
import { IScoringEngine } from '../../shared/interfaces/index.js';

export interface IntakeResponseItem {
  questionId: string;
  score: number; // 0 (Never) to 3 (Nearly every day)
}

export class IntakeScoringEngine implements IScoringEngine {
  public calculateScore(responses: IntakeResponseItem[]): { score: number; band: IntakeBand } {
    const totalScore = responses.reduce((acc, curr) => acc + (curr.score || 0), 0);

    let band: IntakeBand = 'low';
    if (totalScore >= 10) {
      band = 'high';
    } else if (totalScore >= 5) {
      band = 'moderate';
    } else {
      band = 'low';
    }

    return { score: totalScore, band };
  }
}

export const intakeScoringEngine = new IntakeScoringEngine();
