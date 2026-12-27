import { describe, expect, it } from 'vitest';
import {
  bookingSchema,
  contactSchema,
  newsletterSchema,
  tripSchema,
  validatedBookingSchema,
} from '@/lib/validation';

const goodBooking = {
  bookingType: 'trip' as const,
  itemId: '00000000-0000-4000-8000-000000000001',
  itemTitle: 'Marsa Alam snorkelling',
  firstName: 'Ada',
  lastName: 'Lovelace',
  email: 'ada@example.com',
  phone: '+201000000000',
  guests: 2,
  checkIn: '2027-06-15',
  checkOut: '',
  specialRequests: '',
};

describe('booking schema', () => {
  it('accepts a valid trip booking', () => {
    expect(bookingSchema.safeParse(goodBooking).success).toBe(true);
  });

  it('rejects a bad email and a bad guest count', () => {
    expect(bookingSchema.safeParse({ ...goodBooking, email: 'nope' }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...goodBooking, guests: 0 }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...goodBooking, guests: 99 }).success).toBe(false);
  });

  it('rejects a hotel stay that ends before it starts', () => {
    const result = validatedBookingSchema.safeParse({
      ...goodBooking,
      bookingType: 'hotel',
      checkIn: '2027-06-15',
      checkOut: '2027-06-14',
    });
    expect(result.success).toBe(false);
  });

  it('accepts a hotel stay with a proper range', () => {
    const result = validatedBookingSchema.safeParse({
      ...goodBooking,
      bookingType: 'hotel',
      checkIn: '2027-06-15',
      checkOut: '2027-06-18',
    });
    expect(result.success).toBe(true);
  });
});

describe('contact and newsletter', () => {
  it('accepts a real message and refuses an empty one', () => {
    expect(
      contactSchema.safeParse({
        name: 'Ada',
        email: 'ada@example.com',
        subject: 'Diving in June',
        message: 'We are two adults looking at the second week of June.',
      }).success
    ).toBe(true);
    expect(contactSchema.safeParse({ name: '', email: 'x', subject: '', message: '' }).success).toBe(false);
  });

  it('accepts an address and refuses a non-address', () => {
    expect(newsletterSchema.safeParse({ email: 'ada@example.com' }).success).toBe(true);
    expect(newsletterSchema.safeParse({ email: 'ada' }).success).toBe(false);
  });
});

describe('trip schema', () => {
  const goodTrip = {
    slug: 'marsa-snorkel-1',
    destination_id: null,
    category: 'water-sports',
    price: 299,
    duration_days: 3,
    is_bestseller: false,
    title_i18n: { en: 'Snorkelling' },
    overview_i18n: { en: 'Three days' },
    included_i18n: { en: ['guide'] },
    excluded_i18n: { en: [] },
    itinerary_i18n: { en: [] },
    departure_info_i18n: { en: '' },
    images: ['/photos/trip-reef.svg'],
    images_alt: ['Illustration of a coral reef'],
    min_guests: 1,
    max_guests: 10,
  };

  it('accepts a well-formed trip', () => {
    expect(tripSchema.safeParse(goodTrip).success).toBe(true);
  });

  it('refuses a negative price and an impossible party size', () => {
    expect(tripSchema.safeParse({ ...goodTrip, price: -1 }).success).toBe(false);
    expect(tripSchema.safeParse({ ...goodTrip, min_guests: 12, max_guests: 4 }).success).toBe(false);
  });

  it('accepts the per-language captions column', () => {
    expect(
      tripSchema.safeParse({ ...goodTrip, images_alt_i18n: { en: ['A reef'], de: ['Ein Riff'] } }).success
    ).toBe(true);
  });
});
