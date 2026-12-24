import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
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
  Hotel,
  NewsletterSubscriber,
  Review,
  TransferVehicle,
  Trip,
} from '@/lib/types';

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
}

async function db() {
  return createClient();
}

export async function getDestinations(): Promise<Destination[]> {
  if (!isSupabaseConfigured) return seedDestinations;
  const supabase = await db();
  if (!supabase) return seedDestinations;
  const { data, error } = await supabase.from('destinations').select('*').order('created_at');
  if (error) {
    console.error('[data] destinations:', error.message);
    return [];
  }
  return (data ?? []) as Destination[];
}

export async function getDestination(slug: string): Promise<Destination | null> {
  const all = await getDestinations();
  return all.find((item) => item.slug === slug) ?? null;
}

export async function getTrips(filters: TripFilters = {}): Promise<Trip[]> {
  if (!isSupabaseConfigured) {
    return filterTrips(seedTrips, seedDestinations, filters);
  }
  const supabase = await db();
  if (!supabase) return filterTrips(seedTrips, seedDestinations, filters);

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
  return (data ?? []) as Trip[];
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
  if (!isSupabaseConfigured) return seedTrips.find((trip) => trip.slug === slug) ?? null;
  const supabase = await db();
  if (!supabase) return seedTrips.find((trip) => trip.slug === slug) ?? null;
  const { data, error } = await supabase.from('trips').select('*').eq('slug', slug).maybeSingle();
  if (error) {
    console.error('[data] trip:', error.message);
    return null;
  }
  return (data as Trip | null) ?? null;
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
  return destinations.reduce<Record<string, number>>((acc, destination) => {
    acc[destination.slug] = trips.filter((trip) => trip.destination_id === destination.id).length;
    return acc;
  }, {});
}

export async function getHotels(filters: HotelFilters = {}): Promise<Hotel[]> {
  const all = isSupabaseConfigured ? await fetchHotels() : seedHotels;
  return filterHotels(all, seedDestinations, filters);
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
  return rows;
}

export async function getHotel(slug: string): Promise<Hotel | null> {
  const all = isSupabaseConfigured ? await fetchHotels() : seedHotels;
  return all.find((hotel) => hotel.slug === slug) ?? null;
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
  const posts = await getPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

export async function getReviews(tripId?: string): Promise<Review[]> {
  const all = isSupabaseConfigured ? await fetchReviews() : seedReviews;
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
export async function getBookings(type?: string): Promise<Booking[]> {
  const supabase = await db();
  if (!supabase) return [];
  let query = supabase.from('bookings').select('*').order('created_at', { ascending: false });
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
  const { data, error } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false });
  if (error) {
    console.error('[data] messages:', error.message);
    return [];
  }
  return (data ?? []) as ContactMessage[];
}

export async function getSubscribers(): Promise<NewsletterSubscriber[]> {
  const supabase = await db();
  if (!supabase) return [];
  const { data, error } = await supabase.from('newsletter_subscribers').select('*').order('created_at', { ascending: false });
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
