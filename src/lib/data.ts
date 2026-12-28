import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { demoSharmDestination, demoSharmTrips } from '@/lib/demo-sharm';
import {
  seedDestinations,
  seedHotels,
  seedPosts,
  seedReviews,
  seedTrips,
  seedVehicles,
} from '@/lib/seed-data';
import type {
  BlogPost,
  Booking,
  ContactMessage,
  Destination,
  FaqEntry,
  Guide,
  Hotel,
  NewsletterSubscriber,
  Review,
  TransferVehicle,
  Trip,
} from '@/lib/types';

export type DataResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: 'query_failed'; message: string };

/**
 * Every read goes through here. When Supabase is configured the database is the
 * only source; when it is not (fresh clone, local preview) the bundled seed is
 * served so the UI can be reviewed. Nothing is cached: content changes in the
 * admin should appear on the next request.
 */

export interface TripFilters {
  destination?: string;
  category?: string;
}

export interface HotelFilters {
  city?: string;
  price?: string;
  rating?: string;
  room?: string;
  /** Properties journey: hotels and apartments live in one catalogue. */
  type?: string;
}

async function db() {
  return createClient();
}

/* Sample Sharm product lives in code, not in the database: demo content for the
   planner that must never appear as bookable inventory. Remove these helpers and
   their call sites once real Sharm trips exist. */
const withDemoDestinations = (rows: Destination[]) =>
  rows.some((row) => row.slug === demoSharmDestination.slug) ? rows : [...rows, demoSharmDestination];
const withDemoTrips = (rows: Trip[], destinationSlug?: string) =>
  !destinationSlug || destinationSlug === demoSharmDestination.slug ? [...rows, ...demoSharmTrips] : rows;
const findDemoDestination = (slug: string) => (slug === demoSharmDestination.slug ? demoSharmDestination : null);
const findDemoTrip = (slug: string) => demoSharmTrips.find((trip) => trip.slug === slug) ?? null;

export async function getDestinationsResult(): Promise<DataResult<Destination[]>> {
  if (!isSupabaseConfigured) return { ok: true, data: withDemoDestinations(seedDestinations) };
  const supabase = await db();
  if (!supabase) return { ok: true, data: withDemoDestinations(seedDestinations) };
  const { data, error } = await supabase.from('destinations').select('*').order('created_at');
  if (error) return { ok: false, error: 'query_failed', message: error.message };
  return { ok: true, data: withDemoDestinations((data ?? []) as Destination[]) };
}

export async function getTripsResult(filters: TripFilters = {}): Promise<DataResult<Trip[]>> {
  if (!isSupabaseConfigured) return { ok: true, data: withDemoTrips(filterTrips(seedTrips, seedDestinations, filters), filters.destination) };
  const supabase = await db();
  if (!supabase) return { ok: true, data: withDemoTrips(filterTrips(seedTrips, seedDestinations, filters), filters.destination) };

  let query = supabase.from('trips').select('*').order('created_at');
  if (filters.category) query = query.eq('category', filters.category);
  if (filters.destination) {
    const destination = await getDestinationBySlug(filters.destination);
    if (!destination) return { ok: true, data: [] };
    query = query.eq('destination_id', destination.id);
  }
  const { data, error } = await query;
  if (error) return { ok: false, error: 'query_failed', message: error.message };
  return { ok: true, data: withDemoTrips((data ?? []) as Trip[], filters.destination) };
}

export async function getDestinations(): Promise<Destination[]> {
  const result = await getDestinationsResult();
  if (!result.ok) {
    console.error('[data] destinations:', result.message);
    return [];
  }
  return result.data;
}

export async function getDestination(slug: string): Promise<Destination | null> {
  if (!isSupabaseConfigured) return seedDestinations.find((item) => item.slug === slug) ?? findDemoDestination(slug);
  const supabase = await db();
  if (!supabase) return seedDestinations.find((item) => item.slug === slug) ?? findDemoDestination(slug);
  const { data, error } = await supabase.from('destinations').select('*').eq('slug', slug).maybeSingle();
  if (error) {
    console.error('[data] destination:', error.message);
    return null;
  }
  return (data as Destination | null) ?? findDemoDestination(slug);
}

