import { chromium } from 'playwright';
const BASE = 'http://127.0.0.1:3132';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const [name, path] of [['admin-dashboard', '/admin'], ['admin-bookings', '/admin/bookings'], ['admin-trips', '/admin/trips']]) {
  for (const locale of ['en', 'pl']) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(`${BASE}/${locale}${path}`, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(400);
    await page.screenshot({ path: `screenshots/${name}-${locale}-1280.png`, fullPage: true });
    console.log('ok', name, locale);
    await page.close();
  }
}
await browser.close();
