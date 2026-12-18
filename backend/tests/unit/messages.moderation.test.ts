import { describe, expect, it, vi, beforeEach } from 'vitest';

const { mockFrom, mockProfileData, mockExistingMessage, mockInsertedMessage, mockStrikeCount } = vi.hoisted(() => ({
  mockFrom: vi.fn(),
  mockProfileData: { value: null as any },
  mockExistingMessage: { value: null as any },
  mockInsertedMessage: { value: null as any },
  mockStrikeCount: { value: 1 }
}));

vi.mock('../../src/config/supabase.js', () => ({
  supabase: {},
  supabaseAdmin: {
    from: mockFrom
  }
}));

import { MessageService } from '../../src/modules/messages/message.service.js';
import { StrikeService } from '../../src/modules/moderation/strike.service.js';
import { ReportService } from '../../src/modules/moderation/report.service.js';

describe('Idempotent Messages & Moderation Outcomes', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockExistingMessage.value = null;
    mockInsertedMessage.value = {
      id: 'msg-new-1',
      room_id: 'calm-waves',
      sender_id: 'user-1',
      sender_alias: 'Calm Otter 123',
      sender_mascot: 'otter',
      content: 'Hello everyone, breathing slowly tonight.',
      moderation_status: 'pass',
      client_msg_id: '11111111-1111-4111-8111-111111111111',
      created_at: '2026-11-24T00:00:00Z'
    };
    mockProfileData.value = {
      id: 'prof-1',
      user_id: 'user-1',
      alias: 'Calm Otter 123',
      mascot: 'otter',
      avatar_key: 'otter',
      companion_key: 'mellow',
      role: 'student',
      strikes: 0,
      is_muted: false,
      mute_until: null,
      guidelines_accepted_at: '2026-11-24T00:00:00Z',
      account_status: 'active',
      created_at: '2026-11-24T00:00:00Z',
      updated_at: '2026-11-24T00:00:00Z'
    };

    mockFrom.mockImplementation((table: string) => {
      if (table === 'profiles') {
        return {
          select: () => ({
            eq: () => ({
              single: async () => ({ data: mockProfileData.value, error: null })
            })
          }),
          update: () => ({
            eq: async () => ({ error: null })
          })
        };
      }
      if (table === 'messages') {
        return {
          select: () => ({
            eq: () => ({
              eq: () => ({
                maybeSingle: async () => ({ data: mockExistingMessage.value, error: null })
              })
            })
          }),
          insert: () => ({
            select: () => ({
              single: async () => ({ data: mockInsertedMessage.value, error: null })
            })
          })
        };
      }
      if (table === 'user_strikes') {
        return {
          insert: async () => ({ error: null }),
          select: () => ({
            eq: () => ({
              gte: async () => ({ count: mockStrikeCount.value, error: null })
            })
          })
        };
      }
      return {
        insert: async () => ({ error: null }),
        select: () => ({
          eq: () => ({
            eq: () => ({
              maybeSingle: async () => ({ data: null, error: null })
            })
          })
        })
      };
    });
  });

  it('replays existing message idempotently when client_msg_id was already stored', async () => {
    mockExistingMessage.value = { ...mockInsertedMessage.value };

    const result = await MessageService.postMessage(
      'user-1',
      'calm-waves',
      'Hello everyone, breathing slowly tonight.',
      '11111111-1111-4111-8111-111111111111'
    );

    expect(result.idempotentReplay).toBe(true);
    expect(result.message.id).toBe('msg-new-1');
  });

  it('rejects muted users with MUTED (403)', async () => {
    mockProfileData.value.is_muted = true;
    mockProfileData.value.mute_until = new Date(Date.now() + 3600_000).toISOString();

    await expect(
      MessageService.postMessage('user-1', 'calm-waves', 'Hello')
    ).rejects.toMatchObject({
      statusCode: 403,
      code: 'MUTED'
    });
  });

  it('blocks abusive message with MESSAGE_BLOCKED (422) and records a strike', async () => {
    mockStrikeCount.value = 1;

    await expect(
      MessageService.postMessage('user-1', 'calm-waves', 'you are worthless moron')
    ).rejects.toMatchObject({
      statusCode: 422,
      code: 'MESSAGE_BLOCKED'
    });
  });

  it('applies exact strike policy: 1=warning, 2=24h mute, 3=removed_pending_review', async () => {
    mockStrikeCount.value = 1;
    const s1 = await StrikeService.recordStrike('user-1', 'Rude remark', 'warn');
    expect(s1.consequence).toBe('warning');
    expect(s1.muteUntil).toBeNull();

    mockStrikeCount.value = 2;
    const s2 = await StrikeService.recordStrike('user-1', 'Repeated hostility', 'mute_24h');
    expect(s2.consequence).toBe('muted_24h');
    expect(s2.muteUntil).not.toBeNull();

    mockStrikeCount.value = 3;
    const s3 = await StrikeService.recordStrike('user-1', 'Third violation', 'remove');
    expect(s3.consequence).toBe('removed_pending_review');
  });

  it('enforces one report per user per message', async () => {
    mockFrom.mockImplementation((table: string) => {
      if (table === 'message_reports') {
        return {
          select: () => ({
            eq: () => ({
              eq: () => ({
                maybeSingle: async () => ({ data: { id: 'rep-1' }, error: null })
              })
            })
          })
        };
      }
      return {};
    });

    await expect(
      ReportService.fileReport('user-1', 'msg-1', 'harassment')
    ).rejects.toMatchObject({
      statusCode: 409,
      code: 'DUPLICATE_REPORT'
    });
  });
});
