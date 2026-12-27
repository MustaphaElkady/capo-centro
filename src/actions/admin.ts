'use server';

import { revalidatePath } from 'next/cache';
import type { SupabaseClient } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/server';
import { getAdminUser } from '@/lib/admin-guard';
import { createAdminClient } from '@/lib/supabase/admin';
import {
  destinationSchema,
  faqSchema,
  guideSchema,
  hotelSchema,
  postSchema,
  reviewSchema,
  settingsSchema,
  tripSchema,
  vehicleSchema,
} from '@/lib/validation';
import type { BookingStatus } from '@/lib/types';

export type { EntityTable };

export type AdminResult = { ok: true; id?: string } | { ok: false; error: string };

import type { EntityTable } from '@/lib/entities';

async function requireAdmin(): Promise<SupabaseClient> {
  const supabase = await createClient();
  if (!supabase) throw new Error('Supabase is not configured');
  // Membership in public.admins decides, not the presence of a session.
  const user = await getAdminUser();
  if (!user) throw new Error('Unauthorized');
  return createAdminClient() ?? supabase;
}

const schemas = {
  trips: tripSchema,
  hotels: hotelSchema,
  transfer_vehicles: vehicleSchema,
  blog_posts: postSchema,
  faq_entries: faqSchema,
  guides: guideSchema,
  destinations: destinationSchema,
  reviews: reviewSchema,
} as const;

export async function saveEntity(table: EntityTable, input: unknown): Promise<AdminResult> {
  try {
    const supabase = await requireAdmin();
    const parsed = schemas[table].safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message ?? 'Invalid data' };
    }
    const payload = { ...parsed.data } as Record<string, unknown>;
    const id = payload.id as string | undefined;
    delete payload.id;

    const query = id
      ? supabase.from(table).update(payload).eq('id', id).select('id').single()
      : supabase.from(table).insert(payload).select('id').single();

    const { data, error } = await query;
    if (error) return { ok: false, error: error.message };

    revalidatePath('/[locale]/admin', 'layout');
    return { ok: true, id: (data as { id: string } | null)?.id };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function deleteEntity(table: EntityTable, id: string): Promise<AdminResult> {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase.from(table).delete().eq('id', id);
    if (error) return { ok: false, error: error.message };
    revalidatePath('/[locale]/admin', 'layout');
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function updateBookingStatus(id: string, status: BookingStatus): Promise<AdminResult> {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase.from('bookings').update({ status }).eq('id', id);
    if (error) return { ok: false, error: error.message };
    revalidatePath('/[locale]/admin', 'layout');
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

/**
 * Brief items 1, 2, 4 and 5. One row, id = 1. Empty fields are stored as null so
 * "not supplied" stays one value, and the site keeps hiding anything null.
 */
export async function saveSettings(input: unknown): Promise<AdminResult> {
  try {
    const supabase = await requireAdmin();
    const parsed = settingsSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message ?? 'Invalid data' };
    }
    const { error } = await supabase
      .from('site_settings')
      .upsert({ id: 1, ...parsed.data, updated_at: new Date().toISOString() }, { onConflict: 'id' });
    if (error) return { ok: false, error: error.message };
    revalidatePath('/[locale]', 'layout');
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}
