import { geminiCompanionGenerator } from './gemini.generator.js';
import { crisisEngine } from '../crisis/crisis.engine.js';
import { CrisisDetectedError } from '../../shared/errors/index.js';
import { CRISIS_RESOURCES } from '../crisis/crisis.resources.js';
import { AICompanionProfile } from '../../shared/types/index.js';
import { ALLOWED_TOOLS } from '../../shared/constants/index.js';

export class CompanionService {
  public static async chat(
    userId: string,
    message: string,
    profile: AICompanionProfile,
    history: Array<{ role: 'user' | 'assistant'; content: string }>
  ) {
    // 1. Mandatory crisis safety evaluation on incoming student message
    const crisisCheck = crisisEngine.evaluate(message);
    if (crisisCheck.detected && crisisCheck.severity === 'critical') {
      throw new CrisisDetectedError(CRISIS_RESOURCES);
    }

    // 2. Call generator provider abstraction (Gemini with Fallback on timeout/error)
    const result = await geminiCompanionGenerator.generateResponse(
      message,
      history,
      profile,
      [...ALLOWED_TOOLS]
    );

    return result;
  }
}
