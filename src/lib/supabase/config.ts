export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';
export const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';

/**
 * True only when both public keys look real. When this is false the app serves the
 * bundled seed content so the site is previewable without a database — see README.
 */
export const isSupabaseConfigured =
  /^https?:\/\/.+/.test(SUPABASE_URL) && SUPABASE_ANON_KEY.length > 20;

export const hasServiceRole = SUPABASE_SERVICE_ROLE_KEY.length > 20;
