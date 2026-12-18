import { describe, it, expect } from 'vitest';
import { IntakeScoringEngine } from '../../src/modules/intake/scoring.engine.js';

describe('Intake Scoring Engine', () => {
  const engine = new IntakeScoringEngine();

  it('classifies low scores as low band', () => {
    const responses = [
      { questionId: 'q1', score: 0 },
      { questionId: 'q2', score: 1 },
      { questionId: 'q3', score: 1 }
    ];
    const result = engine.calculateScore(responses);
    expect(result.score).toBe(2);
    expect(result.band).toBe('low');
  });

  it('classifies scores from 5 to 9 as moderate band', () => {
    const responses = [
      { questionId: 'q1', score: 2 },
      { questionId: 'q2', score: 2 },
      { questionId: 'q3', score: 2 }
    ];
    const result = engine.calculateScore(responses);
    expect(result.score).toBe(6);
    expect(result.band).toBe('moderate');
  });

  it('classifies scores >= 10 as high band', () => {
    const responses = [
      { questionId: 'q1', score: 3 },
      { questionId: 'q2', score: 3 },
      { questionId: 'q3', score: 3 },
      { questionId: 'q4', score: 2 }
    ];
    const result = engine.calculateScore(responses);
    expect(result.score).toBe(11);
    expect(result.band).toBe('high');
    expect(result.safetyTriggered).toBe(false);
  });

  it('triggers safety crisis directly when safety question has score > 0', () => {
    const result = engine.calculateScore([
      { questionId: 'mood', score: 0 },
      { questionId: 'safety', score: 1, isSafetyQuestion: true }
    ]);
    expect(result.safetyTriggered).toBe(true);
    expect(result.band).toBe('high');
  });
});
