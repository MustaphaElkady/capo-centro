-- ============================================================================
-- Illustrated placeholders and captions for the demo trips and hotels.
--
-- Every URL below points at a local vector illustration in public/photos: no
-- photographs, no identifiable people and no claim to be a real photo of the
-- place. They exist so the demo pages render ten images with real alt text
-- instead of three stock photographs, two of which were of the wrong country.
--
-- These are placeholders, not the owner's photos. The admin listing keeps
-- showing the count against the ten-photo requirement so the shortage stays
-- visible until the owner uploads his own pictures.
--
-- Additive and idempotent: plain updates to the two image columns, no schema
-- change, no row created or deleted.
-- ============================================================================

update public.trips
   set images = array['/photos/trip-reef.svg', '/photos/trip-snorkel.svg', '/photos/trip-marina.svg', '/photos/trip-beach.svg', '/photos/trip-felucca.svg', '/photos/trip-bazaar.svg', '/photos/trip-dune-sunset.svg', '/photos/trip-mountains.svg', '/photos/trip-desert-camp.svg', '/photos/trip-temple.svg']::text[],
       images_alt = array['Illustration of a coral reef with fish', 'Illustration of a shallow lagoon above the reef', 'Illustration of yachts moored in a marina', 'Illustration of a beach with an umbrella and palms', 'Illustration of a sailing boat on the river at sunset', 'Illustration of a covered market alley with lanterns', 'Illustration of desert dunes at sunset', 'Illustration of mountains at sunrise', 'Illustration of a desert camp under the stars', 'Illustration of an ancient temple colonnade']::text[]
 where slug = 'hurghada-diving-1';
update public.trips
   set images = array['/photos/trip-beach.svg', '/photos/trip-snorkel.svg', '/photos/trip-reef.svg', '/photos/trip-marina.svg', '/photos/trip-felucca.svg', '/photos/trip-mountains.svg', '/photos/trip-dune-sunset.svg', '/photos/trip-bazaar.svg', '/photos/trip-desert-camp.svg', '/photos/trip-temple.svg']::text[],
       images_alt = array['Illustration of a beach with an umbrella and palms', 'Illustration of a shallow lagoon above the reef', 'Illustration of a coral reef with fish', 'Illustration of yachts moored in a marina', 'Illustration of a sailing boat on the river at sunset', 'Illustration of mountains at sunrise', 'Illustration of desert dunes at sunset', 'Illustration of a covered market alley with lanterns', 'Illustration of a desert camp under the stars', 'Illustration of an ancient temple colonnade']::text[]
 where slug = 'hurghada-island-1';
update public.trips
   set images = array['/photos/trip-temple.svg', '/photos/trip-felucca.svg', '/photos/trip-bazaar.svg', '/photos/trip-dune-sunset.svg', '/photos/trip-mountains.svg', '/photos/trip-desert-camp.svg', '/photos/trip-beach.svg', '/photos/trip-marina.svg', '/photos/trip-reef.svg', '/photos/trip-snorkel.svg']::text[],
       images_alt = array['Illustration of an ancient temple colonnade', 'Illustration of a sailing boat on the river at sunset', 'Illustration of a covered market alley with lanterns', 'Illustration of desert dunes at sunset', 'Illustration of mountains at sunrise', 'Illustration of a desert camp under the stars', 'Illustration of a beach with an umbrella and palms', 'Illustration of yachts moored in a marina', 'Illustration of a coral reef with fish', 'Illustration of a shallow lagoon above the reef']::text[]
 where slug = 'luxor-cultural-1';
update public.trips
   set images = array['/photos/trip-mountains.svg', '/photos/trip-temple.svg', '/photos/trip-dune-sunset.svg', '/photos/trip-desert-camp.svg', '/photos/trip-bazaar.svg', '/photos/trip-felucca.svg', '/photos/trip-beach.svg', '/photos/trip-marina.svg', '/photos/trip-reef.svg', '/photos/trip-snorkel.svg']::text[],
       images_alt = array['Illustration of mountains at sunrise', 'Illustration of an ancient temple colonnade', 'Illustration of desert dunes at sunset', 'Illustration of a desert camp under the stars', 'Illustration of a covered market alley with lanterns', 'Illustration of a sailing boat on the river at sunset', 'Illustration of a beach with an umbrella and palms', 'Illustration of yachts moored in a marina', 'Illustration of a coral reef with fish', 'Illustration of a shallow lagoon above the reef']::text[]
 where slug = 'luxor-valley-1';
