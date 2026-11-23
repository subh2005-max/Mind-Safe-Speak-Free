import { supabaseAdmin } from '../../config/supabase.js';
import { logger } from '../../config/logger.js';

export class AccountService {
  public static async deleteAccount(userId: string) {
    logger.info('Commencing full privacy-first account deletion sequence', { userId });

    // Delete student records in transactional order
    await supabaseAdmin.from('guideline_acceptances').delete().eq('user_id', userId);
    await supabaseAdmin.from('room_memberships').delete().eq('user_id', userId);
    await supabaseAdmin.from('user_preferences').delete().eq('user_id', userId);
    await supabaseAdmin.from('user_strikes').delete().eq('user_id', userId);
    await supabaseAdmin.from('volunteer_alerts').delete().eq('requested_by', userId);
    await supabaseAdmin.from('volunteers').delete().eq('user_id', userId);
    await supabaseAdmin.from('intake_results').delete().eq('user_id', userId);
    
    // Anonymize previously authored public room messages (replace alias with 'Former Student')
    await supabaseAdmin
      .from('messages')
      .update({ sender_alias: 'Former Student', sender_mascot: 'otter' })
      .eq('sender_id', userId);

    // Delete profile
    await supabaseAdmin.from('profiles').delete().eq('user_id', userId);

    // Delete auth user from Supabase Auth
    const { error: authError } = await supabaseAdmin.auth.admin.deleteUser(userId);
    if (authError) {
      logger.error('Failed to delete auth user from Supabase Auth', authError, { userId });
      throw new Error(authError.message);
    }

    logger.info('Account deletion completed successfully', { userId });
    return { deleted: true };
  }
}
