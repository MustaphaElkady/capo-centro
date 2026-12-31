import type { Locale } from '@/i18n/routing';

/**
 * Content is translated per locale, but English is the only one every record is
 * guaranteed to have: a trip added before Russian existed has no Russian text.
 * The `pick` helper in lib/utils falls back to English, so the missing locale is
 * a blank in the data, never a blank on the page.
 */
export type I18nText = { en: string } & Partial<Record<Locale, string>>;
export type I18nList = { en: string[] } & Partial<Record<Locale, string[]>>;
export type I18nFacts = { en: { best_time: string; getting_there: string; language: string; currency: string } } & Partial<
  Record<Locale, { best_time: string; getting_there: string; language: string; currency: string }>
>;
export interface ItineraryStop {
  day: number;
  title: string;
  description: string;
  /** Brief item 8: timed stops. All optional so existing itineraries still work. */
  start_time?: string;
  end_time?: string;
  duration_minutes?: number;
  kind?: 'pickup' | 'stop' | 'transfer' | 'return' | 'free-time';
}
export type I18nItinerary = { en: ItineraryStop[] } & Partial<Record<Locale, ItineraryStop[]>>;

export type TripCategory = 'water-sports' | 'adventure' | 'culture' | 'history';
export type BlogCategory = 'destinations' | 'travel-tips' | 'history' | 'accommodations';
export type RoomType = 'single' | 'double' | 'suite';
/** Brief item 7: apartments are accommodation too, not a separate catalogue. */
export type PropertyType = 'hotel' | 'apartment';
export type BookingType = 'trip' | 'hotel' | 'transfer';
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';

export interface Destination {
  id: string;
  slug: string;
  name_i18n: I18nText;
  description_i18n: I18nText;
  highlights_i18n: I18nList;
  quick_facts_i18n: I18nFacts;
  image_url: string;
  image_alt_i18n?: I18nText | null;
  created_at: string;
}

export interface Trip {
  id: string;
  slug: string;
  destination_id: string | null;
  category: TripCategory;
  price: number;
  duration_days: number;
  is_bestseller: boolean;
  title_i18n: I18nText;
  overview_i18n: I18nText;
  included_i18n: I18nList;
  excluded_i18n: I18nList;
  itinerary_i18n: I18nItinerary;
  departure_info_i18n: I18nText;
  images: string[];
  /** Brief 7: caption per photo, same order as images. Empty entries fall back to a generated alt. */
  images_alt?: (string | null)[] | null;
  /** Brief 7: the same captions per locale. Falls back to images_alt, then to a generated alt. */
  images_alt_i18n?: I18nList | null;
  /**
   * Trust block. Every field is optional and nullable: the section renders only
   * what is filled in, and a trip with none of them set looks exactly as it did
   * before the block existed.
   */
  guide_name?: string | null;
  guide_photo_url?: string | null;
  guide_video_url?: string | null;
  guide_languages?: string | null;
  guide_note?: string | null;
  meeting_point_name?: string | null;
  meeting_point_photo_url?: string | null;
  meeting_map_url?: string | null;
  meeting_point_note?: string | null;
  late_arrival_note?: string | null;
  guarantee_text?: string | null;
  /**
   * The same six prose fields per locale. They are plain columns in the table
   * today, which is why a Russian or Czech visitor reads English there; the page
   * prints the locale text when it exists and falls back to the plain column.
   */
  guide_languages_i18n?: I18nText | null;
  guide_note_i18n?: I18nText | null;
  meeting_point_name_i18n?: I18nText | null;
  meeting_point_note_i18n?: I18nText | null;
  late_arrival_note_i18n?: I18nText | null;
  guarantee_text_i18n?: I18nText | null;

