import { z } from 'zod';

export const bookingSchema = z.object({
  bookingType: z.enum(['trip', 'hotel', 'transfer']),
  itemId: z.string().uuid().nullable().optional(),
  itemTitle: z.string().min(1).max(200),
  firstName: z.string().min(2).max(80),
  lastName: z.string().min(2).max(80),
  email: z.string().email().max(160),
  phone: z.string().min(6).max(40),
  guests: z.coerce.number().int().min(1).max(50),
  checkIn: z.string().min(1),
  checkOut: z.string().optional().or(z.literal('')),
  airport: z.string().max(60).optional().or(z.literal('')),
  specialRequests: z.string().max(2000).optional().or(z.literal('')),
});

export function validateBookingDates(
  data: { checkIn: string; checkOut?: string },
  ctx: z.RefinementCtx
) {
  const today = new Date();
  const todayIso = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');

  if (data.checkIn && data.checkIn < todayIso) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['checkIn'],
      message: 'past_date',
    });
  }

  if (data.checkOut && data.checkOut <= data.checkIn) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['checkOut'],
      message: 'checkout_after_checkin',
    });
  }
}

export const validatedBookingSchema = bookingSchema.superRefine(validateBookingDates);

export type BookingInput = z.infer<typeof bookingSchema>;

export const contactSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email().max(160),
  subject: z.string().min(2).max(160),
  message: z.string().min(10).max(4000),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.string().email().max(160),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const tripSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().regex(/^[a-z0-9-]+$/).min(2).max(80),
  destination_id: z.string().uuid().nullable(),
  category: z.enum(['water-sports', 'adventure', 'culture', 'history']),
  price: z.coerce.number().min(0),
  duration_days: z.coerce.number().int().min(1).max(60),
  is_bestseller: z.coerce.boolean(),
  title_i18n: z.record(z.string()),
  overview_i18n: z.record(z.string()),
  included_i18n: z.record(z.array(z.string())),
  excluded_i18n: z.record(z.array(z.string())),
  itinerary_i18n: z.record(z.array(z.object({ day: z.coerce.number(), title: z.string(), description: z.string() }))),
  departure_info_i18n: z.record(z.string()),
  images: z.array(z.string()),
});

export const hotelSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().regex(/^[a-z0-9-]+$/).min(2).max(80),
  destination_id: z.string().uuid().nullable(),
  stars: z.coerce.number().int().min(1).max(5),
  price_per_night: z.coerce.number().min(0),
  room_types: z.array(z.enum(['single', 'double', 'suite'])),
  name_i18n: z.record(z.string()),
  description_i18n: z.record(z.string()),
  amenities_i18n: z.record(z.array(z.string())),
  images: z.array(z.string()),
});

export const vehicleSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().regex(/^[a-z0-9-]+$/).min(2).max(80),
  max_passengers: z.coerce.number().int().min(1).max(60),
  price: z.coerce.number().min(0),
  airports: z.array(z.string()),
  name_i18n: z.record(z.string()),
  description_i18n: z.record(z.string()),
  image_url: z.string().url(),
});

export const postSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().regex(/^[a-z0-9-]+$/).min(2).max(80),
  category: z.enum(['destinations', 'travel-tips', 'history', 'accommodations']),
  is_featured: z.coerce.boolean(),
  title_i18n: z.record(z.string()),
  excerpt_i18n: z.record(z.string()),
  content_i18n: z.record(z.string()),
  cover_image: z.string().url(),
  published_at: z.string(),
});
