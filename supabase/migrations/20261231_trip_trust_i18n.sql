-- ============================================================================
-- Trip trust block: per-locale text
-- The "Who you will meet" block prints six prose fields straight from plain
-- text columns, so a Russian, Czech or Romanian visitor reads them in English.
-- These six columns hold the same text per locale, keyed like every other
-- *_i18n column on the table: {"en": "...", "ru": "...", ...}.
--
-- Safe to run more than once. Paste the whole file into the Supabase SQL
-- editor (Dashboard -> SQL Editor -> New query) and press Run.
-- Every column is nullable and the page falls back to the plain column, so a
-- trip with these empty renders exactly as it does today.
-- ============================================================================

alter table public.trips
  add column if not exists guide_languages_i18n jsonb,
  add column if not exists guide_note_i18n jsonb,
  add column if not exists meeting_point_name_i18n jsonb,
  add column if not exists meeting_point_note_i18n jsonb,
  add column if not exists late_arrival_note_i18n jsonb,
  add column if not exists guarantee_text_i18n jsonb;

comment on column public.trips.guide_languages_i18n is 'Trust block: guide languages per locale. Falls back to guide_languages.';
comment on column public.trips.guide_note_i18n is 'Trust block: guide note per locale. Falls back to guide_note.';
comment on column public.trips.meeting_point_name_i18n is 'Trust block: meeting point name per locale. Falls back to meeting_point_name.';
comment on column public.trips.meeting_point_note_i18n is 'Trust block: meeting point note per locale. Falls back to meeting_point_note.';
comment on column public.trips.late_arrival_note_i18n is 'Trust block: late arrival note per locale. Falls back to late_arrival_note.';
comment on column public.trips.guarantee_text_i18n is 'Trust block: guarantee text per locale. Falls back to guarantee_text.';
