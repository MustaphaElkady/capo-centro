# Final report | Desert Soul

Master prompt section 14. Written 2026-12-27 against `main` at `d43e7f1` and the
live production deployment. Everything below was measured or run on that day;
anything that was not verified is marked **untested** rather than assumed.

---

## 1. Executive summary

The site is a working, deployable Desert Soul site: four locales, trips, hotels,
transfers, blog, FAQ, contact, a bookings pipeline with server-side pricing, and an
admin area that the owner can actually run. It is demo-ready today and it is not yet
launch-ready, for one reason that is not technical: most of the content that makes it
*his* - photographs, guide names and consent, meeting points, policies, licence
number, emergency line - has not arrived. Every one of those is a field the site
hides until it is filled, so nothing is invented in the meantime.

What changed in this pass, in order of how much risk it removed:

- **Admin authorization was broken** and is fixed: any signed-in account could reach
  the admin area and mutate data through the service-role client.
- **Copy made promises the business cannot back** (licensed boats, insured transport,
  a 24/7 line, a 24-hour room hold, response times, "verified" reviews). All removed.
- **Bookings could oversell the last seat.** The check and the insert are now one
  Postgres transaction, proved with four parallel requests.
- **Every unknown URL answered HTTP 200.** Real 404s now, without losing the branded
  page.
- **Translations could render blank** when one locale was left empty; blank now falls
  back to English, and the admin no longer stores blanks.
- **No security headers, no CSP, no tests.** All three now exist, with the CSP
  verified on production and 42 automated checks passing.

## 2. Findings and fixes, prioritised

| # | Severity | Finding | Status |
| --- | --- | --- | --- |
| C1 | Critical | Any session counted as an admin; mutations ran with the service-role key | Fixed, verified |
| H1 | High | Capacity checked and written in two statements; two requests could take the last seat | Fixed, concurrency test |
| H2 | High | No rate limit on the public forms | Fixed, database-backed |
| H3 | High | Copy claimed licences, insurance, a 24/7 line, a hold period, response times, verified reviews | Fixed, 22 strings, four locales |
| M1 | Medium | Unknown paths returned HTTP 200 (soft 404) | Fixed, verified |
| M2 | Medium | Admin lists pulled whole tables | Bounded at 200 rows |
| M3 | Medium | A blank translation rendered a blank page | Fixed, verified |
| M4 | Medium | Guides had two sources and the fallback could bypass consent | Fixed |
| M5 | Medium | Hotel pages showed 3 of 10 photos, no captions | Fixed |
| M6 | Medium | Stock photographs of other countries presented as the operator's trips | Replaced with local illustrations |
| L1 | Low | No social image; the only candidate was an SVG | Fixed, raster OG image |
| L2 | Low | Three `h1` elements on the home page | Fixed, now measured |
| L3 | Low | No baseline security headers | Fixed |
| - | - | No Content-Security-Policy | Fixed, nonce-based, verified |
| - | - | No automated tests | 35 unit + 8 browser tests |
| - | - | CI workflow | **Blocked**: GitHub token lacks `workflow` scope |

Full detail with evidence and files: `CODE_AUDIT.md`.

## 3. Changed files (this pass)

Application: `src/lib/pricing.ts`, `src/lib/utils.ts`, `src/lib/data.ts`,
`src/lib/images.ts`, `src/lib/validation.ts`, `src/lib/types.ts`,
`src/actions/admin.ts`, `src/actions/public.ts`, `src/middleware.ts`,
`next.config.ts`, `src/components/admin/{collection,mfa-panel,admin-nav}.tsx`,
`src/components/forms/{booking,contact}-form.tsx`,
`src/components/home/{hero-carousel,reviews-carousel}.tsx`,
`src/components/trips/{trip-trust,trip-terms}.tsx`,
`src/components/ui/field.tsx`, `src/app/[locale]/layout.tsx`,
`src/app/[locale]/page.tsx`, the trip, hotel, admin and catch-all pages,
`src/app/[locale]/admin/security/page.tsx`.

Assets: `public/photos/*.svg` (20 illustrations), `public/photos/og-card.png`,
`scripts/illustrations.py`.

Data: `supabase/migrations/20261227_{trip_guide_links,accommodation_type,gallery_captions,photo_captions_i18n,capacity_and_rate_limit}.sql`,
`supabase/seed-photos-demo.sql`.

Copy and messages: `scripts/i18n/{home,pages,common,admin}.mjs` and the four
generated message files.

Tooling and docs: `scripts/{smoke,check-copy,check-i18n}.mjs`,
`tests/{pricing,utils,validation}.test.ts`, `tests/e2e/{site,forms}.spec.ts`,
`vitest.config.ts`, `playwright.config.ts`, `package.json`, `package-lock.json`,
and the documents listed at the end.

## 4. Architecture decisions worth knowing

- **The database is the authority for capacity and rate limiting.** Both live in
  Postgres functions (`reserve_booking`, `take_rate_limit`) because a serverless
  process cannot hold a lock or a counter that means anything across instances.
- **The guides table is the single source for who meets the guest.** The trip's
  free-text guide fields survive only as a fallback for trips with no linked guide,
  and a guide without `permission_granted` publishes no name and no portrait.
- **Nothing is invented.** Every unset field is hidden and the visitor gets an
  inquiry route instead. This is why the demo looks incomplete in places: those are
  the owner's gaps, not the build's.
- **Statuses are real, not cosmetic.** Loading boundaries are scoped so `notFound()`
  can produce a 404; that is why only the admin area keeps a loading skeleton.
