import { ICompanionGenerator } from './generator.interface.js';
import { AICompanionProfile, AllowedToolName } from '../../shared/types/index.js';
import { getGeminiClient } from '../../config/gemini.js';
import { env } from '../../config/env.js';
import { ContextBuilder } from './context.builder.js';
import { OutputValidator } from './output.validator.js';
import { FallbackService } from './fallback.service.js';
import { ToolRegistry } from './tool.registry.js';
import { logger } from '../../config/logger.js';

export class GeminiCompanionGenerator implements ICompanionGenerator {
  public async generateResponse(
    userMessage: string,
    history: Array<{ role: 'user' | 'assistant'; content: string }>,
    profile: AICompanionProfile,
    allowedTools: AllowedToolName[]
  ): Promise<{ reply: string; suggestedTool?: AllowedToolName | null }> {
    try {
      if (!env.GEMINI_API_KEY || env.GEMINI_API_KEY === 'mock-gemini-key') {
        return FallbackService.getFallbackReply(profile);
      }

      const client = getGeminiClient();
      const model = client.getGenerativeModel({
        model: env.GEMINI_MODEL,
        systemInstruction: ContextBuilder.buildSystemPrompt(profile)
      });

      // Prepare conversation history bounded to last 6 messages
      const boundedHistory = history.slice(-6).map((h) => ({
        role: h.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: h.content }]
      }));

      const chat = model.startChat({
        history: boundedHistory
      });

      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('AI companion request timed out')), 8000)
      );

      const result = await Promise.race([chat.sendMessage(userMessage), timeoutPromise]);
      const rawText = result.response.text();

      // Parse tool suggestion if present: [TOOL: tool_name]
      let suggestedTool: AllowedToolName | null = null;
      let cleanText = rawText;

      const toolMatch = rawText.match(/\[TOOL:\s*([a-zA-Z0-9_\-]+)\]/);
      if (toolMatch && toolMatch[1]) {
        const potentialTool = toolMatch[1].trim();
        if (ToolRegistry.isAllowedTool(potentialTool) && allowedTools.includes(potentialTool)) {
          suggestedTool = potentialTool;
        }
        cleanText = rawText.replace(/\[TOOL:\s*[a-zA-Z0-9_\-]+\]/, '').trim();
      }

      // Validate output
      const validation = OutputValidator.validate(cleanText, 150);
      if (!validation.isValid) {
        logger.warn('AI output failed validation, invoking fallback', { violations: validation.violations });
        return FallbackService.getFallbackReply(profile);
      }

      return {
        reply: validation.sanitizedReply,
        suggestedTool
      };
    } catch (err) {
      logger.error('Gemini companion error, falling back', err);
      return FallbackService.getFallbackReply(profile);
    }
  }
}

export const geminiCompanionGenerator = new GeminiCompanionGenerator();
