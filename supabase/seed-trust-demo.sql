-- ============================================================================
-- Desert Soul | demo content for the "who meets you" trust block
--
-- This is CONTENT, not schema. It exists so the trip pages look complete for a
-- client walkthrough while the owner collects the real details. Every value
-- below is demo data and is marked REQUIRED in the admin trip form.
--
-- Nothing official is invented: no Ministry of Tourism license number, no
-- additional phone numbers, no real person's photo. The guide portraits are
-- illustrations under /trust/, not photographs of people.
--
-- Only NULL columns are filled, so running this twice changes nothing and any
-- value the owner has already typed is left alone.
-- ============================================================================

update public.trips set
  guide_name = coalesce(guide_name, 'Mahmoud Salem'),
  guide_photo_url = coalesce(guide_photo_url, '/trust/guide-portrait.svg'),
  guide_languages = coalesce(guide_languages, 'Arabic, English, German'),
  guide_note = coalesce(guide_note, 'Dive instructor with 12 years on the Hurghada reefs. I brief every dive in your language and stay with the group in the water.'),
  meeting_point_name = coalesce(meeting_point_name, 'Hurghada Marina, pier 3, in front of the dive centre'),
  meeting_point_photo_url = coalesce(meeting_point_photo_url, '/trust/meeting-point.svg'),
  meeting_map_url = coalesce(meeting_map_url, 'https://www.google.com/maps/search/?api=1&query=Hurghada+Marina'),
  meeting_point_note = coalesce(meeting_point_note, 'Walk to the end of pier 3. Your guide is there from 30 minutes before departure holding a Desert Soul sign.'),
  late_arrival_note = coalesce(late_arrival_note, 'If your flight is delayed, send us a WhatsApp message with your flight number. We move you to the next boat at no extra cost.'),
  guarantee_text = coalesce(guarantee_text, 'If the sea is closed by the coast guard we reschedule your dive day free of charge, or refund it in full.')
where slug = 'hurghada-diving-1';

update public.trips set
  guide_name = coalesce(guide_name, 'Ahmed Fathy'),
  guide_photo_url = coalesce(guide_photo_url, '/trust/guide-portrait.svg'),
  guide_languages = coalesce(guide_languages, 'Arabic, English, Italian'),
  guide_note = coalesce(guide_note, 'I have been running island trips out of Hurghada for nine years and know which beach is calm on any given morning.'),
  meeting_point_name = coalesce(meeting_point_name, 'Hurghada Marina, main gate next to the ticket office'),
  meeting_point_photo_url = coalesce(meeting_point_photo_url, '/trust/meeting-point.svg'),
  meeting_map_url = coalesce(meeting_map_url, 'https://www.google.com/maps/search/?api=1&query=Hurghada+Marina'),
  meeting_point_note = coalesce(meeting_point_note, 'Meet at the main gate, beside the ticket office. The boat is a two minute walk from there.'),
  late_arrival_note = coalesce(late_arrival_note, 'Message us on WhatsApp if you are running late and we will hold the boat for up to 20 minutes where the schedule allows.'),
  guarantee_text = coalesce(guarantee_text, 'If we cancel for weather, you choose another date or a full refund, whichever you prefer.')
where slug = 'hurghada-island-1';

update public.trips set
  guide_name = coalesce(guide_name, 'Nour Abdelrahman'),
  guide_photo_url = coalesce(guide_photo_url, '/trust/guide-portrait.svg'),
  guide_languages = coalesce(guide_languages, 'Arabic, English, Polish'),
  guide_note = coalesce(guide_note, 'Licensed Egyptologist. I take small groups through Luxor at the quiet hours so the temples are not crowded.'),
  meeting_point_name = coalesce(meeting_point_name, 'Luxor railway station, main entrance by the clock'),
  meeting_point_photo_url = coalesce(meeting_point_photo_url, '/trust/meeting-point.svg'),
  meeting_map_url = coalesce(meeting_map_url, 'https://www.google.com/maps/search/?api=1&query=Luxor+railway+station'),
  meeting_point_note = coalesce(meeting_point_note, 'Your guide waits under the station clock with a Desert Soul sign, 20 minutes before the tour starts.'),
  late_arrival_note = coalesce(late_arrival_note, 'Trains run late. Send us a message and we will adjust the pickup time and keep the day as planned.'),
  guarantee_text = coalesce(guarantee_text, 'If a site closes without notice we replace it with an equivalent visit and tell you before we set off.')