export async function getDestinationResult(slug: string): Promise<DataResult<Destination | null>> {
  if (!isSupabaseConfigured) return { ok: true, data: seedDestinations.find((item) => item.slug === slug) ?? findDemoDestination(slug) };
  const supabase = await db();
  if (!supabase) return { ok: true, data: seedDestinations.find((item) => item.slug === slug) ?? findDemoDestination(slug) };
  const { data, error } = await supabase.from('destinations').select('*').eq('slug', slug).maybeSingle();
  if (error) return { ok: false, error: 'query_failed', message: error.message };
  return { ok: true, data: (data as Destination | null) ?? null };
}

export async function getDestinationById(id: string): Promise<Destination | null> {
  if (!isSupabaseConfigured) return seedDestinations.find((item) => item.id === id) ?? (id === demoSharmDestination.id ? demoSharmDestination : null);
  const supabase = await db();
  if (!supabase) return seedDestinations.find((item) => item.id === id) ?? (id === demoSharmDestination.id ? demoSharmDestination : null);
  const { data, error } = await supabase.from('destinations').select('*').eq('id', id).maybeSingle();
  if (error) {
    console.error('[data] destination by id:', error.message);
    return null;
  }
  return (data as Destination | null) ?? (id === demoSharmDestination.id ? demoSharmDestination : null);
}

async function getDestinationBySlug(slug: string): Promise<Destination | null> {
  return getDestination(slug);
}

export async function getTrips(filters: TripFilters = {}): Promise<Trip[]> {
  if (!isSupabaseConfigured) {
    return withDemoTrips(filterTrips(seedTrips, seedDestinations, filters), filters.destination);
  }
  const supabase = await db();
  if (!supabase) return withDemoTrips(filterTrips(seedTrips, seedDestinations, filters), filters.destination);

  let query = supabase.from('trips').select('*').order('created_at');
  if (filters.category) query = query.eq('category', filters.category);
  if (filters.destination) {
    const destination = await getDestination(filters.destination);
    if (!destination) return [];
    query = query.eq('destination_id', destination.id);
  }
  const { data, error } = await query;
  if (error) {
    console.error('[data] trips:', error.message);
    return [];
  }
  return withDemoTrips((data ?? []) as Trip[], filters.destination);
}

function filterTrips(all: Trip[], destinations: Destination[], filters: TripFilters): Trip[] {
  let rows = all;
  if (filters.category) rows = rows.filter((trip) => trip.category === filters.category);
  if (filters.destination) {
    const destination = destinations.find((item) => item.slug === filters.destination);
    rows = destination ? rows.filter((trip) => trip.destination_id === destination.id) : [];
  }
  return rows;
}

export async function getBestsellerTrips(limit = 3): Promise<Trip[]> {
  const all = await getTrips();
  return all.filter((trip) => trip.is_bestseller).slice(0, limit);
}

export async function getTrip(slug: string): Promise<Trip | null> {
  if (!isSupabaseConfigured) return seedTrips.find((trip) => trip.slug === slug) ?? findDemoTrip(slug);
  const supabase = await db();
  if (!supabase) return seedTrips.find((trip) => trip.slug === slug) ?? findDemoTrip(slug);
  const { data, error } = await supabase.from('trips').select('*').eq('slug', slug).maybeSingle();
  if (error) {
    console.error('[data] trip:', error.message);
    return null;
  }
  return (data as Trip | null) ?? findDemoTrip(slug);
}

export async function getRelatedTrips(destinationId: string | null, excludeSlug: string, limit = 3): Promise<Trip[]> {
  const all = await getTrips();
  const sameDestination = all.filter(
    (trip) => trip.destination_id === destinationId && trip.slug !== excludeSlug
  );
  const others = all.filter(
    (trip) => trip.destination_id !== destinationId && trip.slug !== excludeSlug
  );
  return [...sameDestination, ...others].slice(0, limit);
}

