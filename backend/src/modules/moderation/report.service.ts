import { supabaseAdmin } from '../../config/supabase.js';

export class ReportService {
  public static async fileReport(reporterId: string, messageId: string, reason: string, details?: string) {
    const { data, error } = await supabaseAdmin
      .from('message_reports')
      .insert({
        reporter_id: reporterId,
        message_id: messageId,
        reason,
        details: details || null,
        status: 'pending',
        created_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  }
}
