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

### M2 Admin lists read whole tables | open

`src/lib/data.ts` selects every row of the entity tables for the admin lists.
Fine at six trips; it will not be at a thousand. Pagination and explicit column
lists belong there before the catalogue grows.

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
- **L3** `next.config.ts` disables image optimisation globally. Correct for the
  current remote sources, worth revisiting if real photography lands.

## Not defects, recorded so they are not re-opened

- `src/app/[locale]` is present in this repository. Nothing needs recovering
  from the ZIP the brief mentions.
- `i18n:check` prints "same-as-en" notes for brand names and one shared label.
  That is intended: brand names do not translate.
