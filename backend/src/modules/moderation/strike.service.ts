import { supabaseAdmin } from '../../config/supabase.js';

export type StrikeConsequence = 'warning' | 'muted_24h' | 'removed_pending_review';

export class StrikeService {
  /**
   * Documented Strike Policy (Design Doc Section 4):
   * - Strike 1: Warning
   * - Strike 2: 24-hour temporary mute
   * - Strike 3: Removal pending moderator review
   */
  public static async recordStrike(
    userId: string,
    reason: string,
    actionType: string
  ): Promise<{ strikeCount: number; consequence: StrikeConsequence; muteUntil: string | null }> {
    const cleanReason = reason?.trim() || 'Violated community guidelines';

    // 1. Record strike log
    await supabaseAdmin.from('user_strikes').insert({
      user_id: userId,
      reason: cleanReason,
      action_type: actionType,
      created_at: new Date().toISOString()
    });

    // 2. Count total strikes in past 30 days
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const { count } = await supabaseAdmin
      .from('user_strikes')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId)
      .gte('created_at', thirtyDaysAgo);

    const strikeCount = count || 1;
    let consequence: StrikeConsequence = 'warning';
    let muteUntil: string | null = null;

    if (strikeCount === 1) {
      consequence = 'warning';
      await supabaseAdmin
        .from('profiles')
        .update({ strikes: strikeCount, updated_at: new Date().toISOString() })
        .eq('user_id', userId);
    } else if (strikeCount === 2) {
      consequence = 'muted_24h';
      muteUntil = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
      await supabaseAdmin
        .from('profiles')
        .update({
          strikes: strikeCount,
          is_muted: true,
          mute_until: muteUntil,
          account_status: 'muted',
          updated_at: new Date().toISOString()
        })
        .eq('user_id', userId);
    } else {
      consequence = 'removed_pending_review';
      await supabaseAdmin
        .from('profiles')
        .update({
          strikes: strikeCount,
          is_muted: true,
          account_status: 'pending_removal',
          updated_at: new Date().toISOString()
        })
        .eq('user_id', userId);
    }

    return { strikeCount, consequence, muteUntil };
  }
}