export async function getTripCounts(): Promise<Record<string, number>> {
  const [destinations, trips] = await Promise.all([getDestinations(), getTrips()]);
  const countsByDestination = new Map<string, number>();
  for (const trip of trips) {
    countsByDestination.set(trip.destination_id ?? '', (countsByDestination.get(trip.destination_id ?? '') ?? 0) + 1);
  }
  return destinations.reduce<Record<string, number>>((acc, destination) => {
    acc[destination.slug] = countsByDestination.get(destination.id) ?? 0;
    return acc;
  }, {});
}

export async function getHotels(filters: HotelFilters = {}): Promise<Hotel[]> {
  const all = isSupabaseConfigured ? await fetchHotels() : seedHotels;
  return filterHotels(all, seedDestinations, filters);
}

export async function getHotelsResult(filters: HotelFilters = {}): Promise<DataResult<Hotel[]>> {
  if (!isSupabaseConfigured) return { ok: true, data: filterHotels(seedHotels, seedDestinations, filters) };
  const supabase = await db();
  if (!supabase) return { ok: true, data: filterHotels(seedHotels, seedDestinations, filters) };

  let query = supabase.from('hotels').select('*').order('price_per_night');
  if (filters.city) {
    const destination = await getDestination(filters.city);
    if (!destination) return { ok: true, data: [] };
    query = query.eq('destination_id', destination.id);
  }
  if (filters.price) {
    if (filters.price === '300+') query = query.gte('price_per_night', 300);
    else if (filters.price === '0-50') query = query.lt('price_per_night', 50);
    else {
      const [min, max] = filters.price.split('-').map(Number);
      if (Number.isFinite(min)) query = query.gte('price_per_night', min);
      if (Number.isFinite(max)) query = query.lt('price_per_night', max);
    }
  }
  if (filters.rating) {
    const minStars = Number(filters.rating.replace('+', ''));
    if (!Number.isNaN(minStars)) query = query.gte('stars', minStars);
  }
  if (filters.room) query = query.contains('room_types', [filters.room]);
  if (filters.type === 'hotel' || filters.type === 'apartment') query = query.eq('property_type', filters.type);
  const { data, error } = await query;
  if (error) return { ok: false, error: 'query_failed', message: error.message };
  const hotels = (data ?? []) as Hotel[];
  return { ok: true, data: hotels };
}

async function fetchHotels(): Promise<Hotel[]> {
  const supabase = await db();
  if (!supabase) return seedHotels;
  const { data, error } = await supabase.from('hotels').select('*').order('price_per_night');
  if (error) {
    console.error('[data] hotels:', error.message);
    return [];
  }
  return (data ?? []) as Hotel[];
}

function filterHotels(all: Hotel[], destinations: Destination[], filters: HotelFilters): Hotel[] {
  let rows = [...all];
  if (filters.city) {
    const destination = destinations.find((item) => item.slug === filters.city);
    rows = destination ? rows.filter((hotel) => hotel.destination_id === destination.id) : [];
  }
  if (filters.price) {
    const [min, max] = filters.price.split('-').map(Number);
    rows = rows.filter((hotel) => {
      if (filters.price === '300+') return hotel.price_per_night >= 300;
      if (filters.price === '0-50') return hotel.price_per_night < 50;
      if (filters.price === '50-150') return hotel.price_per_night >= min && hotel.price_per_night < max;
      if (filters.price === '150-300') return hotel.price_per_night >= min && hotel.price_per_night < max;
      return true;
    });
  }
  if (filters.rating) {
    const minStars = Number(filters.rating.replace('+', ''));
    if (!Number.isNaN(minStars)) rows = rows.filter((hotel) => hotel.stars >= minStars);
  }
  if (filters.room) {
    rows = rows.filter((hotel) => hotel.room_types.includes(filters.room as Hotel['room_types'][number]));
  }
  if (filters.type === 'hotel' || filters.type === 'apartment') {
    rows = rows.filter((hotel) => (hotel.property_type ?? 'hotel') === filters.type);
  }
  return rows;
}

