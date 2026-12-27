import type { Trip } from '@/lib/types';

/**
 * Server-side pricing and availability rules (brief items 10 and 16).
 *
 * Everything here is a pure function so the same answer is produced in the
 * booking action, the trip page and the admin preview. The browser may show a
 * quote, but only a value produced here is ever stored on a booking.
 */

export const CAIRO_TIME_ZONE = 'Africa/Cairo';

/** Today's date in Cairo as yyyy-mm-dd. The server never trusts a client clock. */
export function cairoToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: CAIRO_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** 0 = Sunday ... 6 = Saturday for a yyyy-mm-dd date. */
export function weekdayOf(isoDate: string): number {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return -1;
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

/**
 * A trip runs on a date when the weekly pattern allows it, the date is not in
 * the exception list, and it is not in the past. An unset pattern means the
 * owner has not restricted the trip, so every weekday is allowed.
 */
export function isTripAvailableOn(trip: Trip, isoDate: string, blockedDates: string[] = []): boolean {
  if (!isValidIsoDate(isoDate)) return false;
  if (isoDate < cairoToday()) return false;
  if (blockedDates.includes(isoDate)) return false;
  const weekdays = trip.operating_weekdays;
  if (Array.isArray(weekdays) && weekdays.length > 0) {
    return weekdays.includes(weekdayOf(isoDate));
  }
  return true;
}

/**
 * The same rule the server applies, exposed for the form so the visitor sees the
 * problem before submitting. The server still rechecks; this is a courtesy, not
 * the decision.
 */
export function isDateAllowed(
  isoDate: string,
  operatingWeekdays?: number[] | null,
  blockedDates: string[] = [],
  today: string = cairoToday()
): boolean {
  if (!isValidIsoDate(isoDate)) return false;
  if (isoDate < today) return false;
  if (blockedDates.includes(isoDate)) return false;
  if (Array.isArray(operatingWeekdays) && operatingWeekdays.length > 0) {
    return operatingWeekdays.includes(weekdayOf(isoDate));
  }
  return true;
}

export interface QuoteInput {
  adults: number;
  children?: number;
  date?: string;
}

export type QuoteReason =
  | 'too_few_guests'
  | 'too_many_guests'
  | 'date_unavailable'
  | 'child_price_not_set'
  | 'price_not_set';

export interface Quote {
  ok: boolean;
  reason?: QuoteReason;
  currency: string;
  adults: number;
  children: number;
  /** Total for the party. Null when the owner has not configured a price. */
  total: number | null;
  /** Amount due at booking. Equals the total when no deposit is configured. */
  dueNow: number | null;
  /** Remaining balance, null when there is nothing left to pay later. */
  balance: number | null;
  balanceDueDays: number | null;
}

const round2 = (value: number) => Math.round(value * 100) / 100;

export function quoteFor(trip: Trip, input: QuoteInput, blockedDates: string[] = []): Quote {
  const adults = Math.max(0, Math.trunc(input.adults || 0));
  const children = Math.max(0, Math.trunc(input.children || 0));
  const currency = (trip.currency ?? 'EUR').toUpperCase();
  const base: Quote = {
    ok: false,
    currency,
    adults,
    children,
    total: null,
    dueNow: null,
    balance: null,
    balanceDueDays: trip.balance_due_days ?? null,
  };

  const minGuests = trip.min_guests ?? 1;
  const maxGuests = trip.max_guests ?? 60;
  const party = adults + children;
  if (party < minGuests) return { ...base, reason: 'too_few_guests' };
  if (party > maxGuests) return { ...base, reason: 'too_many_guests' };
  if (input.date && !isTripAvailableOn(trip, input.date, blockedDates)) {
    return { ...base, reason: 'date_unavailable' };
  }
  if (!Number.isFinite(trip.price) || trip.price <= 0) return { ...base, reason: 'price_not_set' };

  let childUnit = 0;
  if (children > 0) {
    if (typeof trip.child_price_percent !== 'number') {
      return { ...base, reason: 'child_price_not_set' };
    }
    childUnit = (trip.price * trip.child_price_percent) / 100;
  }

  const total = round2(adults * trip.price + children * childUnit);
  const depositPercent = typeof trip.deposit_percent === 'number' ? trip.deposit_percent : 100;
  const dueNow = round2((total * depositPercent) / 100);
  const balance = round2(total - dueNow);

  return {
    ok: true,
    currency,
    adults,
    children,
    total,
    dueNow,
    balance: balance > 0 ? balance : null,
    balanceDueDays: balance > 0 ? (trip.balance_due_days ?? null) : null,
  };
}
