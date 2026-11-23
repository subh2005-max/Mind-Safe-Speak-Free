import { supabaseAdmin } from '../../config/supabase.js';
import { NotFoundError } from '../../shared/errors/index.js';
import { MascotId } from '../../shared/types/index.js';
import { AliasService } from './alias.service.js';

export class UserService {
  public static async getProfile(userId: string) {
    const { data, error } = await supabaseAdmin
      .from('profiles')
      .select('id, user_id, alias, mascot, is_muted, mute_until, created_at, updated_at')
      .eq('user_id', userId)
      .single();

    if (error || !data) {
      throw new NotFoundError('Student profile');
    }

    return {
      id: data.id,
      userId: data.user_id,
      alias: data.alias,
      mascot: data.mascot,
      isMuted: data.is_muted,
      muteUntil: data.mute_until,
      createdAt: data.created_at,
      updatedAt: data.updated_at
    };
  }

  public static async updateMascot(userId: string, mascot: MascotId) {
    const { data, error } = await supabaseAdmin
      .from('profiles')
      .update({ mascot, updated_at: new Date().toISOString() })
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  public static generateNewAlias() {
    return {
      alias: AliasService.generate()
    };
  }
}