export async function getHotel(slug: string): Promise<Hotel | null> {
  if (!isSupabaseConfigured) return seedHotels.find((hotel) => hotel.slug === slug) ?? null;
  const supabase = await db();
  if (!supabase) return seedHotels.find((hotel) => hotel.slug === slug) ?? null;
  const { data, error } = await supabase.from('hotels').select('*').eq('slug', slug).maybeSingle();
  if (error) {
    console.error('[data] hotel:', error.message);
    return null;
  }
  return (data as Hotel | null) ?? null;
}

export async function getRelatedHotels(destinationId: string | null, excludeSlug: string, limit = 3): Promise<Hotel[]> {
  const all = isSupabaseConfigured ? await fetchHotels() : seedHotels;
  return all
    .filter((hotel) => hotel.slug !== excludeSlug)
    .sort((a, b) => Number(b.destination_id === destinationId) - Number(a.destination_id === destinationId))
    .slice(0, limit);
}

export async function getVehicles(): Promise<TransferVehicle[]> {
  if (!isSupabaseConfigured) return seedVehicles;
  const supabase = await db();
  if (!supabase) return seedVehicles;
  const { data, error } = await supabase.from('transfer_vehicles').select('*').order('price');
  if (error) {
    console.error('[data] vehicles:', error.message);
    return [];
  }
  return (data ?? []) as TransferVehicle[];
}

export async function getPosts(category?: string): Promise<BlogPost[]> {
  const all = isSupabaseConfigured ? await fetchPosts() : seedPosts;
  const rows = category && category !== 'all' ? all.filter((post) => post.category === category) : all;
  return [...rows].sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at));
}

export async function getPostsResult(category?: string): Promise<DataResult<BlogPost[]>> {
  if (!isSupabaseConfigured) {
    const all = category && category !== 'all'
      ? seedPosts.filter((post) => post.category === category)
      : seedPosts;
    return { ok: true, data: [...all].sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at)) };
  }
  const supabase = await db();
  if (!supabase) return { ok: true, data: seedPosts };
  let query = supabase.from('blog_posts').select('*').order('published_at', { ascending: false });
  if (category && category !== 'all') query = query.eq('category', category);
  const { data, error } = await query;
  if (error) return { ok: false, error: 'query_failed', message: error.message };
  return { ok: true, data: (data ?? []) as BlogPost[] };
}

async function fetchPosts(): Promise<BlogPost[]> {
  const supabase = await db();
  if (!supabase) return seedPosts;
  const { data, error } = await supabase.from('blog_posts').select('*').order('published_at', { ascending: false });
  if (error) {
    console.error('[data] posts:', error.message);
    return [];
  }
  return (data ?? []) as BlogPost[];
}

export async function getFeaturedPost(): Promise<BlogPost | null> {
  const posts = await getPosts();
  return posts.find((post) => post.is_featured) ?? posts[0] ?? null;
}

export async function getPost(slug: string): Promise<BlogPost | null> {
  if (!isSupabaseConfigured) return seedPosts.find((post) => post.slug === slug) ?? null;
  const supabase = await db();
  if (!supabase) return seedPosts.find((post) => post.slug === slug) ?? null;
  const { data, error } = await supabase.from('blog_posts').select('*').eq('slug', slug).maybeSingle();
  if (error) {
    console.error('[data] post:', error.message);
    return null;
  }
  return (data as BlogPost | null) ?? null;
}

export async function getReviews(tripId?: string): Promise<Review[]> {
  const all = isSupabaseConfigured ? await fetchReviews() : seedReviews.filter((review) => review.is_published !== false);
  const rows = tripId ? all.filter((review) => review.trip_id === tripId) : all;
  return [...rows].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
}

async function fetchReviews(): Promise<Review[]> {
  const supabase = await db();
  if (!supabase) return seedReviews;
  const { data, error } = await supabase.from('reviews').select('*').order('created_at', { ascending: false });
  if (error) {
    console.error('[data] reviews:', error.message);
    return [];
  }
  return (data ?? []) as Review[];
}

export function averageRating(reviews: Review[]): number {
  if (reviews.length === 0) return 0;
  return reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
}

