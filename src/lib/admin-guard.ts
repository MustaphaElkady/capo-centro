import { redirect } from 'next/navigation';
import type { User } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';

/**
 * The authoritative admin check.
 *
 * A Supabase session is not authorisation: anyone who could create an account
 * would otherwise hold it. Every admin surface, server action and admin API
 * route goes through this, and membership in public.admins decides. The check
 * uses the is_admin() function, which is SECURITY DEFINER, so it works without
 * granting read access to the admins table.
 */
export async function getAdminUser(): Promise<User | null> {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: isAdmin, error } = await supabase.rpc('is_admin', { check_user_id: user.id });
  if (error || isAdmin !== true) return null;

  return user;
}

export async function requireAdmin(locale: string): Promise<User> {
  const user = await getAdminUser();
  if (!user) redirect(`/${locale}/admin/login`);
  return user;
}
