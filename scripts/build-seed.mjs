/**
 * Generates supabase/seed.sql and src/lib/seed-data.ts from scripts/seed-*.mjs.
 * Deterministic UUIDs are derived from the slug so re-seeding never breaks links.
 */
import { writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { destinations, vehicles } from './seed-data.mjs';
import { tripsA } from './seed-trips-a.mjs';
import { tripsB } from './seed-trips-b.mjs';
import { tripsC, reviews } from './seed-trips-c.mjs';
import { hotels } from './seed-hotels.mjs';
import { postsA } from './seed-posts-a.mjs';
import { postsB } from './seed-posts-b.mjs';
import { readFileSync } from 'node:fs';
const images = Object.fromEntries(
  [...readFileSync(new URL('../src/lib/images.ts', import.meta.url), 'utf8').matchAll(/'([a-z0-9-]+)':\s*'([^']+)'/g)]
    .map((m) => [m[1], m[2]])
);

const trips = [...tripsA, ...tripsB, ...tripsC];
const posts = [...postsA, ...postsB];

const uuid = (seed) => {
  const h = createHash('md5').update(`capo-centro:${seed}`).digest('hex');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
};
const q = (value) => `'${String(value).replace(/'/g, "''")}'`;
const json = (value) => `${q(JSON.stringify(value))}::jsonb`;
const arr = (list) => `ARRAY[${list.map(q).join(', ')}]::text[]`;
const img = (key) => images[key];

const destId = Object.fromEntries(destinations.map((d) => [d.slug, uuid(`destination:${d.slug}`)]));
const tripId = Object.fromEntries(trips.map((t) => [t.slug, uuid(`trip:${t.slug}`)]));

const lines = [];
lines.push('-- Seed data for Egypt Travel Experience (Capo Centro).');
lines.push('-- Every *_i18n column carries en, it, pl and de.');
lines.push('begin;');
lines.push('');
lines.push('truncate table public.reviews, public.blog_posts, public.transfer_vehicles, public.hotels, public.trips, public.destinations restart identity cascade;');
lines.push('');

lines.push('-- Destinations');
for (const d of destinations) {
  lines.push(`insert into public.destinations (id, slug, name_i18n, description_i18n, highlights_i18n, quick_facts_i18n, image_url) values (`);
  lines.push(`  '${destId[d.slug]}', ${q(d.slug)}, ${json(d.name)}, ${json(d.description)}, ${json(d.highlights)}, ${json(d.quick_facts)}, ${q(img(d.image))}`);
  lines.push(`);`);
}
lines.push('');

lines.push('-- Trips');
for (const t of trips) {
  const itinerary = Object.fromEntries(Object.entries(t.itinerary).map(([k, v]) => [k, v.map((d) => ({ day: d.day, title: d.title, description: d.description }))]));
  lines.push(`insert into public.trips (id, slug, destination_id, category, price, duration_days, is_bestseller, title_i18n, overview_i18n, included_i18n, excluded_i18n, itinerary_i18n, departure_info_i18n, images) values (`);
  lines.push(`  '${tripId[t.slug]}', ${q(t.slug)}, '${destId[t.destination]}', ${q(t.category)}, ${t.price}, ${t.duration_days}, ${t.is_bestseller},`);
  lines.push(`  ${json(t.title)}, ${json(t.overview)}, ${json(t.included)}, ${json(t.excluded)}, ${json(itinerary)}, ${json(t.departure)}, ${arr(t.images.map(img))}`);
  lines.push(`);`);
}
lines.push('');

lines.push('-- Hotels');
for (const h of hotels) {
  lines.push(`insert into public.hotels (id, slug, destination_id, stars, price_per_night, room_types, name_i18n, description_i18n, amenities_i18n, images) values (`);
  lines.push(`  '${uuid(`hotel:${h.slug}`)}', ${q(h.slug)}, '${destId[h.destination]}', ${h.stars}, ${h.price_per_night}, ${arr(h.room_types)},`);
  lines.push(`  ${json(h.name)}, ${json(h.description)}, ${json(h.amenities)}, ${arr(h.images.map(img))}`);
  lines.push(`);`);
}
lines.push('');

lines.push('-- Transfer vehicles');
for (const v of vehicles) {
  lines.push(`insert into public.transfer_vehicles (id, slug, max_passengers, price, airports, name_i18n, description_i18n, image_url) values (`);
  lines.push(`  '${uuid(`vehicle:${v.slug}`)}', ${q(v.slug)}, ${v.max_passengers}, ${v.price}, ${arr(v.airports)}, ${json(v.name)}, ${json(v.description)}, ${q(img(v.image))}`);
  lines.push(`);`);
}
lines.push('');

lines.push('-- Blog posts');
for (const p of posts) {
  lines.push(`insert into public.blog_posts (id, slug, category, is_featured, title_i18n, excerpt_i18n, content_i18n, cover_image, published_at) values (`);
  lines.push(`  '${uuid(`post:${p.slug}`)}', ${q(p.slug)}, ${q(p.category)}, ${p.featured}, ${json(p.title)}, ${json(p.excerpt)}, ${json(p.content)}, ${q(img(p.cover))}, ${q(`${p.published_at}T09:00:00Z`)}`);
  lines.push(`);`);
}
lines.push('');

lines.push('-- Guest reviews');
reviews.forEach((r, i) => {
  lines.push(`insert into public.reviews (id, trip_id, author_name, rating, comment, locale, created_at) values (`);
  lines.push(`  '${uuid(`review:${i}:${r.trip}`)}', '${tripId[r.trip]}', ${q(r.author)}, ${r.rating}, ${q(r.comment)}, ${q(r.locale)}, ${q(`2026-0${(i % 3) + 1}-1${i}T10:00:00Z`)}`);
  lines.push(`);`);
});
lines.push('');
lines.push('commit;');
lines.push('');
writeFileSync('supabase/seed.sql', lines.join('\n'));

// ---- TypeScript fallback used when Supabase env vars are absent -------------
const tsRows = (name, type, rows) =>
  `export const ${name}: ${type}[] = ${JSON.stringify(rows, null, 2)};\n`;
const out = [];
out.push('// AUTO-GENERATED by scripts/build-seed.mjs — do not edit by hand.');
out.push('// Used only when Supabase environment variables are missing, so the site can be');
out.push('// previewed locally. With Supabase configured the app always reads the database.');
out.push("import type { BlogPost, Destination, Hotel, Review, TransferVehicle, Trip } from './types';");
out.push('');
out.push(tsRows('seedDestinations', 'Destination', destinations.map((d) => ({
  id: destId[d.slug], slug: d.slug, name_i18n: d.name, description_i18n: d.description,
  highlights_i18n: d.highlights, quick_facts_i18n: d.quick_facts, image_url: img(d.image), created_at: '2026-01-01T00:00:00Z',
}))));
out.push(tsRows('seedTrips', 'Trip', trips.map((t) => ({
  id: tripId[t.slug], slug: t.slug, destination_id: destId[t.destination], category: t.category,
  price: t.price, duration_days: t.duration_days, is_bestseller: t.is_bestseller, title_i18n: t.title,
  overview_i18n: t.overview, included_i18n: t.included, excluded_i18n: t.excluded,
  itinerary_i18n: t.itinerary, departure_info_i18n: t.departure, images: t.images.map(img), created_at: '2026-01-01T00:00:00Z',
}))));
out.push(tsRows('seedHotels', 'Hotel', hotels.map((h) => ({
  id: uuid(`hotel:${h.slug}`), slug: h.slug, destination_id: destId[h.destination], stars: h.stars,
  price_per_night: h.price_per_night, room_types: h.room_types, name_i18n: h.name,
  description_i18n: h.description, amenities_i18n: h.amenities, images: h.images.map(img), created_at: '2026-01-01T00:00:00Z',
}))));
out.push(tsRows('seedVehicles', 'TransferVehicle', vehicles.map((v) => ({
  id: uuid(`vehicle:${v.slug}`), slug: v.slug, max_passengers: v.max_passengers, price: v.price,
  airports: v.airports, name_i18n: v.name, description_i18n: v.description, image_url: img(v.image),
}))));
out.push(tsRows('seedPosts', 'BlogPost', posts.map((p) => ({
  id: uuid(`post:${p.slug}`), slug: p.slug, category: p.category, is_featured: p.featured, title_i18n: p.title,
  excerpt_i18n: p.excerpt, content_i18n: p.content, cover_image: img(p.cover), published_at: `${p.published_at}T09:00:00Z`,
}))));
out.push(tsRows('seedReviews', 'Review', reviews.map((r, i) => ({
  id: uuid(`review:${i}:${r.trip}`), trip_id: tripId[r.trip], author_name: r.author, rating: r.rating,
  comment: r.comment, locale: r.locale, created_at: `2026-0${(i % 3) + 1}-1${i}T10:00:00Z`,
}))));
writeFileSync('src/lib/seed-data.ts', out.join('\n'));
console.log(`seed.sql: ${destinations.length} destinations, ${trips.length} trips, ${hotels.length} hotels, ${vehicles.length} vehicles, ${posts.length} posts, ${reviews.length} reviews`);