where slug = 'luxor-cultural-1';

update public.trips set
  guide_name = coalesce(guide_name, 'Karim El-Sayed'),
  guide_photo_url = coalesce(guide_photo_url, '/trust/guide-portrait.svg'),
  guide_languages = coalesce(guide_languages, 'Arabic, English, German'),
  guide_note = coalesce(guide_note, 'I have guided the West Bank for 15 years and start early to reach the tombs before the coaches arrive.'),
  meeting_point_name = coalesce(meeting_point_name, 'Luxor West Bank ferry landing, beside the taxi stand'),
  meeting_point_photo_url = coalesce(meeting_point_photo_url, '/trust/meeting-point.svg'),
  meeting_map_url = coalesce(meeting_map_url, 'https://www.google.com/maps/search/?api=1&query=Luxor+West+Bank+ferry'),
  meeting_point_note = coalesce(meeting_point_note, 'Cross on the public ferry and turn right at the top of the steps; your guide is at the taxi stand.'),
  late_arrival_note = coalesce(late_arrival_note, 'If you miss the morning ferry, message us and we will meet you at the landing for the next crossing.'),
  guarantee_text = coalesce(guarantee_text, 'If the Valley is closed for restoration we take you to Deir el-Bahari instead and refund the ticket difference.')
where slug = 'luxor-valley-1';

update public.trips set
  guide_name = coalesce(guide_name, 'Youssef Kamal'),
  guide_photo_url = coalesce(guide_photo_url, '/trust/guide-portrait.svg'),
  guide_languages = coalesce(guide_languages, 'Arabic, English, Italian'),
  guide_note = coalesce(guide_note, 'PADI instructor working the Marsa Alam reefs since 2014. I plan the dive sites around the wind, not the other way round.'),
  meeting_point_name = coalesce(meeting_point_name, 'Port Ghalib marina, jetty 2, at the dive centre counter'),
  meeting_point_photo_url = coalesce(meeting_point_photo_url, '/trust/meeting-point.svg'),
  meeting_map_url = coalesce(meeting_map_url, 'https://www.google.com/maps/search/?api=1&query=Port+Ghalib+Marina'),
  meeting_point_note = coalesce(meeting_point_note, 'Jetty 2 is the second pontoon on the left. Check in at the counter so we can size your equipment.'),
  late_arrival_note = coalesce(late_arrival_note, 'If your transfer is late, call the number on your booking and we will hold your equipment and the boat.'),
  guarantee_text = coalesce(guarantee_text, 'Dive days cancelled by the coast guard are rescheduled or refunded in full, your choice.')
where slug = 'marsa-diving-1';

update public.trips set
  guide_name = coalesce(guide_name, 'Hassan Mostafa'),
  guide_photo_url = coalesce(guide_photo_url, '/trust/guide-portrait.svg'),
  guide_languages = coalesce(guide_languages, 'Arabic, English, Polish, German'),
  guide_note = coalesce(guide_note, 'Snorkel guide and freediver. I keep groups to eight people so everyone gets time with the turtles.'),
  meeting_point_name = coalesce(meeting_point_name, 'Port Ghalib marina, diving centre office at the north pontoon'),
  meeting_point_photo_url = coalesce(meeting_point_photo_url, '/trust/meeting-point.svg'),
  meeting_map_url = coalesce(meeting_map_url, 'https://www.google.com/maps/search/?api=1&query=Port+Ghalib+Marina'),
  meeting_point_note = coalesce(meeting_point_note, 'The office is the white cabin at the north pontoon. Your guide is there from 8:00 with the snorkelling kit.'),
  late_arrival_note = coalesce(late_arrival_note, 'Send a WhatsApp message with your location and we will send the boat tender to the beach if the schedule allows.'),
  guarantee_text = coalesce(guarantee_text, 'If we cannot reach the reef because of weather, we run the day at the house reef or refund it in full.')
where slug = 'marsa-snorkel-1';