- **CSP with a per-request nonce**, `strict-dynamic` for Next's injected scripts,
  `style-src` still allowing inline because the layout sets CSS custom properties.
- **Illustrations instead of stock photography**, in the site palette, with no
  identifiable people. They are placeholders and are labelled as such in the docs.

## 5. Measured performance

| Page | TTFB | Total | HTML |
| --- | --- | --- | --- |
| `/en` | 0.85 s | 0.94 s | ~126 KB |
| `/en/trips/marsa-snorkel-1` | 1.00 s | 1.10 s | ~136 KB |
| `/en/hotels/marsa-resort-1` | 0.47 s | 0.48 s | ~89 KB |

Whole image set: 20 SVGs, 53 KB. No third-party image host, no web font request, no
client-side data fetching on public pages. The largest remaining cost is the message
catalogue serialised to the client and the RSC payload repeating the row; both are
written up with the fix in `PERFORMANCE.md`.

**Untested:** real-user Core Web Vitals and Lighthouse scores. The numbers above are
server timings from one vantage point, not field data.

## 6. Test and build results

| Check | Result |
| --- | --- |
| `npm run typecheck` (tsc --noEmit) | clean |
| `npm run lint` (next lint) | no warnings or errors |
| `npm test` (Vitest) | 35 tests, 35 passed |
| `npm run test:e2e` (Playwright, against production) | 8 tests, 8 passed |
| `npm run smoke` (21 checks against production) | all pass |
| `npm run check:copy` | clean |
| `npm run i18n:check` | 566 keys x 4 locales |
| Vercel production build | green, `d43e7f1`, READY |

Browser tests cover: one `h1` per page, the language switch, the gallery opening and
closing by keyboard, empty-submit errors on the booking, contact and newsletter forms, the
admin login rejecting bad credentials, the admin gate redirecting, and a real 404
with the branded page. The gallery test is also the proof that React hydrates under the CSP.

**Untested:** the admin screens behind the login (no admin credentials available to
this environment), the two-factor enrolment flow end to end, and any email delivery.

## 7. Migrations to run

Applied already to the project database; listed for a rebuild:

```
20261224_admin_authorization.sql
20261225_trip_trust_fields.sql
20261227_accommodation_type.sql
20261227_booking_rules_and_settings.sql
20261227_trip_guide_links.sql
20261227_gallery_captions.sql
20261227_photo_captions_i18n.sql
20261227_capacity_and_rate_limit.sql
```

All additive: new columns with defaults, new functions, one new table
(`rate_limit_hits`) with RLS on and no policies. No column dropped, no row rewritten.
Seed files: `seed.sql`, `seed-trust-demo.sql`, `seed-booking-rules-demo.sql`,
`seed-guides-demo.sql`, `seed-faq-demo.sql`, `seed-photos-demo.sql`.

## 8. Missing owner inputs, per listing

**Every trip (six):** real guide name, photo, languages and note; meeting point name,
photo and map link; late-arrival note; written guarantee; at least ten authentic
photos with captions.

**Site wide:** licence number, emergency number and whether it is 24/7, real social
URLs, confirmed cancellation and weather policies, the registered Arabic legal name,
and the WhatsApp question screenshots for the FAQ.

**Access:** a working company admin account for the owner (the credentials in the
vault were rejected; a new account was said to be in hand).

**Decision:** whether an Arabic locale is wanted - the site currently ships en, it,
pl, de.

## 9. Unresolved risks

1. **Two-factor is available but not enforced.** A stolen password still signs in
   until the owner enrols at Admin > Security.
2. **No CI.** The workflow is written and parked; the GitHub token cannot create
   files under `.github/workflows` without the `workflow` scope. Until then the
   checks above are run by hand.
3. **Demo content is live.** Six trips carry demo guide, capacity, payment and policy
   values. They are flagged Required in the admin and listed above.
4. **Illustrations are placeholders.** They will not pass for photography in front of
   a client who expects his own photos.
5. **Email delivery is unverified.** Booking and contact notifications depend on the
   configured provider; no test message was sent or received.
6. **Booking status workflow is minimal.** A booking can be marked pending, confirmed
   or cancelled; there is no deposit collection, no invoice and no calendar sync.

## 10. Production readiness verdict

**Demo-ready: yes.** The site is live, fast, honest about what it does not know, and
every check in section 6 passes against the deployed build.

**Launch-ready for real bookings: no, and not because of code.** Three things gate it:
the owner's content (photographs, guide consent, policies, licence and emergency
details), a working admin account for him, and the decision to enforce two-factor
before he starts taking real guest data. When those land, the remaining engineering
work is small and listed in section 9.

## 11. Documents

`ARCHITECTURE.md`, `BUSINESS_REQUIREMENTS.md`, `CODE_AUDIT.md`, `SECURITY.md`,
`PERFORMANCE.md`, `TESTING.md`, `DEPLOYMENT.md`, `CHANGELOG.md`, `AGENTS.md`,
`IMAGE_SOURCES.md`, and this report.

## Generated stand-in images (must be replaced before launch)

- Property cards and detail pages use generated images: an exterior, a room and a shared space per property, eighteen in total. They are stand-ins; the owner has no property photographs yet.
- Trip galleries are filled to ten images each with generated stand-ins. The owner's real photographs stay first in every gallery; the generated ones follow.
- Guide portraits are generated stand-ins for six placeholder people in the demo data. Each guide needs a real photograph and written consent before launch.
- Every generated image carries alt text in all four locales saying it is illustrative, and every image field is flagged REQUIRED in the admin.
