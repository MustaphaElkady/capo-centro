'use server';

import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { notify } from '@/lib/email';
import { validatedBookingSchema, contactSchema, newsletterSchema } from '@/lib/validation';

export type ActionResult =
  | { ok: true }
  | { ok: false; error: 'validation' | 'unconfigured' | 'duplicate' | 'server' };

export async function createBooking(input: unknown): Promise<ActionResult> {
  const parsed = validatedBookingSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'validation' };
  if (!isSupabaseConfigured) return { ok: false, error: 'unconfigured' };

  const supabase = await createClient();
  if (!supabase) return { ok: false, error: 'unconfigured' };

  const data = parsed.data;
  const { error } = await supabase.from('bookings').insert({
    booking_type: data.bookingType,
    item_id: data.itemId ?? null,
    item_title: data.itemTitle,
    customer_name: `${data.firstName} ${data.lastName}`.trim(),
    email: data.email,
    phone: data.phone,
    guests: data.guests,
    check_in: data.checkIn || null,
    check_out: data.checkOut || null,
    airport: data.airport || null,
    special_requests: data.specialRequests || null,
  });

  if (error) {
    console.error('[booking] insert failed:', error.message);
    return { ok: false, error: 'server' };
  }

  await notify(`New ${data.bookingType} booking — ${data.itemTitle}`, {
    Type: data.bookingType,
    Item: data.itemTitle,
    Name: `${data.firstName} ${data.lastName}`,
    Email: data.email,
    Phone: data.phone,
    Guests: data.guests,
    'Check in / date': data.checkIn,
    'Check out': data.checkOut,
    Airport: data.airport,
    Requests: data.specialRequests,
  });

  return { ok: true };
}

export async function sendContactMessage(input: unknown): Promise<ActionResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'validation' };
  if (!isSupabaseConfigured) return { ok: false, error: 'unconfigured' };

  const supabase = await createClient();
  if (!supabase) return { ok: false, error: 'unconfigured' };

  const { error } = await supabase.from('contact_messages').insert(parsed.data);
  if (error) {
    console.error('[contact] insert failed:', error.message);
    return { ok: false, error: 'server' };
  }

  await notify('New contact message', {
    Name: parsed.data.name,
    Email: parsed.data.email,
    Subject: parsed.data.subject,
    Message: parsed.data.message,
  });

  return { ok: true };
}

export async function subscribeToNewsletter(input: unknown): Promise<ActionResult> {
  const parsed = newsletterSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'validation' };
  if (!isSupabaseConfigured) return { ok: false, error: 'unconfigured' };

  const supabase = await createClient();
  if (!supabase) return { ok: false, error: 'unconfigured' };

  const { error } = await supabase.from('newsletter_subscribers').insert({ email: parsed.data.email.toLowerCase() });
  if (error) {
    if (error.code === '23505') return { ok: false, error: 'duplicate' };
    console.error('[newsletter] insert failed:', error.message);
    return { ok: false, error: 'server' };
  }

  return { ok: true };
}
