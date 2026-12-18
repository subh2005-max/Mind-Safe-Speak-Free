import { supabaseAdmin } from '../../config/supabase.js';
import { ConflictError } from '../../shared/errors/index.js';

export class ReportService {
  public static async fileReport(reporterId: string, messageId: string, reason: string, details?: string) {
    // Enforce one report per user per message (Design Doc Section 7)
    const { data: existing } = await supabaseAdmin
      .from('message_reports')
      .select('id')
      .eq('message_id', messageId)
      .eq('reporter_id', reporterId)
      .maybeSingle();

    if (existing) {
      throw new ConflictError('You have already reported this message.', 'DUPLICATE_REPORT');
    }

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

    if (error) {
      if (error.code === '23505') {
        throw new ConflictError('You have already reported this message.', 'DUPLICATE_REPORT');
      }
      throw new Error(error.message);
    }
    return data;
  }
}
