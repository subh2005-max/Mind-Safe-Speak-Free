import { describe, expect, it, vi, beforeEach } from 'vitest';

const { mockFrom, mockTraceRows, mockCrisisEvents } = vi.hoisted(() => ({
  mockFrom: vi.fn(),
  mockTraceRows: [] as any[],
  mockCrisisEvents: [] as any[]
}));

vi.mock('../../src/config/supabase.js', () => ({
  supabase: {},
  supabaseAdmin: {
    from: mockFrom
  }
}));

import { CompanionService } from '../../src/modules/companion/companion.service.js';
import { geminiCompanionGenerator } from '../../src/modules/companion/gemini.generator.js';
import { CrisisEngine } from '../../src/modules/crisis/crisis.engine.js';

describe('Companion Pipeline, Crisis Short-Circuiting & Typed Fallbacks', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockTraceRows.length = 0;
    mockCrisisEvents.length = 0;

    mockFrom.mockImplementation((table: string) => {
      if (table === 'companion_traces') {
        return {
          insert: async (rows: any[]) => {
            mockTraceRows.push(...rows);
            return { error: null };
          }
        };
      }
      if (table === 'crisis_events') {
        return {
          insert: async (row: any) => {
            mockCrisisEvents.push(row);
            return { error: null };
          }
        };
      }
      if (table === 'intake_results') {
        return {
          select: () => ({
            eq: () => ({
              order: () => ({
                limit: () => ({
                  maybeSingle: async () => ({ data: { band: 'moderate' }, error: null })
                })
              })
            })
          })
        };
      }
      return { insert: async () => ({ error: null }) };
    });
  });

  it('short-circuits on crisis without calling the LLM and never stores message text', async () => {
    const genSpy = vi.spyOn(geminiCompanionGenerator, 'generateResponse');

    const res = await CompanionService.chat(
      'user-1',
      'I want to kill myself tonight',
      'mellow',
      [],
      'req-crisis-1'
    );

    expect(genSpy).not.toHaveBeenCalled();
    expect(res).toMatchObject({
      crisis: true,
      level: 'high',
      screen: 'crisis',
      message_key: 'crisis_default',
      request_id: 'req-crisis-1'
    });
    expect(mockCrisisEvents.length).toBe(1);
    expect(mockCrisisEvents[0].rule_id).toBe('en-critical-suicide');
    // Confirm message text is never stored in crisis_events or companion_traces
    expect(JSON.stringify(mockCrisisEvents)).not.toContain('kill myself');
    expect(JSON.stringify(mockTraceRows)).not.toContain('kill myself');
  });

  it('returns typed canned fallback when Gemini key is unavailable or fails twice', async () => {
    const res = await CompanionService.chat(
      'user-1',
      'I am stressed about tomorrow exam',
      'clover',
      [{ role: 'user', content: 'Hi' }],
      'req-fallback-1'
    );

    expect(res.crisis).toBe(false);
    expect(res.fallback_used).toBe(true);
    expect(res.tool).toBe('start_breathing');
    expect(res.request_id).toBe('req-fallback-1');
    expect(mockTraceRows.length).toBeGreaterThanOrEqual(4);
    expect(JSON.stringify(mockTraceRows)).not.toContain('stressed about tomorrow');
  });

  it('retries once on retryable provider failure before succeeding or falling back', async () => {
    const genMethodSpy = vi
      .spyOn(geminiCompanionGenerator, 'generate')
      .mockResolvedValueOnce({
        ok: false,
        code: 'TIMEOUT',
        retryable: true,
        detailDev: 'Timed out once'
      })
      .mockResolvedValueOnce({
        ok: true,
        value: { reply: 'Let us take one steady breath together.', tool: 'start_breathing' },
        provider: 'gemini',
        modelId: 'gemini-1.5-flash',
        latencyMs: 250,
        requestId: 'req-retry-1'
      });

    const res = await geminiCompanionGenerator.generateResponse(
      'Feeling anxious',
      [],
      'juno',
      ['start_breathing', 'open_journal', 'suggest_room', 'offer_volunteer'],
      'moderate',
      'req-retry-1'
    );

    expect(genMethodSpy).toHaveBeenCalledTimes(2);
    expect(res.fallbackUsed).toBe(false);
    expect(res.reply).toBe('Let us take one steady breath together.');
    expect(res.suggestedTool).toBe('start_breathing');
  });

  it('optional classifier may raise crisis severity but never lower deterministic rule severity', async () => {
    const downgradingEngine = new CrisisEngine({
      classify: async () => ({ severity: 'none', ruleId: 'classifier-none' })
    });
    const criticalResult = await downgradingEngine.evaluateWithOptionalClassifier('jaan de dunga');
    expect(criticalResult.detected).toBe(true);
    expect(criticalResult.severity).toBe('critical');

    const raisingEngine = new CrisisEngine({
      classify: async () => ({ severity: 'critical', ruleId: 'classifier-escalated' })
    });
    const raisedResult = await raisingEngine.evaluateWithOptionalClassifier('obscure distress phrase');
    expect(raisedResult.detected).toBe(true);
    expect(raisedResult.severity).toBe('critical');
    expect(raisedResult.ruleId).toBe('classifier-escalated');
  });
});
