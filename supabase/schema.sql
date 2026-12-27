-- ============================================================================
-- Egypt Travel Experience (Capo Centro) — database schema
-- Run this file first in the Supabase SQL editor, then seed.sql.
-- ============================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
do $$ begin
  create type public.booking_type as enum ('trip', 'hotel', 'transfer');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.booking_status as enum ('pending', 'confirmed', 'cancelled');
exception when duplicate_object then null; end $$;

-- ---------------------------------------------------------------------------
-- Content tables
-- ---------------------------------------------------------------------------
create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_i18n jsonb not null,
  description_i18n jsonb not null,
  highlights_i18n jsonb not null default '{}'::jsonb,
  quick_facts_i18n jsonb not null default '{}'::jsonb,
  image_url text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.trips (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  destination_id uuid references public.destinations (id) on delete set null,
  category text not null check (category in ('water-sports', 'adventure', 'culture', 'history')),
  price numeric(10, 2) not null check (price >= 0),
  duration_days int not null check (duration_days > 0),
  is_bestseller boolean not null default false,
  title_i18n jsonb not null,
  overview_i18n jsonb not null,
  included_i18n jsonb not null default '{}'::jsonb,
  excluded_i18n jsonb not null default '{}'::jsonb,
  itinerary_i18n jsonb not null default '{}'::jsonb,
  departure_info_i18n jsonb not null default '{}'::jsonb,
  images text[] not null default '{}',
  -- Trust block (optional): who meets the guest, where, and the written guarantee.
  guide_name text,
  guide_photo_url text,
  guide_video_url text,
  guide_languages text,
  guide_note text,
  meeting_point_name text,
  meeting_point_photo_url text,
  meeting_map_url text,
  meeting_point_note text,
  late_arrival_note text,
  guarantee_text text,
  created_at timestamptz not null default now()
);

