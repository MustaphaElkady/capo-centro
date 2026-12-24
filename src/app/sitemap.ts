import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/routing';
import { getSiteUrl } from '@/lib/site';
import { getDestinations, getHotels, getPosts, getTrips } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const [destinations, trips, hotels, posts] = await Promise.all([
    getDestinations(),
    getTrips(),
    getHotels(),
    getPosts(),
  ]);

  const paths = [
    '',
    '/trips',
    '/hotels',
    '/transfers',
    '/blog',
    '/contact',
    '/faq',
    '/privacy',
    ...destinations.map((item) => `/destinations/${item.slug}`),
    ...trips.map((item) => `/trips/${item.slug}`),
    ...hotels.map((item) => `/hotels/${item.slug}`),
    ...posts.map((item) => `/blog/${item.slug}`),
  ];

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: path === '' ? 1 : 0.7,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((item) => [item, `${siteUrl}/${item}${path}`])),
          'x-default': `${siteUrl}/en${path}`,
        },
      },
    }))
  );
}
