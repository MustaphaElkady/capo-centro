// Hand-maintained image map.
//
// Every entry points at a local vector illustration in public/photos. They are
// stand-ins: no photographs, no identifiable people, and nothing that presents
// stock imagery as the owner's own trip. The owner replaces them with his own
// photographs from the admin; until then a page always renders something
// honest and on-brand instead of a stock photo of another country.
//
// scripts/fetch-images.mjs used to generate this file from Wikimedia Commons.
// It is superseded and must not be run again: it would put stock photographs
// back into the site.

export const images = {
  /* The owner's own photographs, bundled with the site. Swap a value here (or in
     the trip's images field) to move the gallery to Supabase Storage later. */
  'trip-photo-turtle-swimmer': '/photos/trips/turtle-swimmer-01.webp',
  'trip-photo-turtle-jellyfish': '/photos/trips/turtle-jellyfish-03.webp',
  'trip-photo-snorkeler': '/photos/trips/snorkeler-surface-02.webp',
  'trip-photo-beach-huts': '/photos/trips/beach-huts-heart-10.webp',
  'trip-photo-cove': '/photos/trips/cove-lagoon-04.webp',
  'trip-photo-sandbar': '/photos/trips/sandbar-lagoon-05.webp',
  'trip-photo-beach-1': '/photos/trips/beach-umbrellas-06.webp',
  'trip-photo-beach-2': '/photos/trips/beach-umbrellas-07.webp',
  'trip-photo-loungers': '/photos/trips/beach-loungers-08.webp',
  'trip-photo-shade': '/photos/trips/beach-shade-09.webp',
  'trip-photo-colonnade': '/photos/trips/luxor-colonnade-17.webp',
  'trip-photo-columns': '/photos/trips/luxor-columns-18.webp',
  'trip-photo-corridor': '/photos/trips/painted-corridor-19.webp',
  'trip-photo-corridor-empty': '/photos/trips/painted-corridor-empty-20.webp',
  'trip-photo-bazaar': '/photos/trips/bazaar-spices-21.webp',
  'trip-photo-balloons': '/photos/trips/balloons-air-22.webp',
  'hero-marsa-alam': '/photos/trip-reef.svg',
  'hero-hurghada': '/photos/trip-marina.svg',
  'hero-luxor': '/photos/trip-temple.svg',
  'dest-marsa-alam': '/photos/trip-snorkel.svg',
  'dest-hurghada': '/photos/trip-beach.svg',
  'dest-luxor': '/photos/trip-felucca.svg',
  'trip-snorkel': '/photos/trip-snorkel.svg',
  'trip-diving': '/photos/trip-reef.svg',
  'trip-luxor-culture': '/photos/trip-temple.svg',
  'trip-island': '/photos/trip-beach.svg',
  'trip-valley-kings': '/photos/trip-mountains.svg',
  'trip-deep-diving': '/photos/trip-reef.svg',
  'hotel-resort': '/photos/hotel-pool.svg',
  'hotel-dive': '/photos/hotel-room.svg',
  'hotel-grand': '/photos/hotel-lobby.svg',
  'hotel-city': '/photos/hotel-room.svg',
  'hotel-nile': '/photos/hotel-terrace.svg',
  'hotel-budget': '/photos/hotel-breakfast.svg',
  'vehicle-car': '/photos/vehicle-car.svg',
  'vehicle-van': '/photos/vehicle-van.svg',
  'vehicle-bus': '/photos/vehicle-bus.svg',
  'blog-marsa': '/photos/trip-snorkel.svg',
  'blog-redsea': '/photos/trip-reef.svg',
  'blog-luxor': '/photos/trip-temple.svg',
  'blog-hurghada': '/photos/trip-marina.svg',
  'blog-nile': '/photos/trip-felucca.svg',
  'og-default': '/photos/og-card.svg',
} as const;

export type ImageKey = keyof typeof images;

export function img(key: ImageKey): string {
  return images[key];
}
