import { createClient as createSupabaseClient, type SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_URL, hasServiceRole, isSupabaseConfigured } from './config';

/**
 * Service-role client for admin mutations. Falls back to the anon key when the
 * service role key is not set — the RLS policies still allow authenticated admins.
 */
export function createAdminClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  return createSupabaseClient(SUPABASE_URL, hasServiceRole ? SUPABASE_SERVICE_ROLE_KEY : SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