create table if not exists public.hotels (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  destination_id uuid references public.destinations (id) on delete set null,
  stars int not null check (stars between 1 and 5),
  price_per_night numeric(10, 2) not null check (price_per_night >= 0),
  room_types text[] not null default '{}',
  name_i18n jsonb not null,
  description_i18n jsonb not null,
  amenities_i18n jsonb not null default '{}'::jsonb,
  images text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.transfer_vehicles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  max_passengers int not null check (max_passengers > 0),
  price numeric(10, 2) not null check (price >= 0),
  airports text[] not null default '{}',
  name_i18n jsonb not null,
  description_i18n jsonb not null,
  image_url text not null
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category text not null check (category in ('destinations', 'travel-tips', 'history', 'accommodations')),
  is_featured boolean not null default false,
  title_i18n jsonb not null,
  excerpt_i18n jsonb not null,
  content_i18n jsonb not null,
  cover_image text not null,
  published_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid references public.trips (id) on delete cascade,
  author_name text not null,
  rating int not null check (rating between 1 and 5),
  comment text not null,
  locale text not null default 'en',
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Customer data
-- ---------------------------------------------------------------------------
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_type public.booking_type not null,
  item_id uuid,
  item_title text not null,
  customer_name text not null,
  email text not null,
  phone text not null,
  guests int not null default 1 check (guests between 1 and 50),
  check_in date,
  check_out date,
  airport text,
  special_requests text,
  status public.booking_status not null default 'pending',
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------
create index if not exists trips_destination_idx on public.trips (destination_id);
create index if not exists trips_category_idx on public.trips (category);
create index if not exists trips_bestseller_idx on public.trips (is_bestseller) where is_bestseller;
create index if not exists hotels_destination_idx on public.hotels (destination_id);
create index if not exists hotels_price_idx on public.hotels (price_per_night);
create index if not exists hotels_destination_price_stars_idx
  on public.hotels (destination_id, price_per_night, stars);
create index if not exists hotels_room_types_idx
  on public.hotels using gin (room_types);
create index if not exists reviews_trip_idx on public.reviews (trip_id);
create index if not exists blog_posts_category_idx on public.blog_posts (category);
create index if not exists blog_posts_published_idx on public.blog_posts (published_at desc);
create index if not exists bookings_created_idx on public.bookings (created_at desc);
create index if not exists bookings_status_idx on public.bookings (status);
create index if not exists contact_messages_created_idx on public.contact_messages (created_at desc);

-- ---------------------------------------------------------------------------
-- Row Level Security
--   public   : read content, insert their own booking / message / subscription
--   authenticated: full access (admin accounts are created by hand — see README)
-- ---------------------------------------------------------------------------
alter table public.destinations enable row level security;
alter table public.trips enable row level security;
alter table public.hotels enable row level security;
alter table public.transfer_vehicles enable row level security;
alter table public.blog_posts enable row level security;
alter table public.reviews enable row level security;
alter table public.bookings enable row level security;
alter table public.contact_messages enable row level security;
alter table public.newsletter_subscribers enable row level security;

drop policy if exists "destinations_public_read" on public.destinations;
create policy "destinations_public_read" on public.destinations for select to anon, authenticated using (true);
drop policy if exists "destinations_admin_all" on public.destinations;
create policy "destinations_admin_all" on public.destinations for all to authenticated using (true) with check (true);

drop policy if exists "trips_public_read" on public.trips;
create policy "trips_public_read" on public.trips for select to anon, authenticated using (true);
drop policy if exists "trips_admin_all" on public.trips;
create policy "trips_admin_all" on public.trips for all to authenticated using (true) with check (true);

drop policy if exists "hotels_public_read" on public.hotels;
create policy "hotels_public_read" on public.hotels for select to anon, authenticated using (true);
drop policy if exists "hotels_admin_all" on public.hotels;
create policy "hotels_admin_all" on public.hotels for all to authenticated using (true) with check (true);

drop policy if exists "transfer_vehicles_public_read" on public.transfer_vehicles;
create policy "transfer_vehicles_public_read" on public.transfer_vehicles for select to anon, authenticated using (true);
drop policy if exists "transfer_vehicles_admin_all" on public.transfer_vehicles;
create policy "transfer_vehicles_admin_all" on public.transfer_vehicles for all to authenticated using (true) with check (true);

drop policy if exists "blog_posts_public_read" on public.blog_posts;
create policy "blog_posts_public_read" on public.blog_posts for select to anon, authenticated using (true);
drop policy if exists "blog_posts_admin_all" on public.blog_posts;
create policy "blog_posts_admin_all" on public.blog_posts for all to authenticated using (true) with check (true);

drop policy if exists "reviews_public_read" on public.reviews;
create policy "reviews_public_read" on public.reviews for select to anon, authenticated using (true);
drop policy if exists "reviews_admin_all" on public.reviews;
create policy "reviews_admin_all" on public.reviews for all to authenticated using (true) with check (true);

-- Public can create a booking, but can never read one back.
drop policy if exists "bookings_public_insert" on public.bookings;
create policy "bookings_public_insert" on public.bookings
  for insert to anon, authenticated with check (true);

drop policy if exists "bookings_admin_all" on public.bookings;
create policy "bookings_admin_all" on public.bookings
  for all to authenticated using (true) with check (true);

drop policy if exists "contact_messages_public_insert" on public.contact_messages;
create policy "contact_messages_public_insert" on public.contact_messages
  for insert to anon, authenticated with check (true);

drop policy if exists "contact_messages_admin_all" on public.contact_messages;
create policy "contact_messages_admin_all" on public.contact_messages
  for all to authenticated using (true) with check (true);

drop policy if exists "newsletter_public_insert" on public.newsletter_subscribers;
create policy "newsletter_public_insert" on public.newsletter_subscribers
  for insert to anon, authenticated with check (true);

drop policy if exists "newsletter_admin_all" on public.newsletter_subscribers;
create policy "newsletter_admin_all" on public.newsletter_subscribers
  for all to authenticated using (true) with check (true);

-- ---------------------------------------------------------------------------
-- Storage: public "media" bucket for trip / hotel / blog images
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

drop policy if exists "media_public_read" on storage.objects;
create policy "media_public_read" on storage.objects
  for select to anon, authenticated using (bucket_id = 'media');

drop policy if exists "media_admin_write" on storage.objects;
create policy "media_admin_write" on storage.objects
  for all to authenticated using (bucket_id = 'media') with check (bucket_id = 'media');
