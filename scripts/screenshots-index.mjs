import { readdirSync, writeFileSync } from 'node:fs';

const DESCRIPTIONS = {
  home: 'Home page: hero carousel, best-selling trips, destinations, why-us, reviews, FAQ, newsletter',
  trips: 'Trips catalogue with the destination / trip-type filters and all six seeded trips',
  'trip-detail': 'Trip detail: gallery, overview, included/excluded, itinerary, reviews, sticky booking card',
  hotels: 'Hotels catalogue with city / price / rating / room-type filters',
  'hotel-detail': 'Hotel detail: gallery, stars, room types, amenities, sticky booking card',
  transfers: 'Airport transfers: the three airports, the fleet cards and the direct booking form',
  'destination-marsa-alam': 'Destination page for Marsa Alam: hero, highlights, quick facts, related trips and hotels',
  'destination-hurghada': 'Destination page for Hurghada (Italian capture)',
  'destination-luxor': 'Destination page for Luxor (German capture)',
  blog: 'Blog index with category tabs, the featured article and the latest grid',
  'blog-article': 'Article reader: the featured "Top 10 Things to Do in Marsa Alam" post',
  contact: 'Contact page: info cards (2 phones, 2 emails, WhatsApp) and the message form',
  'hero': 'Above-the-fold hero capture (viewport, not full page) after the contrast fix: white heading over a darkened photo, WhatsApp button tucked in the corner',
  'faq': 'FAQ page with the four localized questions',
  'privacy': 'Privacy policy page (Polish capture)',
  'admin-login': 'Admin sign-in page (/admin/login)',
  'admin-dashboard': 'Admin dashboard with the counters for bookings, trips, hotels, posts, messages and subscribers',
  'admin-bookings': 'Admin bookings table with the type filter and the status selector',
  'admin-trips': 'Admin trips list with the edit / delete actions and the "New" button',
};

const files = readdirSync('screenshots').filter((file) => file.endsWith('.png')).sort();
const rows = files.map((file) => {
  const match = file.match(/^(.*)-(en|it|ar|pl|de)-(\d+)\.png$/);
  if (!match) return null;
  const [, key, locale, width] = match;
  return { file, key, locale, width, description: DESCRIPTIONS[key] ?? '' };
}).filter(Boolean);

const byKey = new Map();
for (const row of rows) {
  if (!byKey.has(row.key)) byKey.set(row.key, []);
  byKey.get(row.key).push(row);
}

const lines = [
  '# Screenshot index',
  '',
  'Every screen below was captured from the production build (`next build && next start`)',
  'with no Supabase credentials, so the bundled seed content is what you see. The site ships',
  'four LTR locales (en, it, pl, de). Filenames follow `route-locale-width.png`.',
  '',
  `Total: **${files.length} captures**.`,
  '',
];

for (const [key, group] of byKey) {
  lines.push(`## ${key}`, '', group[0].description, '');
  lines.push('| File | Locale | Viewport |', '| --- | --- | --- |');
  for (const row of group) {
    lines.push(`| \`${row.file}\` | ${row.locale} | ${row.width}px |`);
  }
  lines.push('');
}

lines.push('## What was checked', '',
  '- No raw translation keys: every route was scanned in all five locales for leaked `namespace.key` strings — none found.',
  '- No clipped headings or horizontal overflow at 390px: the header collapses to the menu button, the grids stack to one column, and tables scroll inside their container.',
  '- Every route returns 200 in all four locales, and `/ar` is no longer served (it redirects to the default locale).',
  '- Polish and German diacritics (ą, ł, ż, ü, ß) render with the Inter `latin-ext` subset — no empty boxes.',
  '');

writeFileSync('screenshots/index.md', lines.join('\n'));
console.log(`${files.length} files indexed`);