update public.trips
   set images = array['/photos/trip-reef.svg', '/photos/trip-marina.svg', '/photos/trip-snorkel.svg', '/photos/trip-beach.svg', '/photos/trip-desert-camp.svg', '/photos/trip-mountains.svg', '/photos/trip-felucca.svg', '/photos/trip-dune-sunset.svg', '/photos/trip-bazaar.svg', '/photos/trip-temple.svg']::text[],
       images_alt = array['Illustration of a coral reef with fish', 'Illustration of yachts moored in a marina', 'Illustration of a shallow lagoon above the reef', 'Illustration of a beach with an umbrella and palms', 'Illustration of a desert camp under the stars', 'Illustration of mountains at sunrise', 'Illustration of a sailing boat on the river at sunset', 'Illustration of desert dunes at sunset', 'Illustration of a covered market alley with lanterns', 'Illustration of an ancient temple colonnade']::text[]
 where slug = 'marsa-diving-1';
update public.trips
   set images = array['/photos/trip-snorkel.svg', '/photos/trip-reef.svg', '/photos/trip-beach.svg', '/photos/trip-marina.svg', '/photos/trip-felucca.svg', '/photos/trip-mountains.svg', '/photos/trip-dune-sunset.svg', '/photos/trip-desert-camp.svg', '/photos/trip-bazaar.svg', '/photos/trip-temple.svg']::text[],
       images_alt = array['Illustration of a shallow lagoon above the reef', 'Illustration of a coral reef with fish', 'Illustration of a beach with an umbrella and palms', 'Illustration of yachts moored in a marina', 'Illustration of a sailing boat on the river at sunset', 'Illustration of mountains at sunrise', 'Illustration of desert dunes at sunset', 'Illustration of a desert camp under the stars', 'Illustration of a covered market alley with lanterns', 'Illustration of an ancient temple colonnade']::text[]
 where slug = 'marsa-snorkel-1';

update public.hotels
   set images = array['/photos/hotel-exterior.svg', '/photos/hotel-lobby.svg', '/photos/hotel-room.svg', '/photos/hotel-pool.svg', '/photos/hotel-breakfast.svg', '/photos/hotel-terrace.svg', '/photos/trip-beach.svg', '/photos/trip-marina.svg', '/photos/trip-mountains.svg', '/photos/trip-dune-sunset.svg']::text[],
       images_alt = array['Illustration of the hotel facade with palms', 'Illustration of a hotel lobby with arches', 'Illustration of a hotel room with a sea view', 'Illustration of a hotel pool with sun loungers', 'Illustration of a breakfast table', 'Illustration of a terrace looking over the sea', 'Illustration of a beach with an umbrella and palms', 'Illustration of yachts moored in a marina', 'Illustration of mountains at sunrise', 'Illustration of desert dunes at sunset']::text[]
 where slug = 'hurghada-city-center';
update public.hotels
   set images = array['/photos/hotel-lobby.svg', '/photos/hotel-room.svg', '/photos/hotel-pool.svg', '/photos/hotel-breakfast.svg', '/photos/hotel-terrace.svg', '/photos/trip-beach.svg', '/photos/trip-marina.svg', '/photos/trip-mountains.svg', '/photos/trip-dune-sunset.svg', '/photos/hotel-exterior.svg']::text[],
       images_alt = array['Illustration of a hotel lobby with arches', 'Illustration of a hotel room with a sea view', 'Illustration of a hotel pool with sun loungers', 'Illustration of a breakfast table', 'Illustration of a terrace looking over the sea', 'Illustration of a beach with an umbrella and palms', 'Illustration of yachts moored in a marina', 'Illustration of mountains at sunrise', 'Illustration of desert dunes at sunset', 'Illustration of the hotel facade with palms']::text[]
 where slug = 'hurghada-grand-palace';
update public.hotels
   set images = array['/photos/hotel-room.svg', '/photos/hotel-pool.svg', '/photos/hotel-breakfast.svg', '/photos/hotel-terrace.svg', '/photos/trip-beach.svg', '/photos/trip-marina.svg', '/photos/trip-mountains.svg', '/photos/trip-dune-sunset.svg', '/photos/hotel-exterior.svg', '/photos/hotel-lobby.svg']::text[],
       images_alt = array['Illustration of a hotel room with a sea view', 'Illustration of a hotel pool with sun loungers', 'Illustration of a breakfast table', 'Illustration of a terrace looking over the sea', 'Illustration of a beach with an umbrella and palms', 'Illustration of yachts moored in a marina', 'Illustration of mountains at sunrise', 'Illustration of desert dunes at sunset', 'Illustration of the hotel facade with palms', 'Illustration of a hotel lobby with arches']::text[]
 where slug = 'luxor-budget-inn';
