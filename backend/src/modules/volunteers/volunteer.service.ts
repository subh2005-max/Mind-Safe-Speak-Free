import { supabaseAdmin } from '../../config/supabase.js';

export class VolunteerService {
  public static async registerInterest(userId: string, skills: string[]) {
    const { data, error } = await supabaseAdmin
      .from('volunteers')
      .upsert({
        user_id: userId,
        skills,
        status: 'pending_verification',
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  }

  public static async getVolunteerStatus(userId: string) {
    const { data } = await supabaseAdmin
      .from('volunteers')
      .select('status, verified_at, updated_at')
      .eq('user_id', userId)
      .single();

    return data || { status: 'not_registered' };
  }
}
