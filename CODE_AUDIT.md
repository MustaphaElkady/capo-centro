# Code audit | Capo Centro

Baseline: main at 66eeb0a, 2026-12-27. Next.js 15.5.31, React 19, TypeScript,
Tailwind, next-intl, Supabase, Zod, React Hook Form. Four locales (en, it, pl,
de). Baseline checks: `npm run i18n:build` and `npm run i18n:check` pass (476
keys x 4 locales). `typecheck`, `lint` and `build` run on Vercel for every
preview, and the production build is green at the time of writing. The sandbox
used for this audit cannot complete `npm ci`, so the local commands are covered
by the Vercel build rather than locally; that is recorded as a limitation, not
a pass.

## Critical

### C1 Admin authorization trusted a session | fixed

- **Evidence.** `src/lib/admin-guard.ts` `getAdminUser()` returned any user with
  a valid Supabase session, and `requireAdmin()` in `src/actions/admin.ts`
  checked only `supabase.auth.getUser()`. Mutations then ran through
  `createAdminClient()`, which uses the service-role key when present and so
  bypasses row-level security. `src/app/api/admin/record/route.ts` used the same
  check to read any record of any entity table.
- **Impact.** Any account that could be created or signed in - not just the one
  row in `public.admins` - could open the admin area, read any record, create,
  edit or delete trips, hotels, vehicles and posts, and change booking status.
  With the service-role key set in production this bypassed RLS entirely.
- **Fix.** `getAdminUser()` now calls the existing `is_admin(auth user id)`
  function, which is `SECURITY DEFINER` over `public.admins`, so a session alone
  is no longer enough. `src/actions/admin.ts` reuses it, which also covers the
  admin API route, and `signIn` closes a non-admin session straight away instead
  of sending it to `/admin`.
- **Verification.** See TESTING.md for the temporary admin test: a real admin
  reaches every admin screen, and an authenticated non-admin is refused by the
  same code path.

## High

### H1 Capacity is not reserved atomically | open

- **Evidence.** `createBooking` in `src/actions/public.ts` validates guest
  counts against the trip rules and then inserts the booking. Nothing locks the
  trip or counts existing bookings for the date.
- **Impact.** Two simultaneous bookings can both pass validation, so a trip can
  be oversold. Today bookings are requests awaiting confirmation, which softens
  it, but the brief asks for atomic capacity handling.
- **Planned fix.** A Postgres function that checks capacity and inserts in one
  statement under a row lock, called from the action, with an idempotency key
  from the form. Additive migration, no data rewrite.

### H2 No rate limiting or spam protection on public writes | open

- **Evidence.** `createBooking`, `sendContactMessage` and `subscribeToNewsletter`
  accept any number of submissions from any client.
- **Impact.** Booking and contact tables can be flooded, and the notification
  email can be used as a relay.
- **Planned fix.** A per-IP token bucket in Postgres, checked in the actions, plus
  a honeypot field on the public forms.

## Medium

### M1 Committed `.env.production` pointed at the real project with a dead key | fixed

`.env.production` is committed with the production Supabase URL and a
publishable key that the auth endpoint rejects with "Invalid API key", so a
fresh clone built against the real project URL with a key that fails and the app
silently fell back to seed content. Production was unaffected because Vercel's
environment variables take precedence.

Fixed: the file is removed from the repository and gitignored, and the variable
names it carried are documented in DEPLOYMENT.md without values.

### M2 Admin lists read whole tables | bounded

`src/lib/data.ts` selected every row of the entity tables for the admin lists.
Fine at six trips; it will not be at a thousand. Bookings, contact messages and
subscribers now cap at `ADMIN_LIST_LIMIT` (200) rows. Real pagination and explicit
column lists are still the follow-up before the catalogue grows.

### M3 Demo content is live | flagged

Six trips carry demo guide, meeting-point, capacity, payment and policy values
from `supabase/seed-trust-demo.sql` and `supabase/seed-booking-rules-demo.sql`.
They are marked Required in the admin and listed in BUSINESS_REQUIREMENTS.md.
Nothing official is invented: the license number and emergency line stay empty.

## Low

- **L1** The middleware admin guard only checks for the presence of an auth
  cookie. That is intentional and documented in the file; the authoritative
  check now runs in every admin surface.
- **L2** Dummy contact details were removed in stage 1; the remaining social URLs
  are still placeholders and are on the owner's list.
- **L3** `next.config.ts` disables image optimisation globally. That was correct for
  the old remote sources and is still correct now: the demo ships 20 local SVGs, and
  the owner's own photographs will arrive already sized from Supabase Storage. If he
  ever uploads full-resolution originals instead, revisit this.

## Not defects, recorded so they are not re-opened

- `src/app/[locale]` is present in this repository. Nothing needs recovering
  from the ZIP the brief mentions.
- `i18n:check` prints "same-as-en" notes for brand names and one shared label.
  That is intended: brand names do not translate.

## Second pass, 2026-12-27 (evening)

