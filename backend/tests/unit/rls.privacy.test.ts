import { describe, expect, it, vi, beforeEach } from 'vitest';

const { mockFrom, mockDeleteUser, mockInsertPayloads } = vi.hoisted(() => ({
  mockFrom: vi.fn(),
  mockDeleteUser: vi.fn(),
  mockInsertPayloads: [] as Array<{ table: string; payload: any }>
}));

vi.mock('../../src/config/supabase.js', () => ({
  supabase: {},
  supabaseAdmin: {
    auth: {
      admin: { deleteUser: mockDeleteUser }
    },
    from: mockFrom
  }
}));

import { UserService } from '../../src/modules/users/user.service.js';
import { CrisisService } from '../../src/modules/crisis/crisis.service.js';
import { IntakeService } from '../../src/modules/intake/intake.service.js';
import { AccountService } from '../../src/modules/account/account.service.js';

describe('Privacy, Consent & RLS-Sensitive Behavior', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockInsertPayloads.length = 0;
  });

  it('UserService.getProfile never exposes email or real identity fields', async () => {
    mockFrom.mockImplementation(() => ({
      select: () => ({
        eq: () => ({
          single: async () => ({
            data: {
              id: 'prof-1',
              user_id: 'user-1',
              alias: 'Quiet Otter 412',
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
            },
            error: null
          })
        })
      })
    }));

    const profile = await UserService.getProfile('user-1');
    expect((profile as any).email).toBeUndefined();
    expect(profile.alias).toBe('Quiet Otter 412');
  });

  it('CrisisService.createCrisisAlert drops lat/lng unless consent_location is explicitly true', async () => {
    mockFrom.mockImplementation((table: string) => ({
      insert: (payload: any) => {
        mockInsertPayloads.push({ table, payload });
        return {
          select: () => ({
            single: async () => ({
              data: { id: 'alert-1', status: 'pending', consent_location: payload.consent_location, created_at: '2026-11-24T00:00:00Z' },
              error: null
            })
          })
        };
      }
    }));

    // Consent = false -> coordinates MUST NOT be stored
    const noConsent = await CrisisService.createCrisisAlert('user-1', {
      confirmed: true,
      consent_location: false,
      lat: 28.6139,
      lng: 77.2090
    });
    expect(noConsent.consent_location).toBe(false);
    expect(mockInsertPayloads[0].payload.lat).toBeNull();
    expect(mockInsertPayloads[0].payload.lng).toBeNull();

    // Consent = true -> coordinates ARE stored
    const withConsent = await CrisisService.createCrisisAlert('user-1', {
      confirmed: true,
      consent_location: true,
      lat: 28.6139,
      lng: 77.2090
    });
    expect(withConsent.consent_location).toBe(true);
    expect(mockInsertPayloads[1].payload.lat).toBe(28.6139);
    expect(mockInsertPayloads[1].payload.lng).toBe(77.2090);
  });

  it('IntakeService stores only band & timestamp (no individual answers) and triggers crisis on safety risk', async () => {
    mockFrom.mockImplementation((table: string) => ({
      insert: (payload: any) => {
        mockInsertPayloads.push({ table, payload });
        return {
          select: () => ({
            single: async () => ({
              data: { id: 'intake-1', band: payload.band, evaluated_at: payload.evaluated_at },
              error: null
            })
          })
        };
      }
    }));

    const result = await IntakeService.evaluateAndRecord('user-1', [
      { questionId: 'mood', score: 1 },
      { questionId: 'safety', score: 2, isSafetyQuestion: true }
    ]);

    expect(result.crisis).toBe(true);
    expect(result.screen).toBe('crisis');
    const intakeInsert = mockInsertPayloads.find((p) => p.table === 'intake_results');
    expect(intakeInsert?.payload.responses).toBeUndefined();
    expect(intakeInsert?.payload.band).toBe('high');
  });

  it('AccountService.deleteAccount deletes server data and invokes Supabase Auth admin deletion', async () => {
    const chain = {
      delete: () => ({ eq: async () => ({ error: null }) }),
      update: () => ({ eq: async () => ({ error: null }) })
    };
    mockFrom.mockImplementation(() => chain);
    mockDeleteUser.mockResolvedValueOnce({ error: null });

    const res = await AccountService.deleteAccount('user-1');
    expect(res.deleted).toBe(true);
    expect(mockDeleteUser).toHaveBeenCalledWith('user-1');
  });
});
