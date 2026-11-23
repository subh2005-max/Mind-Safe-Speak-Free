import { supabaseAdmin } from '../../config/supabase.js';
import { ReportService } from './report.service.js';
import { StrikeService } from './strike.service.js';

export class ModerationService {
  public static async reportMessage(reporterId: string, messageId: string, reason: string, details?: string) {
    return ReportService.fileReport(reporterId, messageId, reason, details);
  }

  public static async getModerationQueue() {
    const { data, error } = await supabaseAdmin
      .from('message_reports')
      .select('*, messages(id, content, sender_alias, room_id, created_at)')
      .eq('status', 'pending')
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);
    return data;
  }

  public static async takeAction(moderatorId: string, reportId: string, action: string, notes?: string) {
    const { data: report } = await supabaseAdmin
      .from('message_reports')
      .select('message_id, messages(sender_id)')
      .eq('id', reportId)
      .single();

    if (report && action !== 'dismiss') {
      const senderId = (report as any).messages?.sender_id;
      if (senderId) {
        await StrikeService.recordStrike(senderId, notes || 'Violated community guidelines', action);
      }
    }

    const { data, error } = await supabaseAdmin
      .from('message_reports')
      .update({
        status: action === 'dismiss' ? 'dismissed' : 'actioned',
        actioned_by: moderatorId,
        action_taken: action,
        actioned_at: new Date().toISOString()
      })
      .eq('id', reportId)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  }
}
