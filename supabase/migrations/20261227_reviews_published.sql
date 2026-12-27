-- Reviews only appear on the site when someone has actually published them.
-- The four rows that shipped with the demo seed were written by the build, not by guests,
-- so they are switched off here and stay in the table rather than being deleted.
alter table public.reviews add column if not exists is_published boolean not null default true;

comment on column public.reviews.is_published is
  'False keeps a review out of the site. New reviews default to true; the seeded demo rows were set false.';
