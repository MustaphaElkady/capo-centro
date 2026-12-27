'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { loginSchema } from '@/lib/validation';

export async function signIn(locale: string, input: unknown): Promise<{ ok: boolean }> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success || !isSupabaseConfigured) return { ok: false };

  const supabase = await createClient();
  if (!supabase) return { ok: false };

  const { data: signIn, error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error || !signIn.user) {
    // The form shows one message for every failure, on purpose: it must not tell
    // an attacker whether an address exists. The real reason goes to the server
    // log so a genuine lockout can be told apart from a wrong password.
    console.error('[auth] sign-in failed:', error?.code ?? error?.message ?? 'no user returned');
    return { ok: false };
  }

  // A valid password is not enough: the account must also be in public.admins.
  // Only an explicit "not an admin" closes the session. A failing lookup must not
  // lock a real admin out of the admin area; the page guard is the authority and
  // applies the same rule on every request.
  const { data: isAdmin } = await supabase.rpc('is_admin', { check_user_id: signIn.user.id });
  if (isAdmin === false) {
    console.error('[auth] sign-in refused: account is not in public.admins');
    await supabase.auth.signOut();
    return { ok: false };
  }

  redirect(`/${locale}/admin`);
}

export async function signOut(locale: string) {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  redirect(`/${locale}/admin/login`);
}
