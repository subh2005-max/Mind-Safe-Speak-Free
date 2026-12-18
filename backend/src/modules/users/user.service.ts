import { supabaseAdmin } from '../../config/supabase.js';
import { ConflictError, NotFoundError } from '../../shared/errors/index.js';
import { AICompanionProfile, MascotId } from '../../shared/types/index.js';
import { AliasService } from './alias.service.js';

export class UserService {
  public static async getProfile(userId: string) {
    const { data, error } = await supabaseAdmin
      .from('profiles')
      .select(
        'id, user_id, alias, mascot, avatar_key, companion_key, role, strikes, is_muted, mute_until, guidelines_accepted_at, account_status, created_at, updated_at'
      )
      .eq('user_id', userId)
      .single();

    if (error || !data) {
      throw new NotFoundError('Student profile');
    }

    const muteActive =
      Boolean(data.is_muted) &&
      (!data.mute_until || new Date(data.mute_until).getTime() > Date.now());

    return {
      id: data.id,
      userId: data.user_id,
      alias: data.alias,
      mascot: data.mascot,
      avatarKey: data.avatar_key || data.mascot,
      companionKey: data.companion_key || 'mellow',
      role: data.role || 'student',
      strikes: data.strikes ?? 0,
      guidelinesAcceptedAt: data.guidelines_accepted_at || null,
      accountStatus: data.account_status || 'active',
      isMuted: muteActive,
      muteUntil: data.mute_until,
      createdAt: data.created_at,
      updatedAt: data.updated_at
    };
  }

  public static async createProfile(
    userId: string,
    input: {
      alias: string;
      avatar_key?: string;
      companion_key?: AICompanionProfile;
      mascot?: MascotId;
    }
  ) {
    // Enforce "Once per user" (Design Doc Section 7)
    const { data: existing } = await supabaseAdmin
      .from('profiles')
      .select('id')
      .eq('user_id', userId)
      .maybeSingle();

    if (existing) {
      throw new ConflictError('Profile already exists for this account.', 'PROFILE_ALREADY_EXISTS');
    }

    // Check if user already accepted guidelines in guideline_acceptances
    const { data: guideline } = await supabaseAdmin
      .from('guideline_acceptances')
      .select('accepted_at')
      .eq('user_id', userId)
      .order('accepted_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    const now = new Date().toISOString();
    const avatarKey = input.avatar_key || input.mascot || 'otter';
    const mascot = input.mascot || (input.avatar_key as MascotId) || 'otter';
    const companionKey = input.companion_key || 'mellow';

    const { data, error } = await supabaseAdmin
      .from('profiles')
      .insert({
        user_id: userId,
        alias: input.alias,
        mascot,
        avatar_key: avatarKey,
        companion_key: companionKey,
        guidelines_accepted_at: guideline?.accepted_at || null,
        created_at: now,
        updated_at: now
      })
      .select('id, user_id, alias, mascot, avatar_key, companion_key, role, strikes, guidelines_accepted_at, created_at, updated_at')
      .single();

    if (error) {
      if (error.code === '23505') {
        throw new ConflictError('That alias is already taken. Please pick another one.', 'ALIAS_TAKEN');
      }
      throw new Error(error.message);
    }

    return data;
  }

  public static async acceptGuidelines(userId: string, version = '1.0.0') {
    const acceptedAt = new Date().toISOString();

    const { error: acceptErr } = await supabaseAdmin
      .from('guideline_acceptances')
      .upsert(
        {
          user_id: userId,
          version,
          accepted_at: acceptedAt
        },
        { onConflict: 'user_id,version' }
      );

    if (acceptErr) {
      throw new Error(`Could not record guideline acceptance: ${acceptErr.message}`);
    }

    // Also update profile if it already exists
    await supabaseAdmin
      .from('profiles')
      .update({
        guidelines_accepted_at: acceptedAt,
        updated_at: acceptedAt
      })
      .eq('user_id', userId);

    return {
      accepted: true,
      version,
      accepted_at: acceptedAt
    };
  }

  public static async updateMascot(userId: string, mascot: MascotId) {
    const { data, error } = await supabaseAdmin
      .from('profiles')
      .update({ mascot, avatar_key: mascot, updated_at: new Date().toISOString() })
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  public static generateNewAlias() {
    return {
      alias: AliasService.generate()
    };
  }

  public static async suggestAliases(count = 5) {
    const candidates = Array.from({ length: count }, () => AliasService.generate());
    try {
      const { data } = await supabaseAdmin
        .from('profiles')
        .select('alias')
        .in('alias', candidates);

      const taken = new Set((data || []).map((r: { alias: string }) => r.alias));
      const available = candidates.filter((a) => !taken.has(a));
      while (available.length < count) {
        const next = AliasService.generate();
        if (!taken.has(next) && !available.includes(next)) {
          available.push(next);
        }
      }
      return {
        alias: available[0],
        suggestions: available
      };
    } catch {
      return {
        alias: candidates[0],
        suggestions: candidates
      };
    }
  }
}
