import { Generator, ICompanionGenerator } from './generator.interface.js';
import {
  AICompanionProfile,
  AllowedToolName,
  GenerateRequest,
  GenerateResponse,
  IntakeBand,
  Result
} from '../../shared/types/index.js';
import { getGeminiClient } from '../../config/gemini.js';
import { env } from '../../config/env.js';
import { ContextBuilder } from './context.builder.js';
import { OutputValidator } from './output.validator.js';
import { FallbackService } from './fallback.service.js';
import { ToolRegistry } from './tool.registry.js';
import { logger } from '../../config/logger.js';

const COMPANION_TIMEOUT_MS = 10_000;

export class GeminiCompanionGenerator implements Generator, ICompanionGenerator {
  public async generate(
    req: GenerateRequest,
    opts: { timeoutMs: number } = { timeoutMs: COMPANION_TIMEOUT_MS }
  ): Promise<Result<GenerateResponse>> {
    const start = Date.now();

    if (!env.GEMINI_API_KEY || env.GEMINI_API_KEY === 'mock-gemini-key' || env.GEMINI_API_KEY === 'your-gemini-api-key-here') {
      return {
        ok: false,
        code: 'UNAVAILABLE',
        retryable: false,
        detailDev: 'Gemini API key is not configured; using deterministic fallback.'
      };
    }

    try {
      const client = getGeminiClient();
      const model = client.getGenerativeModel({
        model: env.GEMINI_MODEL,
        systemInstruction: ContextBuilder.buildSystemPrompt(req.companion, req.intakeBand)
      });

      // Bounded to last 10 turns (Design Doc Section 4)
      const boundedHistory = req.history.slice(-10).map((h) => ({
        role: h.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: h.content }]
      }));

      const chat = model.startChat({ history: boundedHistory });
      const delimitedPrompt = ContextBuilder.delimitStudentMessage(req.userMessage);

      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('TIMEOUT')), opts.timeoutMs)
      );

      const result = await Promise.race([chat.sendMessage(delimitedPrompt), timeoutPromise]);
      const rawText = result.response.text();

      const parsed = this.parseModelOutput(rawText, req.allowedTools);
      const validation = OutputValidator.validate(parsed.reply, 150, parsed.tool);

      if (!validation.isValid) {
        return {
          ok: false,
          code: 'BAD_OUTPUT',
          retryable: true,
          detailDev: `Output validation failed: ${validation.violations.join('; ')}`
        };
      }

      return {
        ok: true,
        value: {
          reply: validation.sanitizedReply,
          tool: validation.validatedTool
        },
        provider: 'gemini',
        modelId: env.GEMINI_MODEL,
        latencyMs: Date.now() - start,
        requestId: req.requestId
      };
    } catch (err: any) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg === 'TIMEOUT') {
        return { ok: false, code: 'TIMEOUT', retryable: true, detailDev: 'Gemini request exceeded 10s timeout' };
      }
      if (/429|rate limit/i.test(msg)) {
        return { ok: false, code: 'RATE_LIMITED', retryable: true, detailDev: msg };
      }
      if (/quota/i.test(msg)) {
        return { ok: false, code: 'QUOTA_EXHAUSTED', retryable: false, detailDev: msg };
      }
      return { ok: false, code: 'UNAVAILABLE', retryable: true, detailDev: msg };
    }
  }

  private parseModelOutput(
    rawText: string,
    allowedTools: AllowedToolName[]
  ): { reply: string; tool: AllowedToolName | null } {
    const trimmed = rawText.trim();

    // Try JSON output format per Design Doc system prompt skeleton
    const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        const obj = JSON.parse(jsonMatch[0]);
        if (typeof obj.reply === 'string') {
          const rawTool = typeof obj.tool === 'string' ? obj.tool.trim() : null;
          const tool =
            rawTool && rawTool !== 'none' && ToolRegistry.isAllowedTool(rawTool) && allowedTools.includes(rawTool)
              ? rawTool
              : null;
          return { reply: obj.reply, tool };
        }
      } catch {
        // Fall through to tag parser
      }
    }

    // Legacy [TOOL: tool_name] fallback parser
    let suggestedTool: AllowedToolName | null = null;
    let cleanText = trimmed;
    const toolMatch = trimmed.match(/\[TOOL:\s*([a-zA-Z0-9_\-]+)\]/);
    if (toolMatch?.[1]) {
      const potentialTool = toolMatch[1].trim();
      if (ToolRegistry.isAllowedTool(potentialTool) && allowedTools.includes(potentialTool)) {
        suggestedTool = potentialTool;
      }
      cleanText = trimmed.replace(/\[TOOL:\s*[a-zA-Z0-9_\-]+\]/, '').trim();
    }

    return { reply: cleanText, tool: suggestedTool };
  }

  public async generateResponse(
    userMessage: string,
    history: Array<{ role: 'user' | 'assistant'; content: string }>,
    profile: AICompanionProfile,
    allowedTools: AllowedToolName[],
    intakeBand: IntakeBand | null = null,
    requestId = 'unknown'
  ) {
    const req: GenerateRequest = {
      userMessage,
      history,
      companion: profile,
      intakeBand,
      allowedTools,
      requestId
    };

    let attempts = 0;
    let lastCode = 'UNAVAILABLE';

    // Bounded to 1 initial call + at most 1 retry (Design Doc Section 4)
    for (let i = 0; i < 2; i++) {
      attempts++;
      const res = await this.generate(req, { timeoutMs: COMPANION_TIMEOUT_MS });
      if (res.ok) {
        return {
          reply: res.value.reply,
          suggestedTool: res.value.tool,
          fallbackUsed: false,
          model: res.modelId,
          validationOutcome: 'passed',
          attempts
        };
      }

      lastCode = res.code;
      logger.warn('Companion generator attempt failed', {
        requestId,
        attempt: attempts,
        code: res.code,
        retryable: res.retryable
      });

      if (!res.retryable) {
        break;
      }
    }

    const fallback = FallbackService.getFallbackReply(profile);
    return {
      reply: fallback.reply,
      suggestedTool: fallback.suggestedTool || null,
      fallbackUsed: true,
      model: env.GEMINI_MODEL,
      validationOutcome: `fallback_${lastCode.toLowerCase()}`,
      attempts
    };
  }
}

export const geminiCompanionGenerator = new GeminiCompanionGenerator();
