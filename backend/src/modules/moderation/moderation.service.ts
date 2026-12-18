import { supabaseAdmin } from '../../config/supabase.js';
import { ReportService } from './report.service.js';
import { StrikeService } from './strike.service.js';
import { ValidationError } from '../../shared/errors/index.js';

export class ModerationService {
  public static async reportMessage(reporterId: string, messageId: string, reason: string, details?: string) {
    return ReportService.fileReport(reporterId, messageId, reason, details);
  }

  public static async getModerationQueue() {
    const [{ data: pendingReports, error: reportErr }, { data: heldMessages, error: msgErr }] = await Promise.all([
      supabaseAdmin
        .from('message_reports')
        .select('id, message_id, reason, details, status, created_at, messages(id, content, sender_alias, room_id, moderation_status, created_at)')
        .eq('status', 'pending')
        .order('created_at', { ascending: false }),
      supabaseAdmin
        .from('messages')
        .select('id, room_id, sender_id, sender_alias, content, moderation_status, created_at')
        .eq('moderation_status', 'hold')
        .order('created_at', { ascending: false })
    ]);

    if (reportErr) throw new Error(reportErr.message);
    if (msgErr) throw new Error(msgErr.message);

    return {
      reports: pendingReports || [],
      held_messages: heldMessages || []
    };
  }

  public static async takeAction(
    moderatorId: string,
    input: {
      reportId?: string;
      messageId?: string;
      targetUserId?: string;
      action: 'warn' | 'mute_24h' | 'remove' | 'ban' | 'dismiss';
      notes?: string;
    }
  ) {
    const { action, notes } = input;
    let messageId = input.messageId || null;
    let targetUserId = input.targetUserId || null;

    if (action !== 'dismiss' && (!notes || notes.trim().length === 0)) {
      throw new ValidationError('A reason/note is required when applying a moderation action');
    }

    if (input.reportId) {
      const { data: report } = await supabaseAdmin
        .from('message_reports')
        .select('message_id, messages(sender_id)')
        .eq('id', input.reportId)
        .single();

      if (report) {
        messageId = messageId || report.message_id;
        targetUserId = targetUserId || (report as any).messages?.sender_id || null;
      }
    } else if (messageId && !targetUserId) {
      const { data: msg } = await supabaseAdmin
        .from('messages')
        .select('sender_id')
        .eq('id', messageId)
        .single();
      targetUserId = msg?.sender_id || null;
    }

    // Apply strike policy or direct action
    let strikeOutcome = null;
    if (targetUserId && action !== 'dismiss') {
      strikeOutcome = await StrikeService.recordStrike(
        targetUserId,
        notes || 'Violated community guidelines',
        action
      );

      // Update message visibility if removed/banned/muted
      if (messageId && (action === 'remove' || action === 'ban' || action === 'mute_24h')) {
        await supabaseAdmin
          .from('messages')
          .update({ moderation_status: 'blocked' })
          .eq('id', messageId);
      }
    }

    // Record audited moderation action
    let auditRecord = null;
    if (targetUserId) {
      const { data: audit, error: auditErr } = await supabaseAdmin
        .from('moderation_actions')
        .insert({
          moderator_id: moderatorId,
          target_user_id: targetUserId,
          message_id: messageId,
          action,
          notes: notes || null,
          created_at: new Date().toISOString()
        })
        .select()
        .single();

      if (auditErr) throw new Error(auditErr.message);
      auditRecord = audit;
    }

    // Update report status if reportId supplied
    let updatedReport = null;
    if (input.reportId) {
      const { data, error } = await supabaseAdmin
        .from('message_reports')
        .update({
          status: action === 'dismiss' ? 'dismissed' : 'actioned',
          actioned_by: moderatorId,
          action_taken: action,
          actioned_at: new Date().toISOString()
        })
        .eq('id', input.reportId)
        .select()
        .single();

      if (error) throw new Error(error.message);
      updatedReport = data;
    }

    return {
      report: updatedReport,
      audit: auditRecord,
      strikeOutcome
    };
  }
}
