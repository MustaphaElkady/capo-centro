'use server';

import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { notify } from '@/lib/email';
import { validatedBookingSchema, contactSchema, newsletterSchema } from '@/lib/validation';
import { quoteFor } from '@/lib/pricing';
import { headers } from 'next/headers';

export type ActionResult =
  | { ok: true }
  | { ok: false; error: 'validation' | 'unconfigured' | 'duplicate' | 'capacity' | 'rate_limited' | 'server' };

/**
 * Brief H2: a cheap per-client limit on the public forms, enforced in the database
 * so it holds across serverless instances. The bucket is the form plus the client
 * address; nothing about the visitor is stored beyond that.
 */
async function withinRateLimit(form: string, limit: number, windowSeconds: number): Promise<boolean> {
  try {
    const list = await headers();
    const forwarded = list.get('x-forwarded-for') ?? '';
    const address = forwarded.split(',')[0]?.trim() || list.get('x-real-ip') || 'unknown';
    const supabase = await createClient();
    if (!supabase) return true;
    const { data, error } = await supabase.rpc('take_rate_limit', {
      p_bucket: `${form}:${address}`,
      p_limit: limit,
      p_window_seconds: windowSeconds,
    });
    if (error) {
      // A broken limiter must not take the booking form down with it.
      console.error('[rate-limit] check failed:', error.message);
      return true;
    }
    return data !== false;
  } catch (error) {
    console.error('[rate-limit] check threw:', error instanceof Error ? error.message : error);
    return true;
  }
}

export async function createBooking(input: unknown): Promise<ActionResult> {
  const parsed = validatedBookingSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'validation' };
  if (!isSupabaseConfigured) return { ok: false, error: 'unconfigured' };
  if (!(await withinRateLimit('booking', 6, 3600))) return { ok: false, error: 'rate_limited' };

  const supabase = await createClient();
  if (!supabase) return { ok: false, error: 'unconfigured' };

  const data = parsed.data;

  /**
   * Brief items 10 and 16: the price and the date are decided here, on the
   * server. A browser can send any number it likes; only this value is stored.
   * If the trip has rules configured and the request breaks them, nothing is
   * written.
   */
  let quoteTotal: number | null = null;
  let depositAmount: number | null = null;
  let currency: string | null = null;

  if (data.bookingType === 'trip' && data.itemId) {
    const { data: trip } = await supabase.from('trips').select('*').eq('id', data.itemId).maybeSingle();
    if (trip) {
      const { data: blockedRows } = await supabase
        .from('trip_blocked_dates')
        .select('date')
        .eq('trip_id', data.itemId);
      const blocked = (blockedRows ?? []).map((row: { date: string }) => row.date);
      const quote = quoteFor(trip, { adults: data.guests, date: data.checkIn }, blocked);
      if (!quote.ok) return { ok: false, error: 'validation' };
      quoteTotal = quote.total;
      depositAmount = quote.dueNow;
      currency = quote.currency;
    }
  }

  /**
   * Brief H1: capacity and insert happen in one transaction inside Postgres, so two
   * requests arriving together cannot both take the last seat. A trip booking goes
   * through reserve_booking(); the other booking types keep the plain insert.
   */
  if (data.bookingType === 'trip' && data.itemId && data.checkIn) {
    const { data: bookingId, error: reserveError } = await supabase.rpc('reserve_booking', {
      p_item_id: data.itemId,
      p_item_title: data.itemTitle,
      p_customer_name: `${data.firstName} ${data.lastName}`.trim(),
      p_email: data.email,
      p_phone: data.phone,
      p_guests: data.guests,
      p_children: 0,
      p_check_in: data.checkIn,
      p_special_requests: data.specialRequests || null,
      p_quote_total: quoteTotal,
      p_deposit_amount: depositAmount,
      p_currency: currency,
      p_quote_breakdown: {},
    });

    if (reserveError) {
      console.error('[booking] reserve failed:', reserveError.message);
      return { ok: false, error: 'server' };
    }
    if (!bookingId) return { ok: false, error: 'capacity' };
  } else {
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
      quote_total: quoteTotal,
      deposit_amount: depositAmount,
      currency,
    });

    if (error) {
      console.error('[booking] insert failed:', error.message);
      return { ok: false, error: 'server' };
    }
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
  if (!(await withinRateLimit('contact', 5, 3600))) return { ok: false, error: 'rate_limited' };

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
  if (!(await withinRateLimit('newsletter', 3, 3600))) return { ok: false, error: 'rate_limited' };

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
