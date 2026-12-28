-- Adds the call line to the single settings row.
-- The WhatsApp line already had its own column; the call number was code-only until now,
-- so the owner could not change it without a deploy. Additive only: no existing column moves.
alter table public.site_settings add column if not exists phone text;

comment on column public.site_settings.phone is
  'Owner-confirmed line for phone calls. Empty falls back to the default in src/lib/site.ts.';
