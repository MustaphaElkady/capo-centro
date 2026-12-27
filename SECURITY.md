# Security | Capo Centro

What protects the site today, what it does not, and what has to happen before the
owner takes real bookings. Written from the code and the live database on
2026-12-27; anything not verified here is marked as unverified.

## Identity and access

- **One admin surface, one check.** `/admin/*` is guarded in three places: the
  edge middleware rejects a request with no Supabase auth cookie, the admin layout
  calls `auth.getUser()` and then `is_admin()`, and every server action calls
  `requireAdmin()` again. The edge check is a fast guard only; it is never the
  authority.
- **Admin membership is a table.** `public.admins` holds the user ids that may
  administer the site. `is_admin()` is `SECURITY DEFINER` over that table, so a
  session alone never grants admin. Today the table has one row.
- **Server actions re-check.** `src/actions/admin.ts` validates every payload with
  Zod before it reaches the database, and refuses when `requireAdmin()` fails,
  whatever the caller claims.
- **Sign-in hardening.** A successful sign-in by a non-admin closes the session
  immediately instead of leaving it open on `/admin`, and the login form shows a
  neutral failure message.

## Data access

- **Row level security is on for all 15 public tables** (verified against
  `pg_tables` on 2026-12-27), with one to two policies per table: public read only
  for published content, admin-only writes, and insert-only policies for
  `bookings`, `contact_messages` and `newsletter_subscribers`.
- **The service-role key never reaches the browser.** It is read only in
  `createAdminClient()` on the server. The anon key is the only key exposed.
- **Secrets live in Vercel environment variables**, not in the repository.
  `.env.production` was removed from the repository in the brand-rename change.
- **Public reads are narrowed in the query, not only in RLS.** Guides are read
  through `getPublishedGuides()`, which filters `permission_granted = true`, and
  the trip page refuses to publish a name or portrait for a linked guide without
  that flag.

## Input handling

- Every mutation parses its payload with Zod (`src/lib/validation.ts`): lengths,
  enums, numbers with bounds, URLs, and locale keys. Unknown keys are stripped.
- Forms are React Hook Form on the client, but the server never trusts the client
  value: prices, availability and the quote are recomputed on the server.
- Uploads go to the Supabase `media` bucket from the admin UI; the bucket is
  public-read by design (it holds site photography) and write access requires an
  admin session.

## Transport and headers

- HSTS with `includeSubDomains; preload` is served by Vercel.
- The site now sets `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`,
  `Referrer-Policy: strict-origin-when-cross-origin` and a restrictive
  `Permissions-Policy`.
- **No Content-Security-Policy yet.** Next injects inline bootstrap scripts, so a
  CSP needs nonce plumbing through middleware. Half a CSP breaks the site
  silently, so it is not shipped here; it is the first item under "next steps".

## Known gaps

| Gap | Impact | Next step |
| --- | --- | --- |
| No rate limiting on the public forms (`bookings`, `contact`, `newsletter`) | A bot can fill the owner's inbox and the bookings table | Add a per-IP limit at the edge or in a server action, and a honeypot field |
| Capacity is not reserved atomically | Two guests can book the last place on the same departure | Move the check and the insert into one transaction or a Postgres function |
| No CSP | A future injection has more room than it needs | Nonce-based CSP through middleware, tested against the built pages |
| Admin accounts have no second factor | A stolen password is enough | Enable MFA in Supabase Auth and require it for `public.admins` members |
| Contact details in the repo history | Old demo values may be quoted by a search engine | Rotate anything real that was ever committed; the repo is private today |

## Reporting

Security questions about this site go to the owner's contact address once it is
confirmed in the settings screen. Nothing in this document should be read as a
guarantee: it describes what the code does today.
