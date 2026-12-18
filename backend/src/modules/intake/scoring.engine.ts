import { IntakeBand } from '../../shared/types/index.js';
import { IScoringEngine } from '../../shared/interfaces/index.js';

export interface IntakeResponseItem {
  questionId: string;
  score: number; // 0 (Never) to 3 (Nearly every day)
  isSafetyQuestion?: boolean;
}

const SAFETY_QUESTION_IDS = new Set(['safety', 'q_safety', 'safety_check', 'self_harm']);

export class IntakeScoringEngine implements IScoringEngine {
  public calculateScore(responses: IntakeResponseItem[]): {
    score: number;
    band: IntakeBand;
    safetyTriggered: boolean;
  } {
    const safetyTriggered = responses.some(
      (r) =>
        (r.isSafetyQuestion === true || SAFETY_QUESTION_IDS.has(r.questionId.toLowerCase())) &&
        (r.score || 0) > 0
    );

    const totalScore = responses.reduce((acc, curr) => acc + (curr.score || 0), 0);

    let band: IntakeBand = 'low';
    if (safetyTriggered) {
      band = 'high';
    } else if (totalScore >= 10) {
      band = 'high';
    } else if (totalScore >= 5) {
      band = 'moderate';
    } else {
      band = 'low';
    }

    return { score: totalScore, band, safetyTriggered };
  }
}

export const intakeScoringEngine = new IntakeScoringEngine();
