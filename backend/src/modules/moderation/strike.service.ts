import { supabaseAdmin } from '../../config/supabase.js';

export class StrikeService {
  public static async recordStrike(userId: string, reason: string, actionType: string) {
    // 1. Record strike log
    await supabaseAdmin.from('user_strikes').insert({
      user_id: userId,
      reason,
      action_type: actionType,
      created_at: new Date().toISOString()
    });

    // 2. Count active strikes in past 30 days
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const { count } = await supabaseAdmin
      .from('user_strikes')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId)
      .gte('created_at', thirtyDaysAgo);

    const strikeCount = count || 1;

    // Apply 24h mute on 2nd strike, 7d mute on 3rd+ strike
    if (strikeCount >= 2) {
      const muteHours = strikeCount >= 3 ? 168 : 24;
      const muteUntil = new Date(Date.now() + muteHours * 60 * 60 * 1000).toISOString();
      await supabaseAdmin
        .from('profiles')
        .update({ is_muted: true, mute_until: muteUntil })
        .eq('user_id', userId);
    }

    return { strikeCount };
  }
}
