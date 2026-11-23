import { supabaseAdmin } from '../../config/supabase.js';
import { NotificationService } from './notification.service.js';

export class AlertService {
  public static async createAlert(userId: string, roomId: string, reason: string, urgency: string) {
    const { data, error } = await supabaseAdmin
      .from('volunteer_alerts')
      .insert({
        requested_by: userId,
        room_id: roomId,
        reason,
        urgency,
        status: 'open',
        created_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) throw new Error(error.message);

    await NotificationService.dispatchSimulatedAlert(data.id, { urgency });
    return data;
  }

  public static async getActiveAlerts() {
    const { data, error } = await supabaseAdmin
      .from('volunteer_alerts')
      .select('*')
      .eq('status', 'open')
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);
    return data;
  }
}