// ---------------------------------------------------------------------------
// Admin reads (require an authenticated session — RLS enforces it)
// ---------------------------------------------------------------------------
/**
 * Brief M2: the admin lists cap what one page can pull. Two hundred rows is far
 * above what this operator will ever hold in a day, and it stops a table that
 * grows quietly from turning one page load into a full-table scan. Real
 * pagination is still the follow-up; this is the guard that keeps today's page
 * bounded.
 */
export const ADMIN_LIST_LIMIT = 200;

export async function getBookings(type?: string): Promise<Booking[]> {
  const supabase = await db();
  if (!supabase) return [];
  let query = supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(ADMIN_LIST_LIMIT);
  if (type && type !== 'all') query = query.eq('booking_type', type);
  const { data, error } = await query;
  if (error) {
    console.error('[data] bookings:', error.message);
    return [];
  }
  return (data ?? []) as Booking[];
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  const supabase = await db();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(ADMIN_LIST_LIMIT);
  if (error) {
    console.error('[data] messages:', error.message);
    return [];
  }
  return (data ?? []) as ContactMessage[];
}

export async function getSubscribers(): Promise<NewsletterSubscriber[]> {
  const supabase = await db();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('newsletter_subscribers')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(ADMIN_LIST_LIMIT);
  if (error) {
    console.error('[data] subscribers:', error.message);
    return [];
  }
  return (data ?? []) as NewsletterSubscriber[];
}

export async function getAdminTrips(): Promise<Trip[]> {
  return isSupabaseConfigured ? getTrips() : seedTrips;
}

export async function getAdminHotels(): Promise<Hotel[]> {
  return isSupabaseConfigured ? fetchHotels() : seedHotels;
}

export async function getAdminVehicles(): Promise<TransferVehicle[]> {
  return getVehicles();
}

export async function getAdminPosts(): Promise<BlogPost[]> {
  return getPosts();
}

/**
 * Brief item 16: dates a trip cannot run. Returns an empty list when the
 * database is not configured or the trip has no exceptions, so callers never
 * have to special-case the demo mode.
 */
export async function getTripBlockedDates(tripId: string): Promise<string[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('trip_blocked_dates')
    .select('date')
    .eq('trip_id', tripId);
  if (error || !data) return [];
  return data.map((row: { date: string }) => row.date).sort();
}

/**
 * Brief item 13: guides are published only when the owner has confirmed
 * permission. The RLS policy already hides the others; this filter keeps the
 * same rule when the app runs on seed data.
 */
export async function getPublishedGuides(): Promise<Guide[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('guides')
    .select('*')
    .eq('permission_granted', true)
    .order('name');
  if (error || !data) return [];
  return data as Guide[];
}

/** Every guide, for the admin selects. Requires an admin session. */
export async function getAdminGuides(): Promise<Guide[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  if (!supabase) return [];
  const { data, error } = await supabase.from('guides').select('*').order('name');
  if (error || !data) return [];
  return data as Guide[];
}

/**
 * Brief item 17: only approved answers are public. The RLS policy already hides
 * drafts; this filter keeps the same rule for the seed path and makes the intent
 * explicit at the call site.
 */
export async function getApprovedFaqs(): Promise<FaqEntry[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('faq_entries')
    .select('*')
    .eq('status', 'approved')
    .order('category', { ascending: true });
  if (error || !data) return [];
  return data as FaqEntry[];
}

/** Every FAQ entry, drafts included. Requires an admin session. */
export async function getAdminFaqs(): Promise<FaqEntry[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  if (!supabase) return [];
  const { data, error } = await supabase.from('faq_entries').select('*').order('created_at', { ascending: false });
  if (error || !data) return [];
  return data as FaqEntry[];
}

/** Every destination, for the admin list. */
export async function getAdminDestinations(): Promise<Destination[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  if (!supabase) return [];
  const { data, error } = await supabase.from('destinations').select('*').order('slug');
  if (error || !data) return [];
  return data as Destination[];
}

/** Every review, for the admin list. */
export async function getAdminReviews(): Promise<Review[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  if (!supabase) return [];
  const { data, error } = await supabase.from('reviews').select('*').order('created_at', { ascending: false });
  if (error || !data) return [];
  return data as Review[];
}
