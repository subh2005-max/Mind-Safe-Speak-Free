import { GoogleGenerativeAI } from '@google/generative-ai';
import { env } from './env.js';
import { logger } from './logger.js';

let genAIInstance: GoogleGenerativeAI | null = null;

export function getGeminiClient(): GoogleGenerativeAI {
  if (!genAIInstance) {
    if (!env.GEMINI_API_KEY || env.GEMINI_API_KEY === 'mock-gemini-key') {
      logger.warn('Gemini API initialized with mock or missing key. Real AI calls will use fallback.');
    }
    genAIInstance = new GoogleGenerativeAI(env.GEMINI_API_KEY);
  }
  return genAIInstance;
}
