-- ============================================================================
-- Brief item 7: apartments alongside hotels, without touching hotels.
--
-- Additive. Every existing row defaults to 'hotel', so nothing changes for the
-- current catalogue.
-- ============================================================================

alter table public.hotels
  add column if not exists property_type text not null default 'hotel';

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'hotels_property_type_check'
  ) then
    alter table public.hotels
      add constraint hotels_property_type_check check (property_type in ('hotel', 'apartment'));
  end if;
end $$;

comment on column public.hotels.property_type is 'Brief 7: hotel or apartment. Defaults to hotel for existing rows.';
