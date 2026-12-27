import type { Locale } from '@/i18n/routing';

export type I18nText = Record<Locale, string>;
export type I18nList = Record<Locale, string[]>;
export type I18nFacts = Record<Locale, { best_time: string; getting_there: string; language: string; currency: string }>;
export type I18nItinerary = Record<Locale, { day: number; title: string; description: string }[]>;

export type TripCategory = 'water-sports' | 'adventure' | 'culture' | 'history';
export type BlogCategory = 'destinations' | 'travel-tips' | 'history' | 'accommodations';
export type RoomType = 'single' | 'double' | 'suite';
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
  created_at: string;
}

export interface Hotel {
  id: string;
  slug: string;
  destination_id: string | null;
  stars: number;
  price_per_night: number;
  room_types: RoomType[];
  name_i18n: I18nText;
  description_i18n: I18nText;
  amenities_i18n: I18nList;
  images: string[];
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
