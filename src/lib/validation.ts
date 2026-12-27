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

/**
 * Optional text columns: an empty string from the admin form is stored as NULL so
 * "not filled in" is one value in the database and not two.
 */
const blankToNull = (value: unknown) => {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed === '' ? null : trimmed;
  }
  return value;
};

const optionalText = (max: number) =>
  z.preprocess(blankToNull, z.string().max(max).nullable().optional());

const optionalInt = (min: number, max: number) =>
  z.preprocess(
    (value) => {
      if (value === '' || value === null || value === undefined) return undefined;
      const n = Number(value);
      return Number.isFinite(n) ? n : undefined;
    },
    z.number().int().min(min).max(max).optional()
  );

const optionalLink = (max = 500) =>
  z.preprocess(
    blankToNull,
    z
      .string()
      .max(max)
      .refine(
        (value) => /^https?:\/\//i.test(value) || value.startsWith('/'),
        'Must be a full link starting with https:// (or a path starting with /)'
      )
      .nullable()
      .optional()
  );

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
  itinerary_i18n: z.record(
    z.array(
      z.object({
        day: z.coerce.number(),
        title: z.string(),
        description: z.string(),
        // Brief item 8: timed stops, optional on every existing itinerary.
        start_time: z.string().max(10).optional().or(z.literal('')),
        end_time: z.string().max(10).optional().or(z.literal('')),
        duration_minutes: z.coerce.number().int().min(0).max(20160).optional(),
        kind: z.enum(['pickup', 'stop', 'transfer', 'return', 'free-time']).optional(),
      })
    )
  ),
  departure_info_i18n: z.record(z.string()),
  images: z.array(z.string()),
  images_alt: z.array(z.string()).optional(),
  images_alt_i18n: z.record(z.string(), z.array(z.string())).optional(),
  // Trust block. All optional, all nullable.
  guide_name: optionalText(120),
  guide_photo_url: optionalLink(),
  guide_video_url: optionalLink(),
  guide_languages: optionalText(160),
  guide_note: optionalText(280),
  meeting_point_name: optionalText(160),
  meeting_point_photo_url: optionalLink(),
  meeting_map_url: optionalLink(),
  meeting_point_note: optionalText(400),
  late_arrival_note: optionalText(400),
  guarantee_text: optionalText(280),
  // Brief items 8 to 16: booking rules. Optional; null means not configured.
  min_guests: optionalInt(1, 60),
  max_guests: optionalInt(1, 60),
  child_age_min: optionalInt(0, 17),
  child_age_max: optionalInt(0, 17),
  child_price_percent: optionalInt(0, 100),
  currency: optionalText(3),
  payment_methods: z.array(z.string().max(40)).optional(),
  deposit_percent: optionalInt(0, 100),
  balance_due_days: optionalInt(0, 365),
  cancellation_policy_i18n: z.record(z.string()).optional(),
  weather_policy_i18n: z.record(z.string()).optional(),
  operating_weekdays: z.array(z.coerce.number().int().min(0).max(6)).optional(),
  pickup_time: optionalText(10),
  return_time: optionalText(10),
  total_duration_minutes: optionalInt(0, 20160),
  guide_id: z.preprocess(blankToNull, z.string().uuid().nullable().optional()),
  driver_id: z.preprocess(blankToNull, z.string().uuid().nullable().optional()),
}).superRefine((value, ctx) => {
  if (
    typeof value.min_guests === 'number' &&
    typeof value.max_guests === 'number' &&
    value.max_guests < value.min_guests
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['max_guests'],
      message: 'Maximum guests must be at least the minimum.',
    });
  }
  if (
    typeof value.child_age_min === 'number' &&
    typeof value.child_age_max === 'number' &&
    value.child_age_max < value.child_age_min
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['child_age_max'],
      message: 'Child age band must end at or after it starts.',
    });
  }
});

export const hotelSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().regex(/^[a-z0-9-]+$/).min(2).max(80),
  property_type: z.enum(['hotel', 'apartment']).optional(),
  destination_id: z.string().uuid().nullable(),
  stars: z.coerce.number().int().min(1).max(5),
  price_per_night: z.coerce.number().min(0),
  room_types: z.array(z.enum(['single', 'double', 'suite'])),
  name_i18n: z.record(z.string()),
  description_i18n: z.record(z.string()),
  amenities_i18n: z.record(z.array(z.string())),
  images: z.array(z.string()),
  images_alt: z.array(z.string()).optional(),
  images_alt_i18n: z.record(z.string(), z.array(z.string())).optional(),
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

/**
 * Brief item 17: answers drafted from customer questions. A row is published
 * only when status is 'approved'; the RLS policy enforces that on read.
 */
export const faqSchema = z.object({
  id: z.string().uuid().optional(),
  category: optionalText(60),
  question_i18n: z.record(z.string()),
  answer_i18n: z.record(z.string()),
  status: z.enum(['draft', 'approved']),
  source: z.enum(['whatsapp', 'manual']),
});

/** Brief items 1, 2, 4 and 5: the company facts only the owner can supply. */
export const settingsSchema = z.object({
  legal_name_en: optionalText(160),
  legal_name_ar: optionalText(160),
  license_number: optionalText(80),
  emergency_phone: optionalText(40),
  emergency_24_7: z.coerce.boolean().optional(),
  contact_email: z.preprocess(
    blankToNull,
    z.string().email().max(160).nullable().optional()
  ),
  whatsapp: optionalText(40),
  phone: optionalText(40),
});

export type SettingsInput = z.infer<typeof settingsSchema>;

/** Brief item 13: a guide or driver, published only with the owner's permission. */
export const guideSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(2).max(120),
  photo_url: optionalLink(),
  languages: z.array(z.string().max(40)).optional(),
  permission_granted: z.coerce.boolean().optional(),
});

/** Destinations are what trips and hotels hang off. */
export const destinationSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().regex(/^[a-z0-9-]+$/).min(2).max(80),
  name_i18n: z.record(z.string()),
  description_i18n: z.record(z.string()),
  highlights_i18n: z.record(z.array(z.string())),
  image_url: z.string().max(500),
});

/** Guest reviews. Only published rows are shown on a trip page. */
export const reviewSchema = z.object({
  id: z.string().uuid().optional(),
  author_name: z.string().min(2).max(120),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().min(2).max(2000),
  locale: z.string().min(2).max(5),
});
