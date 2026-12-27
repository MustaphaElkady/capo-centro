/**
 * Production smoke test.
 *
 * Checks the things a green build cannot: that the deployed site answers with the
 * right status, that the pages a visitor needs are actually rendered, that the
 * social image and the security header are on the response, and that an unknown
 * path is a real 404 rather than a soft 200.
 *
 * Usage: node scripts/smoke.mjs [base-url]
 * Default base: https://capo-centro.vercel.app
 */
const BASE = (process.argv[2] || 'https://capo-centro.vercel.app').replace(/\/$/, '');

const PAGES = [
  { path: '/en', expect: 200, marker: '<h1' },
  { path: '/en/trips', expect: 200, marker: '<h1' },
  { path: '/en/trips/marsa-snorkel-1', expect: 200, marker: 'TouristTrip' },
  { path: '/en/hotels', expect: 200, marker: '<h1' },
  { path: '/en/hotels/marsa-resort-1', expect: 200, marker: '<h1' },
  { path: '/en/transfers', expect: 200, marker: '<h1' },
  { path: '/en/blog', expect: 200, marker: '<h1' },
  { path: '/en/faq', expect: 200, marker: '<h1' },
  { path: '/en/contact', expect: 200, marker: '<h1' },
  { path: '/de', expect: 200, marker: 'lang="de"' },
  { path: '/it/trips', expect: 200, marker: 'lang="it"' },
  { path: '/en/admin', expect: 307, marker: null },
  { path: '/en/this-does-not-exist', expect: 404, marker: null },
  { path: '/en/trips/does-not-exist', expect: 404, marker: null },
  { path: '/en/hotels/does-not-exist', expect: 404, marker: null },
  { path: '/photos/og-card.png', expect: 200, marker: null, type: 'image/png' },
];

let failures = 0;

for (const page of PAGES) {
  try {
    const response = await fetch(BASE + page.path, { redirect: 'manual' });
    const status = response.status;
    const body = page.marker || page.type ? await response.text() : '';
    const type = response.headers.get('content-type') || '';

    const problems = [];
    if (status !== page.expect) problems.push(`status ${status}, expected ${page.expect}`);
    if (page.marker && !body.includes(page.marker)) problems.push(`missing "${page.marker}"`);
    if (page.type && !type.startsWith(page.type)) problems.push(`content-type ${type}`);

    // Static assets skip the middleware matcher, so only HTML pages carry the CSP.
    const csp = response.headers.get('content-security-policy');
    const isHtml = type.includes('text/html');
    if (page.expect === 200 && isHtml && !csp) problems.push('no Content-Security-Policy header');
    if (page.expect === 200 && body && (body.match(/<h1/g) || []).length > 1) {
      problems.push('more than one h1');
    }

    if (problems.length) {
      failures += 1;
      console.error(`FAIL ${page.path}: ${problems.join('; ')}`);
    } else {
      console.log(`ok   ${page.path}`);
    }
  } catch (error) {
    failures += 1;
    console.error(`FAIL ${page.path}: ${error instanceof Error ? error.message : error}`);
  }
}

if (failures) {
  console.error(`\nsmoke test failed: ${failures} of ${PAGES.length} checks`);
  process.exit(1);
}
console.log(`\nsmoke test passed: ${PAGES.length} checks against ${BASE}`);
