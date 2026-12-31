import { getDestinations, getHotels, getPosts, getTrips } from '@/lib/data';

/**
 * The one list of public paths. Both the sitemap and llms.txt are built from it,
 * so a page cannot appear in one and be missing from the other.
 */
export async function publicPaths() {
  const [destinations, trips, hotels, posts] = await Promise.all([
    getDestinations(),
    getTrips(),
    getHotels(),
    getPosts(),
  ]);

  return {
    static: ['', '/trips', '/hotels', '/destinations', '/transfers', '/blog', '/contact', '/faq', '/privacy', '/plan'],
    destinations: destinations.map((item) => ({ slug: item.slug, name: item.name_i18n })),
    trips: trips.map((item) => ({
      slug: item.slug,
      title: item.title_i18n,
      summary: item.overview_i18n,
      price: item.price,
      currency: item.currency,
      days: item.duration_days,
    })),
    hotels: hotels.map((item) => ({
      slug: item.slug,
      title: item.name_i18n,
      summary: item.description_i18n,
      price: item.price_per_night,
    })),
    posts: posts.map((item) => ({ slug: item.slug, title: item.title_i18n })),
  };
}
