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

  redirect(`/${locale}/admin`);
}

export async function signOut(locale: string) {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  redirect(`/${locale}/admin/login`);
}
