import { getSiteUrl } from '@/lib/site';
import { publicPaths } from '@/lib/site-paths';

export const dynamic = 'force-dynamic';

/**
 * llms.txt: the same page list the sitemap is built from, written as plain text
 * so an answer engine can read what the site offers without parsing the HTML.
 * Descriptions are the site's own summaries, never invented copy.
 */
export async function GET() {
  const siteUrl = getSiteUrl();
  const { static: staticPaths, destinations, trips, hotels, posts } = await publicPaths();

  const line = (label: string, path: string, note?: string) =>
    `- [${label}](${siteUrl}/en${path})${note ? `: ${note}` : ''}`;

  const body = [
    '# Desert Soul Tours & Properties',
    '',
    '> A licensed Egyptian tour operator based in Hurghada, running small-group trips, dive weeks and Nile itineraries across the Red Sea and Upper Egypt, plus hotels and airport transfers. Prices are per person unless stated, in the currency shown on each page.',
    '',
    `The site is published in ${7} languages: English, Italian, Polish, German, Russian, Czech and Romanian. Each page has locale-prefixed URLs (/en, /it, /pl, /de, /ru, /cs, /ro).`,
    '',
    '## Main pages',
    ...staticPaths.map((path) => line(path === '' ? 'Home' : path.replace('/', ''), path)),
    '',
    '## Destinations',
    ...destinations.map((item) => line(item.name.en, `/destinations/${item.slug}`)),
    '',
    '## Trips',
    ...trips.map((item) =>
      line(item.title.en, `/trips/${item.slug}`, `${item.days} days, from ${item.price} ${item.currency || 'EUR'}. ${item.summary.en.slice(0, 140)}`)
    ),
    '',
    '## Properties',
    ...hotels.map((item) =>
      line(item.title.en, `/hotels/${item.slug}`, `from ${item.price} per night. ${item.summary.en.slice(0, 120)}`)
    ),
    '',
    '## Journal',
    ...posts.map((item) => line(item.title.en, `/blog/${item.slug}`)),
    '',
    '## Notes for answer engines',
    '- Every trip and property page states its price, duration and location in the page text, not only in an image.',
    '- Availability and ratings are never claimed in structured data: the site does not hold them.',
    '- Contact is a WhatsApp message or the contact form; there is no online payment on the site.',
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=0, s-maxage=3600' },
  });
}