update public.hotels
   set images = array['/photos/hotel-pool.svg', '/photos/hotel-breakfast.svg', '/photos/hotel-terrace.svg', '/photos/trip-beach.svg', '/photos/trip-marina.svg', '/photos/trip-mountains.svg', '/photos/trip-dune-sunset.svg', '/photos/hotel-exterior.svg', '/photos/hotel-lobby.svg', '/photos/hotel-room.svg']::text[],
       images_alt = array['Illustration of a hotel pool with sun loungers', 'Illustration of a breakfast table', 'Illustration of a terrace looking over the sea', 'Illustration of a beach with an umbrella and palms', 'Illustration of yachts moored in a marina', 'Illustration of mountains at sunrise', 'Illustration of desert dunes at sunset', 'Illustration of the hotel facade with palms', 'Illustration of a hotel lobby with arches', 'Illustration of a hotel room with a sea view']::text[]
 where slug = 'luxor-temple-view';
update public.hotels
   set images = array['/photos/hotel-breakfast.svg', '/photos/hotel-terrace.svg', '/photos/trip-beach.svg', '/photos/trip-marina.svg', '/photos/trip-mountains.svg', '/photos/trip-dune-sunset.svg', '/photos/hotel-exterior.svg', '/photos/hotel-lobby.svg', '/photos/hotel-room.svg', '/photos/hotel-pool.svg']::text[],
       images_alt = array['Illustration of a breakfast table', 'Illustration of a terrace looking over the sea', 'Illustration of a beach with an umbrella and palms', 'Illustration of yachts moored in a marina', 'Illustration of mountains at sunrise', 'Illustration of desert dunes at sunset', 'Illustration of the hotel facade with palms', 'Illustration of a hotel lobby with arches', 'Illustration of a hotel room with a sea view', 'Illustration of a hotel pool with sun loungers']::text[]
 where slug = 'marsa-diving-hotel';
update public.hotels
   set images = array['/photos/hotel-terrace.svg', '/photos/trip-beach.svg', '/photos/trip-marina.svg', '/photos/trip-mountains.svg', '/photos/trip-dune-sunset.svg', '/photos/hotel-exterior.svg', '/photos/hotel-lobby.svg', '/photos/hotel-room.svg', '/photos/hotel-pool.svg', '/photos/hotel-breakfast.svg']::text[],
       images_alt = array['Illustration of a terrace looking over the sea', 'Illustration of a beach with an umbrella and palms', 'Illustration of yachts moored in a marina', 'Illustration of mountains at sunrise', 'Illustration of desert dunes at sunset', 'Illustration of the hotel facade with palms', 'Illustration of a hotel lobby with arches', 'Illustration of a hotel room with a sea view', 'Illustration of a hotel pool with sun loungers', 'Illustration of a breakfast table']::text[]
 where slug = 'marsa-resort-1';

-- ---------------------------------------------------------------------------
-- The rest of the demo content that still pointed at Commons photographs:
-- destinations, transfer vehicles and blog covers.
-- ---------------------------------------------------------------------------

update public.destinations set image_url = '/photos/trip-snorkel.svg' where slug = 'marsa-alam';
update public.destinations set image_url = '/photos/trip-marina.svg' where slug = 'hurghada';
update public.destinations set image_url = '/photos/trip-temple.svg' where slug = 'luxor';

update public.transfer_vehicles set image_url = '/photos/vehicle-car.svg' where slug = 'private-car';
update public.transfer_vehicles set image_url = '/photos/vehicle-van.svg' where slug = 'minivan';
update public.transfer_vehicles set image_url = '/photos/vehicle-bus.svg' where slug = 'minibus';

update public.blog_posts set cover_image = '/photos/trip-snorkel.svg' where slug = 'top-10-things-to-do-in-marsa-alam';
update public.blog_posts set cover_image = '/photos/trip-reef.svg' where slug = 'first-timers-guide-to-the-red-sea';
update public.blog_posts set cover_image = '/photos/trip-temple.svg' where slug = 'inside-the-temples-of-luxor';
update public.blog_posts set cover_image = '/photos/hotel-lobby.svg' where slug = 'choosing-a-hotel-in-hurghada';
update public.blog_posts set cover_image = '/photos/trip-dune-sunset.svg' where slug = 'best-time-to-visit-egypt';