  /*
   * Brief items 8 to 16: booking rules, capacity and payment terms.
   * Every field is optional and nullable. `null` means "not configured yet",
   * and the public page must not invent a value: it shows the inquiry call to
   * action instead. The admin sets these per trip.
   */
  min_guests?: number | null;
  max_guests?: number | null;
  child_age_min?: number | null;
  child_age_max?: number | null;
  /** Child price as a percentage of the adult price. */
  child_price_percent?: number | null;
  currency?: string | null;
  payment_methods?: string[] | null;
  /** Percentage of the total due at booking. */
  deposit_percent?: number | null;
  /** Days before departure the balance is due. */
  balance_due_days?: number | null;
  cancellation_policy_i18n?: I18nText | null;
  weather_policy_i18n?: I18nText | null;
  /** 0 = Sunday ... 6 = Saturday. */
  operating_weekdays?: number[] | null;
  pickup_time?: string | null;
  return_time?: string | null;
  total_duration_minutes?: number | null;
  /** Brief item 13: the guide and driver linked to this trip. */
  guide_id?: string | null;
  driver_id?: string | null;

  created_at: string;
}

export interface Hotel {
  id: string;
  slug: string;
  /** Brief item 7. Absent on rows created before the column existed. */
  property_type?: PropertyType | null;
  destination_id: string | null;
  stars: number;
  price_per_night: number;
  room_types: RoomType[];
  name_i18n: I18nText;
  description_i18n: I18nText;
  amenities_i18n: I18nList;
  images: string[];
  /** Brief 7: caption per photo, same order as images. */
  images_alt?: (string | null)[] | null;
  /** Brief 7: the same captions per locale. Falls back to images_alt, then to a generated alt. */
  images_alt_i18n?: I18nList | null;
  created_at: string;
}

export interface TransferVehicle {
  id: string;
  slug: string;
  max_passengers: number;
  price: number;
  airports: string[];
  name_i18n: I18nText;
  description_i18n: I18nText;
  image_url: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  category: BlogCategory;
  is_featured: boolean;
  title_i18n: I18nText;
  excerpt_i18n: I18nText;
  content_i18n: I18nText;
  cover_image: string;
  published_at: string;
}

export interface Review {
  id: string;
  trip_id: string | null;
  author_name: string;
  rating: number;
  comment: string;
  locale: string;
  is_published?: boolean;
  created_at: string;
}

export interface Booking {
  id: string;
  booking_type: BookingType;
  item_id: string | null;
  item_title: string;
  customer_name: string;
  email: string;
  phone: string;
  guests: number;
  check_in: string | null;
  check_out: string | null;
  airport: string | null;
  special_requests: string | null;
  status: BookingStatus;
  /** Server-calculated quote, so the amount quoted is the amount stored. */
  quote_total?: number | null;
  deposit_amount?: number | null;
  currency?: string | null;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  created_at: string;
}

/**
 * Brief item 1, 2, 5: company identity and the details that must not be
 * invented. A single settings row; anything null is not shown on the site.
 */
export interface SiteSettings {
  address?: string | null;
  id: number;
  legal_name_en: string | null;
  legal_name_ar: string | null;
  license_number: string | null;
  emergency_phone: string | null;
  emergency_24_7: boolean;
  contact_email: string | null;
  whatsapp: string | null;
  phone: string | null;
  updated_at: string;
}

/** Brief item 13: guides and drivers, linked to trips. */
export interface Guide {
  id: string;
  name: string;
  photo_url: string | null;
  photo_alt_i18n?: I18nText | null;
  languages: string[];
  /** Names and portraits are shown only when the owner confirms permission. */
  permission_granted: boolean;
  created_at: string;
}

export type TripGuideRole = 'guide' | 'driver';

export interface TripGuide {
  trip_id: string;
  guide_id: string;
  role: TripGuideRole;
}

/** Brief item 16: dates a trip cannot run, on top of the weekly pattern. */
export interface TripBlockedDate {
  id: string;
  trip_id: string;
  date: string;
  reason: string | null;
}

export type FaqStatus = 'draft' | 'approved';
export type FaqSource = 'whatsapp' | 'manual';

/**
 * Brief item 17: FAQs drafted from redacted WhatsApp questions. Only rows with
 * status 'approved' are ever published; drafts stay in the admin.
 */
export interface FaqEntry {
  id: string;
  category: string | null;
  question_i18n: I18nText;
  answer_i18n: I18nText;
  status: FaqStatus;
  source: FaqSource;
  created_at: string;
}
