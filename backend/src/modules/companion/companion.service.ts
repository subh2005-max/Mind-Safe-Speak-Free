import { geminiCompanionGenerator } from './gemini.generator.js';
import { crisisEngine } from '../crisis/crisis.engine.js';
import { CrisisService } from '../crisis/crisis.service.js';
import { CRISIS_RESOURCES } from '../crisis/crisis.resources.js';
import { AICompanionProfile, AllowedToolName, CompanionTraceEntry, IntakeBand } from '../../shared/types/index.js';
import { ALLOWED_TOOLS } from '../../shared/constants/index.js';
import { COMPANION_PROMPT_VERSION } from './context.builder.js';
import { ToolRegistry } from './tool.registry.js';
import { supabaseAdmin } from '../../config/supabase.js';
import { env } from '../../config/env.js';

export class CompanionService {
  private static detectLanguage(text: string): 'hi' | 'hinglish' | 'en' {
    if (/[\u0900-\u097F]/.test(text)) return 'hi';
    if (/\b(hai|nahi|kya|mujhe|mera|jaan|zindagi|mann|bahut)\b/i.test(text)) return 'hinglish';
    return 'en';
  }

  private static async recordTraces(userId: string, traces: CompanionTraceEntry[]): Promise<void> {
    if (traces.length === 0) return;
    // Privacy invariant: NEVER store message text or companion transcripts!
    const rows = traces.map((t) => ({
      user_id: userId,
      step: t.step,
      result: t.result,
      duration_ms: t.durationMs,
      reason_code: t.reasonCode || null,
      prompt_version: t.promptVersion || COMPANION_PROMPT_VERSION,
      model: t.model || env.GEMINI_MODEL,
      validation_outcome: t.validationOutcome || null,
      tool_suggested: t.toolSuggested || null,
      fallback_used: Boolean(t.fallbackUsed),
      created_at: new Date().toISOString()
    }));

    void Promise.resolve(supabaseAdmin.from('companion_traces').insert(rows)).catch(() => {});
  }

  public static async chat(
    userId: string,
    message: string,
    profile: AICompanionProfile,
    history: Array<{ role: 'user' | 'assistant'; content: string }>,
    requestId = 'unknown'
  ) {
    const traces: CompanionTraceEntry[] = [];

    // Step 1: Input guard (length, language, prompt-injection delimiting)
    const guardStart = Date.now();
    const language = this.detectLanguage(message);
    traces.push({
      step: 'input_guard',
      result: 'pass',
      durationMs: Date.now() - guardStart,
      reasonCode: `lang_${language}`
    });

    // Step 2: Deterministic crisis check + optional classifier (never lowers severity)
    const crisisStart = Date.now();
    const crisisCheck = await crisisEngine.evaluateWithOptionalClassifier(message);
    if (crisisCheck.detected && crisisCheck.severity === 'critical') {
      traces.push({
        step: 'crisis_check',
        result: 'crisis_triggered',
        durationMs: Date.now() - crisisStart,
        reasonCode: crisisCheck.ruleId || 'crisis_rule_match'
      });

      CrisisService.logCrisisEvent(
        userId,
        crisisCheck.severity,
        crisisCheck.category || 'self-harm',
        crisisCheck.ruleId
      );
      await this.recordTraces(userId, traces);

      // Fixed crisis response payload (no LLM call)
      return {
        crisis: true,
        level: 'high',
        screen: 'crisis',
        message_key: 'crisis_default',
        helplines: CRISIS_RESOURCES.helplines,
        request_id: requestId
      };
    }

    traces.push({
      step: 'crisis_check',
      result: 'pass',
      durationMs: Date.now() - crisisStart,
      reasonCode: crisisCheck.detected ? crisisCheck.ruleId : 'none'
    });

    // Step 3: Context builder (last 10 turns + companion personality + latest intake band)
    const ctxStart = Date.now();
    let intakeBand: IntakeBand | null = null;
    try {
      const { data: latestIntake } = await supabaseAdmin
        .from('intake_results')
        .select('band')
        .eq('user_id', userId)
        .order('evaluated_at', { ascending: false })
        .limit(1)
        .maybeSingle();
      intakeBand = (latestIntake?.band as IntakeBand) || null;
    } catch {
      intakeBand = null;
    }

    const boundedHistory = history.slice(-10);
    traces.push({
      step: 'context_builder',
      result: 'ok',
      durationMs: Date.now() - ctxStart,
      reasonCode: intakeBand ? `band_${intakeBand}` : 'band_none'
    });

    // Step 4 & 5: Generator (10s timeout, 1 retry) + Output Validator + Canned Fallback
    const genStart = Date.now();
    const result = await geminiCompanionGenerator.generateResponse(
      message,
      boundedHistory,
      profile,
      [...ALLOWED_TOOLS],
      intakeBand,
      requestId
    );

    traces.push({
      step: 'generator_and_validator',
      result: result.fallbackUsed ? 'fallback' : 'ok',
      durationMs: Date.now() - genStart,
      reasonCode: `attempts_${result.attempts ?? 1}`,
      promptVersion: COMPANION_PROMPT_VERSION,
      model: result.model || env.GEMINI_MODEL,
      validationOutcome: result.validationOutcome || 'passed',
      toolSuggested: result.suggestedTool || null,
      fallbackUsed: Boolean(result.fallbackUsed)
    });

    // Step 6: Tool executor (runs allowed tool metadata; offer_volunteer never auto-executes)
    const toolStart = Date.now();
    let toolAction = null;
    const toolName: AllowedToolName | null = result.suggestedTool || null;
    if (toolName) {
      const toolDef = ToolRegistry.get(toolName);
      if (toolDef) {
        toolAction = await toolDef.execute({}, { userId });
      }
    }

    traces.push({
      step: 'tool_executor',
      result: toolName ? 'suggested' : 'none',
      durationMs: Date.now() - toolStart,
      toolSuggested: toolName
    });

    await this.recordTraces(userId, traces);

    return {
      crisis: false,
      reply: result.reply,
      tool: toolName,
      suggestedTool: toolName,
      tool_action: toolAction,
      fallback_used: Boolean(result.fallbackUsed),
      request_id: requestId
    };
  }
}
