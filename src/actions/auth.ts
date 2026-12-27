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

  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { ok: false };

  // A valid password is not enough: the account must also be in public.admins.
  // A non-admin session is closed again straight away.
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false };
  const { data: isAdmin } = await supabase.rpc('is_admin', { check_user_id: user.id });
  if (isAdmin !== true) {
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
