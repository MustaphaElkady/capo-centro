import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = process.env.BASE ?? 'http://127.0.0.1:3100';
const OUT = 'screenshots';
mkdirSync(OUT, { recursive: true });

const shots = [
  ['home', '/', ['en', 'it', 'pl', 'de'], [1280, 390]],
  ['trips', '/trips', ['en', 'pl'], [1280, 390]],
  ['trip-detail', '/trips/marsa-snorkel-1', ['en', 'pl'], [1280, 390]],
  ['hotels', '/hotels', ['en', 'pl'], [1280, 390]],
  ['hotel-detail', '/hotels/marsa-resort-1', ['en', 'pl'], [1280]],
  ['transfers', '/transfers', ['en', 'pl'], [1280, 390]],
  ['destination-marsa-alam', '/destinations/marsa-alam', ['en', 'pl'], [1280]],
  ['destination-hurghada', '/destinations/hurghada', ['it'], [1280]],
  ['destination-luxor', '/destinations/luxor', ['de'], [1280]],
  ['blog', '/blog', ['en', 'pl'], [1280, 390]],
  ['blog-article', '/blog/top-10-things-to-do-in-marsa-alam', ['en', 'pl'], [1280]],
  ['contact', '/contact', ['en', 'pl'], [1280, 390]],
  ['admin-login', '/admin/login', ['en', 'pl'], [1280]],
  ['faq', '/faq', ['en'], [1280]],
  ['privacy', '/privacy', ['pl'], [1280]],
];

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const [name, path, locales, widths] of shots) {
  for (const locale of locales) {
    for (const width of widths) {
      const page = await browser.newPage({ viewport: { width, height: width === 390 ? 844 : 900 }, deviceScaleFactor: 1 });
      const url = `${BASE}/${locale}${path}`;
      try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
        await page.waitForTimeout(700);
        await page.screenshot({ path: `${OUT}/${name}-${locale}-${width}.png`, fullPage: true });
        console.log(`ok ${name}-${locale}-${width}`);
      } catch (error) {
        console.log(`FAIL ${url}: ${error.message.split('\n')[0]}`);
      }
      await page.close();
    }
  }
}
await browser.close();
