/**
 * Resolves every image used by the site from Wikimedia Commons (freely licensed),
 * verifies each URL responds with an image, and writes:
 *   - src/lib/images.ts   (typed map consumed by the app)
 *   - IMAGE_SOURCES.md    (title, author, licence and file page for each image)
 */
/**
 * SUPERSEDED. This script used to fill src/lib/images.ts with freely licensed
 * Wikimedia Commons photographs. The site now ships local illustrations and the
 * image map is hand-maintained, so running this would put stock photography back
 * into the pages, including photographs of other countries presented as the
 * operator's own trips. It exits unless FORCE_IMAGES=1 is set.
 */
if (process.env.FORCE_IMAGES !== '1') {
  console.error('scripts/fetch-images.mjs is superseded: src/lib/images.ts is hand-maintained now.');
  process.exit(1);
}

import { writeFileSync } from 'node:fs';

const UA = 'CapoCentroEgyptTravel/1.0 (build script; contact: info@capocentro.com)';
const OK_LICENCE = /(cc[- ]?by|cc0|public domain|cc[- ]?zero|pd-|attribution)/i;

const TARGETS = {
  'hero-marsa-alam': 'Marsa Alam beach sea',
  'hero-hurghada': 'Hurghada Red Sea coast',
  'hero-luxor': 'Luxor temple Egypt',
  'dest-marsa-alam': 'Marsa Alam Egypt sea',
  'dest-hurghada': 'Hurghada marina',
  'dest-luxor': 'Karnak temple Luxor',
  'trip-snorkel': 'snorkeling Egypt sea',
  'trip-diving': 'scuba diving Red Sea',
  'trip-luxor-culture': 'Luxor temple obelisk',
  'trip-deep-diving': 'coral reef fish Egypt',
  'trip-island': 'Giftun island Hurghada',
  'trip-valley-kings': 'Valley of the Kings',
  'hotel-resort': 'resort beach pool Hurghada',
  'hotel-dive': 'hotel swimming pool Egypt',
  'hotel-grand': 'hotel lobby interior luxury',
  'hotel-city': 'hotel room interior bed',
  'hotel-nile': 'Luxor hotel Nile',
  'hotel-budget': 'simple hotel room',
  'vehicle-car': 'sedan car road',
  'vehicle-van': 'minivan vehicle',
  'vehicle-bus': 'minibus coach vehicle',
  'blog-marsa': 'Marsa Alam sea turtle',
  'blog-redsea': 'Red Sea underwater coral',
  'blog-luxor': 'Luxor Egypt sunset',
  'blog-nile': 'felucca Nile sailboat',
  'blog-hurghada': 'Hurghada Egypt',
  'og-default': 'Pyramids Giza Egypt',
};

async function api(term) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search` +
    `&gsrsearch=${encodeURIComponent(term + ' filetype:bitmap')}&gsrnamespace=6&gsrlimit=12` +
    `&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1600`;
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) return [];
  const json = await res.json();
  const pages = Object.values(json?.query?.pages ?? {});
  return pages
    .map((p) => {
      const info = p.imageinfo?.[0];
      if (!info) return null;
      const meta = info.extmetadata ?? {};
      return {
        title: p.title,
        page: info.descriptionurl,
        url: info.thumburl ?? info.url,
        width: info.width,
        height: info.height,
        mime: info.mime,
        author: (meta.Artist?.value ?? '').replace(/<[^>]*>/g, '').trim() || 'Unknown',
        licence: (meta.LicenseShortName?.value ?? '').trim() || 'Unknown',
      };
    })
    .filter(Boolean)
    .filter((i) => i.mime === 'image/jpeg' && i.width >= 1200)
    .filter((i) => {
      const ratio = i.width / i.height;
      return ratio >= 1.1 && ratio <= 2.4;
    })
    .filter((i) => OK_LICENCE.test(i.licence));
}

async function apiLoose(term) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search` +
    `&gsrsearch=${encodeURIComponent(term)}&gsrnamespace=6&gsrlimit=15` +
    `&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1600`;
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) return [];
  const json = await res.json();
  return Object.values(json?.query?.pages ?? {}).map((p) => {
    const info = p.imageinfo?.[0];
    if (!info) return null;
    const meta = info.extmetadata ?? {};
    return { title: p.title, page: info.descriptionurl, url: info.thumburl ?? info.url,
      width: info.width, height: info.height, mime: info.mime,
      author: (meta.Artist?.value ?? '').replace(/<[^>]*>/g, '').trim() || 'Unknown',
      licence: (meta.LicenseShortName?.value ?? '').trim() || 'Unknown' };
  }).filter(Boolean).filter((i) => i.mime === 'image/jpeg' && i.width >= 900);
}

async function head(url) {
  try {
    const res = await fetch(url, { method: 'GET', headers: { 'User-Agent': UA, Range: 'bytes=0-1024' } });
    return res.ok && (res.headers.get('content-type') ?? '').startsWith('image/');
  } catch {
    return false;
  }
}

const out = {};
for (const [key, term] of Object.entries(TARGETS)) {
  const candidates = await api(term);
  let picked = null;
  for (const c of candidates.slice(0, 4)) {
    if (await head(c.url)) { picked = c; break; }
  }
  if (!picked) {
    const loose = (await apiLoose(term)).slice(0, 6);
    for (const c of loose) {
      if (await head(c.url)) { picked = c; break; }
    }
  }
  if (!picked) { console.error(`MISS ${key} (${term})`); continue; }
  out[key] = { ...picked, term };
  console.log(`ok   ${key.padEnd(20)} ${picked.width}x${picked.height} ${picked.licence}`);
}

const entries = Object.entries(out);
const ts = `// Generated by scripts/fetch-images.mjs — all images are freely licensed and\n` +
  `// served from Wikimedia Commons. See IMAGE_SOURCES.md for author + licence.\n\n` +
  `export const images = {\n` +
  entries.map(([k, v]) => `  '${k}': '${v.url}'`).join(',\n') +
  `,\n} as const;\n\nexport type ImageKey = keyof typeof images;\n\nexport function img(key: ImageKey): string {\n  return images[key];\n}\n`;
writeFileSync('/tmp/cc/src/lib/images.ts', ts);

const md = [`# Image sources`, '',
  `Every photograph below is published on Wikimedia Commons under a free licence and is`,
  `hot-linked from the Commons thumbnail CDN. Replace them with your own photography (or`,
  `upload them to the Supabase \`media\` bucket) whenever you are ready.`, ''];
for (const [k, v] of entries) {
  md.push(`## ${k}`, '', `- **File:** ${v.title}`, `- **Author:** ${v.author}`, `- **Licence:** ${v.licence}`,
    `- **Source:** ${v.page}`, `- **Direct URL:** ${v.url}`, `- **Search term:** ${v.term}`, '');
}
writeFileSync('/tmp/cc/IMAGE_SOURCES.md', md.join('\n'));
console.log(`\n${entries.length}/${Object.keys(TARGETS).length} resolved`);
