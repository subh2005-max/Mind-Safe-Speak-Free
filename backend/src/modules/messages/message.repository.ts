import { supabaseAdmin } from '../../config/supabase.js';

export class MessageRepository {
  public static async findByRoom(roomId: string, limit = 50, before?: string) {
    let query = supabaseAdmin
      .from('messages')
      .select('id, room_id, sender_id, sender_alias, sender_mascot, content, moderation_status, client_msg_id, created_at')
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

  public static async findByClientMsgId(senderId: string, clientMsgId: string) {
    const { data, error } = await supabaseAdmin
      .from('messages')
      .select('id, room_id, sender_id, sender_alias, sender_mascot, content, moderation_status, client_msg_id, created_at')
      .eq('sender_id', senderId)
      .eq('client_msg_id', clientMsgId)
      .maybeSingle();

    if (error) throw new Error(error.message);
    return data;
  }

  public static async insert(data: {
    room_id: string;
    sender_id: string;
    sender_alias: string;
    sender_mascot: string;
    content: string;
    moderation_status: string;
    client_msg_id?: string | null;
  }) {
    const { data: created, error } = await supabaseAdmin
      .from('messages')
      .insert(data)
      .select('id, room_id, sender_id, sender_alias, sender_mascot, content, moderation_status, client_msg_id, created_at')
      .single();

    if (error) {
      const err: any = new Error(error.message);
      err.pgCode = error.code;
      throw err;
    }
    return created;
  }
}
