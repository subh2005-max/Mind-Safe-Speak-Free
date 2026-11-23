import { supabaseAdmin } from '../../config/supabase.js';

export class MessageRepository {
  public static async findByRoom(roomId: string, limit = 50, before?: string) {
    let query = supabaseAdmin
      .from('messages')
      .select('id, room_id, sender_id, sender_alias, sender_mascot, content, moderation_status, created_at')
      .eq('room_id', roomId)
      .eq('moderation_status', 'pass')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (before) {
      query = query.lt('created_at', before);
    }

    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return data ? data.reverse() : [];
  }

  public static async insert(data: {
    room_id: string;
    sender_id: string;
    sender_alias: string;
    sender_mascot: string;
    content: string;
    moderation_status: string;
  }) {
    const { data: created, error } = await supabaseAdmin
      .from('messages')
      .insert(data)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return created;
  }
}
