import { supabaseAdmin } from '../../config/supabase.js';

export class AdminService {
  public static async getSystemMetrics() {
    const [profilesCount, messagesCount, reportsCount, activeStrikesCount] = await Promise.all([
      supabaseAdmin.from('profiles').select('id', { count: 'exact', head: true }),
      supabaseAdmin.from('messages').select('id', { count: 'exact', head: true }),
      supabaseAdmin.from('message_reports').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
      supabaseAdmin.from('user_strikes').select('id', { count: 'exact', head: true })
    ]);

    return {
      totalStudentsRegistered: profilesCount.count || 0,
      totalMessagesSent: messagesCount.count || 0,
      pendingModerationReports: reportsCount.count || 0,
      totalStrikesIssued: activeStrikesCount.count || 0,
      systemStatus: 'healthy',
      statelessInstanceUptime: process.uptime()
    };
  }
}
