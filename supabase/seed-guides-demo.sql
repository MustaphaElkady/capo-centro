-- ============================================================================
-- Demo guides and their trip links (brief item 13).
--
-- Demo content for the walkthrough: the names are placeholders, the portraits
-- are the illustrated avatar under /trust/, and permission_granted is true only
-- so the block renders. Replace the names, portraits and permission with the
-- owner's real, written consent before launch.
-- ============================================================================

insert into public.guides (id, name, photo_url, languages, permission_granted)
values
 ('aaaaaaaa-0000-4000-8000-000000000001','Mahmoud Salem','/trust/guide-portrait.svg',array['Arabic','English','German'],true),
 ('aaaaaaaa-0000-4000-8000-000000000002','Ahmed Fathy','/trust/guide-portrait.svg',array['Arabic','English','Italian'],true),
 ('aaaaaaaa-0000-4000-8000-000000000003','Nour Abdelrahman','/trust/guide-portrait.svg',array['Arabic','English','Polish'],true),
 ('aaaaaaaa-0000-4000-8000-000000000004','Karim El-Sayed','/trust/guide-portrait.svg',array['Arabic','English','German'],true),
 ('aaaaaaaa-0000-4000-8000-000000000005','Youssef Kamal','/trust/guide-portrait.svg',array['Arabic','English','Italian'],true),
 ('aaaaaaaa-0000-4000-8000-000000000006','Hassan Mostafa','/trust/guide-portrait.svg',array['Arabic','English','Polish','German'],true)
on conflict (id) do nothing;

update public.trips set guide_id = 'aaaaaaaa-0000-4000-8000-000000000001' where slug='hurghada-diving-1' and guide_id is null;
update public.trips set guide_id = 'aaaaaaaa-0000-4000-8000-000000000002' where slug='hurghada-island-1' and guide_id is null;
update public.trips set guide_id = 'aaaaaaaa-0000-4000-8000-000000000003' where slug='luxor-cultural-1' and guide_id is null;
update public.trips set guide_id = 'aaaaaaaa-0000-4000-8000-000000000004' where slug='luxor-valley-1' and guide_id is null;
update public.trips set guide_id = 'aaaaaaaa-0000-4000-8000-000000000005' where slug='marsa-diving-1' and guide_id is null;
update public.trips set guide_id = 'aaaaaaaa-0000-4000-8000-000000000006' where slug='marsa-snorkel-1' and guide_id is null;
