-- ============================================================================
-- Capo Centro | booking rules, company settings and content sources
--
-- Brief items 1, 2, 5, 7, 10, 13, 14, 15, 16 and 17.
--
-- Non-destructive and additive: new nullable columns and new tables only.
-- Nothing is dropped, no existing row is rewritten, no existing policy is
-- removed. Every statement is safe to run twice.
-- ============================================================================

-- ---------------------------------------------------------------- trips ----
-- Items 10, 14, 15, 16: capacity, child pricing, payment terms, cancellation
-- and weather policy, operating weekdays, and door-to-door timing (item 8).
alter table public.trips
  add column if not exists min_guests integer,
  add column if not exists max_guests integer,
  add column if not exists child_age_min integer,
  add column if not exists child_age_max integer,
  add column if not exists child_price_percent numeric(5, 2),
  add column if not exists currency text,
  add column if not exists payment_methods text[],
  add column if not exists deposit_percent numeric(5, 2),
  add column if not exists balance_due_days integer,
  add column if not exists cancellation_policy_i18n jsonb,
  add column if not exists weather_policy_i18n jsonb,
  add column if not exists operating_weekdays integer[],
  add column if not exists pickup_time text,
  add column if not exists return_time text,
  add column if not exists total_duration_minutes integer;

comment on column public.trips.min_guests is 'Brief 10: minimum paying guests. NULL = not configured.';
comment on column public.trips.max_guests is 'Brief 10: maximum guests. NULL = not configured.';
comment on column public.trips.child_price_percent is 'Brief 10: child price as a percentage of the adult price.';
comment on column public.trips.operating_weekdays is 'Brief 16: 0=Sunday..6=Saturday. NULL = every weekday.';
comment on column public.trips.cancellation_policy_i18n is 'Brief 15: localized cancellation and refund terms.';
comment on column public.trips.weather_policy_i18n is 'Brief 15: localized bad-weather options.';

-- ------------------------------------------------------------- bookings ----
-- Item 14: the quote the server calculated, stored with the booking so the
-- amount quoted and the amount recorded can never drift apart.
alter table public.bookings
  add column if not exists quote_total numeric(10, 2),
  add column if not exists deposit_amount numeric(10, 2),
  add column if not exists currency text,
  add column if not exists children integer,
  add column if not exists quote_breakdown jsonb;

-- -------------------------------------------------------- site_settings ----
-- Items 1, 2, 5: official Arabic and English company names, Ministry of
-- Tourism license number, emergency line. One row only.
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  legal_name_en text,
  legal_name_ar text,
  license_number text,
  emergency_phone text,
  emergency_24_7 boolean not null default false,
  contact_email text,
  whatsapp text,
  updated_at timestamptz not null default now()
);

comment on table public.site_settings is
  'Brief 1, 2, 5. Single row. Empty fields are hidden on the site; nothing is invented.';

-- ---------------------------------------------------------------- guides ----
-- Item 13: guides and drivers, shown only when the owner confirms permission.
create table if not exists public.guides (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  photo_url text,
  languages text[] not null default '{}',
  permission_granted boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.trip_guides (
  trip_id uuid not null references public.trips (id) on delete cascade,
  guide_id uuid not null references public.guides (id) on delete cascade,
  role text not null default 'guide' check (role in ('guide', 'driver')),
  primary key (trip_id, guide_id)
);

-- ------------------------------------------------------- blocked dates ----
-- Item 16: date exceptions on top of the weekly pattern.
create table if not exists public.trip_blocked_dates (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid not null references public.trips (id) on delete cascade,
  date date not null,
  reason text,
  created_at timestamptz not null default now(),
  unique (trip_id, date)
);

-- ------------------------------------------------------------------ faq ----
-- Item 17: answers drafted from redacted questions, published only when the
-- owner approves them. Drafts never leave the admin area.
create table if not exists public.faq_entries (
  id uuid primary key default gen_random_uuid(),
  category text,
  question_i18n jsonb not null default '{}'::jsonb,
  answer_i18n jsonb not null default '{}'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'approved')),
  source text not null default 'manual' check (source in ('whatsapp', 'manual')),
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------ row level security -
-- Mirrors the pattern already used by trips/bookings: public read where the
-- content is publishable, admin writes for authenticated admins.
alter table public.site_settings     enable row level security;
alter table public.guides            enable row level security;
alter table public.trip_guides       enable row level security;
alter table public.trip_blocked_dates enable row level security;
alter table public.faq_entries       enable row level security;

drop policy if exists site_settings_public_read on public.site_settings;
create policy site_settings_public_read on public.site_settings
  for select to anon, authenticated using (true);
drop policy if exists site_settings_admin_all on public.site_settings;
create policy site_settings_admin_all on public.site_settings
  for all to authenticated using (is_admin(auth.uid())) with check (is_admin(auth.uid()));

drop policy if exists guides_public_read on public.guides;
create policy guides_public_read on public.guides
  for select to anon, authenticated using (permission_granted = true);
drop policy if exists guides_admin_all on public.guides;
create policy guides_admin_all on public.guides
  for all to authenticated using (is_admin(auth.uid())) with check (is_admin(auth.uid()));

drop policy if exists trip_guides_public_read on public.trip_guides;
create policy trip_guides_public_read on public.trip_guides
  for select to anon, authenticated using (true);
drop policy if exists trip_guides_admin_all on public.trip_guides;
create policy trip_guides_admin_all on public.trip_guides
  for all to authenticated using (is_admin(auth.uid())) with check (is_admin(auth.uid()));

drop policy if exists trip_blocked_dates_public_read on public.trip_blocked_dates;
create policy trip_blocked_dates_public_read on public.trip_blocked_dates
  for select to anon, authenticated using (true);
drop policy if exists trip_blocked_dates_admin_all on public.trip_blocked_dates;
create policy trip_blocked_dates_admin_all on public.trip_blocked_dates
  for all to authenticated using (is_admin(auth.uid())) with check (is_admin(auth.uid()));

drop policy if exists faq_public_read on public.faq_entries;
create policy faq_public_read on public.faq_entries
  for select to anon, authenticated using (status = 'approved');
drop policy if exists faq_admin_all on public.faq_entries;
create policy faq_admin_all on public.faq_entries
  for all to authenticated using (is_admin(auth.uid())) with check (is_admin(auth.uid()));
