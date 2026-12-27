-- ============================================================================
-- Atomic capacity reservation and rate limiting for the public forms.
--
-- Why: the booking action used to check the remaining seats and then insert, as
-- two separate statements. Two requests arriving together could both see the last
-- seat free and both take it. reserve_booking() does the check and the insert in
-- one transaction, serialised on the trip row, so the second request sees the
-- first one's row and is refused.
--
-- Additive only: two new functions, one small table, no change to existing rows.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- 1. Bookings that count against capacity.
--    A cancelled booking frees its seats again.
-- ---------------------------------------------------------------------------
create or replace function public.trip_seats_taken(p_trip_id uuid, p_date date)
returns integer
language sql
stable
as $$
  select coalesce(sum(b.guests), 0)::integer
    from public.bookings b
   where b.booking_type = 'trip'
     and b.item_id = p_trip_id
     and b.check_in = p_date
     and b.status <> 'cancelled';
$$;

comment on function public.trip_seats_taken(uuid, date) is
  'Seats already booked on a trip for one date, ignoring cancelled bookings.';

-- ---------------------------------------------------------------------------
-- 2. Reserve a seat block and write the booking, atomically.
--    Returns the new booking id, or null when the trip is full.
-- ---------------------------------------------------------------------------
create or replace function public.reserve_booking(
  p_item_id uuid,
  p_item_title text,
  p_customer_name text,
  p_email text,
  p_phone text,
  p_guests integer,
  p_children integer,
  p_check_in date,
  p_special_requests text,
  p_quote_total numeric,
  p_deposit_amount numeric,
  p_currency text,
  p_quote_breakdown jsonb
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_max integer;
  v_taken integer;
  v_id uuid;
begin
  -- Serialise concurrent reservations for the same trip.
  select max_guests into v_max from public.trips where id = p_item_id for update;
  if not found then
    return null;
  end if;

  if v_max is not null then
    select public.trip_seats_taken(p_item_id, p_check_in) into v_taken;
    if v_taken + greatest(p_guests, 0) > v_max then
      return null;
    end if;
  end if;

  insert into public.bookings (
    booking_type, item_id, item_title, customer_name, email, phone, guests, children,
    check_in, special_requests, status, quote_total, deposit_amount, currency, quote_breakdown
  ) values (
    'trip', p_item_id, p_item_title, p_customer_name, p_email, p_phone, p_guests, p_children,
    p_check_in, p_special_requests, 'pending', p_quote_total, p_deposit_amount, p_currency, p_quote_breakdown
  )
  returning id into v_id;

  return v_id;
end;
$$;

comment on function public.reserve_booking is
  'Brief H1: capacity check and booking insert in one transaction, serialised on the trip row.';

revoke all on function public.reserve_booking from public;
grant execute on function public.reserve_booking to anon, authenticated, service_role;

-- ---------------------------------------------------------------------------
-- 3. Rate limiting for the public forms.
--    One row per accepted request; the function refuses once the window is full.
-- ---------------------------------------------------------------------------
create table if not exists public.rate_limit_hits (
  id bigserial primary key,
  bucket text not null,
  created_at timestamptz not null default now()
);

create index if not exists rate_limit_hits_bucket_time_idx
  on public.rate_limit_hits (bucket, created_at desc);

alter table public.rate_limit_hits enable row level security;

comment on table public.rate_limit_hits is
  'Brief H2: one row per accepted public form submission, used to limit abuse. No direct access: only through take_rate_limit().';

create or replace function public.take_rate_limit(
  p_bucket text,
  p_limit integer,
  p_window_seconds integer
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer;
begin
  select count(*) into v_count
    from public.rate_limit_hits
   where bucket = p_bucket
     and created_at > now() - make_interval(secs => p_window_seconds);

  if v_count >= p_limit then
    return false;
  end if;

  insert into public.rate_limit_hits (bucket) values (p_bucket);

  -- Cheap housekeeping: drop this bucket's expired rows now and then.
  if random() < 0.02 then
    delete from public.rate_limit_hits
     where bucket = p_bucket
       and created_at < now() - interval '1 day';
  end if;

  return true;
end;
$$;

comment on function public.take_rate_limit is
  'Brief H2: returns false once p_limit requests were accepted for p_bucket inside p_window_seconds.';

revoke all on function public.take_rate_limit from public;
grant execute on function public.take_rate_limit to anon, authenticated, service_role;
