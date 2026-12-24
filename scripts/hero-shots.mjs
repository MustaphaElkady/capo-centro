import { chromium } from 'playwright';
const BASE = process.env.BASE ?? 'http://127.0.0.1:3110';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const locale of ['en', 'ar']) {
  for (const [width, height] of [[1280, 900], [390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto(`${BASE}/${locale}`, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(600);
    // viewport-only capture: shows the hero exactly as a visitor sees it (fixed elements included)
    await page.screenshot({ path: `screenshots/hero-${locale}-${width}.png` });
    console.log(`ok hero-${locale}-${width}`);
    await page.close();
  }
}
await browser.close();
