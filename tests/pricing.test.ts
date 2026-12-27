import { describe, expect, it } from 'vitest';
import type { Trip } from '@/lib/types';
import {
  cairoToday,
  isDateAllowed,
  isValidIsoDate,
  quoteFor,
  weekdayOf,
} from '@/lib/pricing';

/** Minimal trip row: only the fields pricing reads. */
function trip(overrides: Partial<Trip> = {}): Trip {
  return {
    id: 'trip-1',
    slug: 'test-trip',
    destination_id: null,
    category: 'water-sports',
    price: 100,
    duration_days: 1,
    is_bestseller: false,
    title_i18n: { en: 'Test' },
    overview_i18n: { en: 'Test' },
    included_i18n: { en: [] },
    excluded_i18n: { en: [] },
    itinerary_i18n: { en: [] },
    departure_info_i18n: { en: '' },
    images: [],
    created_at: '2026-01-01T00:00:00Z',
    ...overrides,
  } as Trip;
}

describe('quoteFor', () => {
  it('charges the adult price for a party of adults', () => {
    const quote = quoteFor(trip(), { adults: 3 });
    expect(quote.ok).toBe(true);
    expect(quote.total).toBe(300);
    expect(quote.dueNow).toBe(300);
    // Nothing is left to pay later, which the quote reports as null.
    expect(quote.balance).toBeNull();
  });

  it('applies the child percentage to children only', () => {
    const quote = quoteFor(trip({ child_price_percent: 50 }), { adults: 2, children: 2 });
    expect(quote.total).toBe(300);
  });

  it('refuses children when no child price is configured', () => {
    const quote = quoteFor(trip(), { adults: 2, children: 1 });
    expect(quote.ok).toBe(false);
    expect(quote.reason).toBe('child_price_not_set');
  });

  it('splits a deposit and keeps the balance', () => {
    const quote = quoteFor(trip({ deposit_percent: 20, balance_due_days: 14 }), { adults: 2 });
    expect(quote.total).toBe(200);
    expect(quote.dueNow).toBe(40);
    expect(quote.balance).toBe(160);
    expect(quote.balanceDueDays).toBe(14);
  });

  it('enforces the minimum and maximum party size', () => {
    expect(quoteFor(trip({ min_guests: 4 }), { adults: 2 }).reason).toBe('too_few_guests');
    expect(quoteFor(trip({ max_guests: 8 }), { adults: 9 }).reason).toBe('too_many_guests');
  });

  it('refuses a trip with no price set', () => {
    expect(quoteFor(trip({ price: 0 }), { adults: 2 }).reason).toBe('price_not_set');
  });

  it('refuses a date the trip does not run', () => {
    const quote = quoteFor(trip({ operating_weekdays: [1] }), { adults: 2, date: '2027-06-15' });
    expect(quote.ok).toBe(false);
    expect(quote.reason).toBe('date_unavailable');
  });

  it('refuses a blocked date', () => {
    const quote = quoteFor(trip(), { adults: 2, date: '2027-06-15' }, ['2027-06-15']);
    expect(quote.reason).toBe('date_unavailable');
  });

  it('rounds a fractional total to cents', () => {
    const quote = quoteFor(trip({ price: 33.335, child_price_percent: 50 }), { adults: 1, children: 1 });
    expect(quote.total).toBe(50);
  });
});

describe('dates', () => {
  it('rejects malformed and impossible dates', () => {
    expect(isValidIsoDate('2027-02-30')).toBe(false);
    expect(isValidIsoDate('15-06-2027')).toBe(false);
    expect(isValidIsoDate('2027-06-15')).toBe(true);
  });

  it('reports the weekday with Sunday as 0', () => {
    expect(weekdayOf('2027-06-13')).toBe(0);
    expect(weekdayOf('2027-06-15')).toBe(2);
  });

  it('refuses dates in the past and accepts future ones', () => {
    const today = cairoToday(new Date('2026-12-27T09:00:00Z'));
    expect(isDateAllowed('2026-12-26', null, [], today)).toBe(false);
    expect(isDateAllowed('2027-06-15', null, [], today)).toBe(true);
  });

  it('treats an unset weekly pattern as every day', () => {
    expect(isDateAllowed('2027-06-15', null, [], '2026-12-27')).toBe(true);
    expect(isDateAllowed('2027-06-15', [], [], '2026-12-27')).toBe(true);
  });

  it('honours a restricted weekly pattern', () => {
    expect(isDateAllowed('2027-06-15', [2], [], '2026-12-27')).toBe(true);
    expect(isDateAllowed('2027-06-16', [2], [], '2026-12-27')).toBe(false);
  });
});
