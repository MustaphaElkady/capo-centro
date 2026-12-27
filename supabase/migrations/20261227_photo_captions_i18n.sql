-- ============================================================================
-- Brief item 7: a caption per photo, in each language the site publishes.
--
-- images_alt stays as the single-language caption that the admin filled first;
-- images_alt_i18n holds the same list per locale. The public gallery reads the
-- visitor's language, then English, then the generated "title - photo N" text.
-- Additive only: two nullable jsonb columns, no rewrite of existing rows.
-- ============================================================================

alter table public.trips add column if not exists images_alt_i18n jsonb;
alter table public.hotels add column if not exists images_alt_i18n jsonb;

comment on column public.trips.images_alt_i18n is 'Brief 7: caption per photo per locale, same order as images.';
comment on column public.hotels.images_alt_i18n is 'Brief 7: caption per photo per locale, same order as images.';
