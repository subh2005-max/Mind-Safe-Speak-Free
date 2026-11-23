import { supabaseAdmin } from '../../config/supabase.js';

export class ResourceService {
  public static async listResources(category?: string) {
    let query = supabaseAdmin.from('resources').select('*');
    if (category) {
      query = query.eq('category', category);
    }
    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return data;
  }
}
