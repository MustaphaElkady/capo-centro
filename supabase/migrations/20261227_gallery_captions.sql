-- ============================================================================
-- Brief item 7: alt text for gallery photographs.
--
-- Additive. A parallel array to images: the caption at position N describes the
-- photograph at position N. A missing or empty caption falls back to the listing
-- title and the photo's position, so no image is ever published with an empty
-- alt attribute.
-- ============================================================================

alter table public.trips add column if not exists images_alt text[];
alter table public.hotels add column if not exists images_alt text[];

comment on column public.trips.images_alt is 'Brief 7: caption per photo, same order as images.';
comment on column public.hotels.images_alt is 'Brief 7: caption per photo, same order as images.';
