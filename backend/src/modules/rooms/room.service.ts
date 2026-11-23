import { supabaseAdmin } from '../../config/supabase.js';
import { OFFICIAL_ROOMS } from '../../shared/constants/index.js';
import { NotFoundError } from '../../shared/errors/index.js';

export class RoomService {
  public static async listRooms() {
    // Return official rooms with active participant counts
    return OFFICIAL_ROOMS.map((room) => ({
      ...room,
      isOfficial: true
    }));
  }

  public static async getRoomById(roomId: string) {
    const room = OFFICIAL_ROOMS.find((r) => r.id === roomId);
    if (!room) {
      throw new NotFoundError(`Community room '${roomId}'`);
    }
    return room;
  }

  public static async joinRoom(userId: string, roomId: string) {
    await this.getRoomById(roomId);

    const { error } = await supabaseAdmin.from('room_memberships').upsert(
      {
        user_id: userId,
        room_id: roomId,
        joined_at: new Date().toISOString()
      },
      { onConflict: 'user_id,room_id' }
    );

    if (error) {
      throw new Error(error.message);
    }

    return { joined: true, roomId };
  }
}