Same baseline plus everything merged to `main` up to `f275cf2`. Every finding below
was reproduced on the live site or the live database before it was fixed, and
re-checked after.

### High

#### H3 Copy claimed things the site cannot back | fixed

- **Evidence.** Shipped messages promised "Licensed boats, insured transport and a
  24/7 emergency line", "Licensed Guides", "Egyptologist guides and PADI
  instructors", "We hold the room for 24 hours while we confirm the rate", "Average
  reply time: 3 hours", "Our boats and vehicles are insured", "All three airports
  are covered daily, 24 hours" and a "Verified booking" badge on every review. None
  of these is driven by a setting or by the owner's own words; the review rows have
  no verified flag at all.
- **Impact.** A licence, an insurance cover, an emergency line, a hold period or a
  response time that does not exist is a misleading commercial claim, and the kind
  of thing a guest quotes back after a problem.
- **Fix.** 22 strings rewritten in all four locales, the review badge removed with
  its message key, and what remains describes only what the flow does (no
  prepayment, we confirm availability, write to us on WhatsApp). The settings-driven
  24/7 label stays, because it only appears when the owner ticks the box.
- **Files.** `scripts/i18n/home.mjs`, `scripts/i18n/pages.mjs`,
  `scripts/i18n/common.mjs`, `src/components/home/reviews-carousel.tsx`.

### Medium

#### M1 Unknown paths answered HTTP 200 | fixed

- **Evidence.** `/en/this-does-not-exist` returned 200 with the branded 404 body,
  and so did a missing trip, hotel, blog or destination slug.
- **Cause.** A `loading.tsx` opens a Suspense boundary; the shell flushes before the
  page throws `notFound()`, so the status is fixed at 200. A loading file in a
  segment also covers its child routes, so `trips/loading.tsx` alone made
  `/trips/nope` a 200.
- **Fix.** Loading boundaries scoped to the admin area only, `force-dynamic` on the
  catch-all. Verified: all five unknown paths answer 404 with the branded page.
- **Cost.** `/trips`, `/hotels` and `/blog` no longer show a loading skeleton.

#### M2 A blank translation rendered a blank page | fixed

- **Evidence.** The admin form edits every locale at once, so an untouched language
  was saved as `""`. `text()` used `value[locale] ?? value.en`, and `""` is not
  nullish, so the visitor saw nothing.
- **Fix.** `text`, `list`, `facts`, `itinerary` treat blank as missing, and the
  admin save strips blank locales. Verified by blanking and deleting the Italian
  question on an approved FAQ: both fell back to English, then the Italian text was
  restored.

#### M3 Guides had two sources, and the fallback could bypass consent | fixed

- **Evidence.** A trip carried both `guide_id` and free-text `guide_name`,
  `guide_photo_url`, `guide_languages`. The render preferred the record only when
  `permission_granted` was true and otherwise fell back to the free text, which
  could publish a name the guide never agreed to.
- **Fix.** The guides list is the single source once a guide is linked; the
  free-text fields are a fallback for trips with no linked guide, are optional in
  the admin, and carry a hint that says so.

#### M4 Hotel pages showed three photos and no captions | fixed

- **Evidence.** `/en/hotels/<slug>` rendered `images[0..2]` with `alt="name 2"`,
  while the row held ten images and ten captions.
- **Fix.** The hotel page uses the same gallery component as trips, with per-language
  captions.

#### M5 Captions were one language for all four locales | fixed

- **Fix.** Additive migration `20261227_photo_captions_i18n.sql` adds
  `images_alt_i18n` to `trips` and `hotels`; the gallery reads the visitor's
  language, then English, then the generated alt. Seeded for all 120 captions.

### Low

#### L1 No social image, and the only candidate was an SVG | fixed

Social platforms do not render SVG previews, and no `og:image` was emitted at all.
A 1200x630 PNG now ships with `og:image`, `og:image:width/height` and a Twitter
card.

#### L2 Three `h1` elements on the home page | fixed

The hero carousel rendered an `h1` per slide. Only the first slide is a heading
now; the rest keep the same styling.

#### L3 No baseline security headers | fixed

`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and
`Permissions-Policy` are set in `next.config.ts`. A nonce-based CSP is still open
and is recorded in SECURITY.md rather than half-implemented.

### Still open

- **H1 atomic capacity** - fixed: `reserve_booking()` checks and inserts in one
  transaction; four parallel full-capacity requests produced exactly one booking.
- **H2 rate limiting** - fixed: a database-backed limiter caps the booking, contact
  and newsletter forms per client address (6/5/3 per hour), verified by calling the
  function directly.
- **CI workflow** - written, parked at `/workspace/pending/ci.yml`, because the
  GitHub token cannot create files under `.github/workflows` without the `workflow`
  scope.
- **Automated tests** - a Vitest suite now covers pricing, dates, the i18n fallback and the schemas (35 tests, all passing); route-level and browser coverage is still missing and is listed in TESTING.md.
