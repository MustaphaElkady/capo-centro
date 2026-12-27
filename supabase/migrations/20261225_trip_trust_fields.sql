-- ============================================================================
-- Trip trust block
-- Adds the optional fields behind the "Who you will meet" section on every
-- trip page: who meets the guest, where, what happens if the flight is late,
-- and the written guarantee.
--
-- Safe to run more than once. Paste the whole file into the Supabase SQL
-- editor (Dashboard -> SQL Editor -> New query) and press Run.
-- Every column is nullable: a trip with them empty renders exactly as before.
-- ============================================================================

alter table public.trips
  add column if not exists guide_name text,
  add column if not exists guide_photo_url text,
  add column if not exists guide_video_url text,
  add column if not exists guide_languages text,
  add column if not exists guide_note text,
  add column if not exists meeting_point_name text,
  add column if not exists meeting_point_photo_url text,
  add column if not exists meeting_map_url text,
  add column if not exists meeting_point_note text,
  add column if not exists late_arrival_note text,
  add column if not exists guarantee_text text;

comment on column public.trips.guide_name is 'Trust block: name of the person who meets the guest. Empty hides the guide part.';
comment on column public.trips.guide_photo_url is 'Trust block: photo of the guide. Also used as the video poster.';
comment on column public.trips.guide_video_url is 'Trust block: short welcome clip. Direct .mp4/.webm/.mov file or a YouTube/Vimeo link.';
comment on column public.trips.guide_languages is 'Trust block: languages the guide speaks, free text, e.g. Italiano, English, العربية.';
comment on column public.trips.guide_note is 'Trust block: one line in the owner''s voice under the guide name.';
comment on column public.trips.meeting_point_name is 'Trust block: name of the meeting point, e.g. Marsa Alam Airport, arrivals hall.';
comment on column public.trips.meeting_point_photo_url is 'Trust block: photo of the exact meeting spot.';
comment on column public.trips.meeting_map_url is 'Trust block: Google Maps link opened in a new tab.';
comment on column public.trips.meeting_point_note is 'Trust block: how to find the guide at the meeting point.';
comment on column public.trips.late_arrival_note is 'Trust block: what happens if the guest''s flight is delayed.';
comment on column public.trips.guarantee_text is 'Trust block: the written promise shown in the highlighted strip.';
