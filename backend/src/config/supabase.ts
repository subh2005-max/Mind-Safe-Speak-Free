import { createClient } from '@supabase/supabase-js';
import { env } from './env.js';

// Public/Anon client used for user-scoped tokens and public operations
export const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
  auth: {
    persistSession: false,
    autoRefreshToken: false
  }
});

// Admin client with service-role key for backend safety enforcement, moderation, and DB access
// NEVER expose this client or its key to frontend code!
export const supabaseAdmin = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: {
    persistSession: false,
    autoRefreshToken: false
  }
});
