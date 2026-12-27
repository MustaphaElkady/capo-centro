-- ============================================================================
-- Brief item 13: link a guide and a driver to a trip.
--
-- Additive only. The trip_guides join table stays for a future many-to-many
-- case; a trip today has one guide and one driver, which is what the admin
-- form can edit. Names and portraits are published only for guides whose
-- permission_granted flag is true (enforced by the guides RLS policy and again
-- in the trip page).
-- ============================================================================

alter table public.trips
  add column if not exists guide_id uuid references public.guides (id) on delete set null,
  add column if not exists driver_id uuid references public.guides (id) on delete set null;

comment on column public.trips.guide_id is 'Brief 13: the guide who meets the guest.';
comment on column public.trips.driver_id is 'Brief 13: the driver, if one is assigned.';
