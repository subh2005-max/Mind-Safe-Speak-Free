import { supabaseAdmin } from '../../config/supabase.js';
import { logger } from '../../config/logger.js';

export class AccountService {
  /**
   * Deletes all user server-side data and removes the Supabase Auth user.
   * Per Design Doc Retention table:
   * - Room messages, profile, guidelines, memberships, preferences, strikes,
   *   alerts, intake results, companion traces, and reports are deleted.
   * - crisis_events.user_id is set to NULL (preserving anonymous 12-month audit count without PII).
   * - supabaseAdmin.auth.admin.deleteUser(userId) removes the identity from auth.users.
   */
  public static async deleteAccount(userId: string) {
    logger.info('Commencing full privacy-first account deletion sequence', { userId });

    await supabaseAdmin.from('guideline_acceptances').delete().eq('user_id', userId);
    await supabaseAdmin.from('room_memberships').delete().eq('user_id', userId);
    await supabaseAdmin.from('user_preferences').delete().eq('user_id', userId);
    await supabaseAdmin.from('user_strikes').delete().eq('user_id', userId);
    await supabaseAdmin.from('crisis_alerts').delete().eq('user_id', userId);
    await supabaseAdmin.from('volunteer_alerts').delete().eq('requested_by', userId);
    await supabaseAdmin.from('volunteers').delete().eq('user_id', userId);
    await supabaseAdmin.from('intake_results').delete().eq('user_id', userId);
    await supabaseAdmin.from('companion_traces').delete().eq('user_id', userId);
    await supabaseAdmin.from('message_reports').delete().eq('reporter_id', userId);

    // Anonymize crisis_events reference so 12-month anonymous event metrics retain no user link
    await supabaseAdmin.from('crisis_events').update({ user_id: null }).eq('user_id', userId);

    // Delete user's room messages per Design Doc Retention ("Deleted with the account")
    await supabaseAdmin.from('messages').delete().eq('sender_id', userId);

    // Delete profile
    await supabaseAdmin.from('profiles').delete().eq('user_id', userId);

    // Delete auth user from Supabase Auth (clears email & auth sessions)
    const { error: authError } = await supabaseAdmin.auth.admin.deleteUser(userId);
    if (authError) {
      logger.error('Failed to delete auth user from Supabase Auth', authError, { userId });
      throw new Error(authError.message);
    }

    logger.info('Account deletion completed successfully', { userId });
    return { deleted: true };
  }
}
