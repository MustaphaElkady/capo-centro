# Deployment | Capo Centro

## Environments

| Environment | Where | Database | Notes |
| --- | --- | --- | --- |
| Local | `npm run dev` | none needed | Without Supabase variables the app serves the bundled seed content, so the UI is reviewable with no setup. |
| Preview | every branch pushed to GitHub | same Supabase project | Vercel builds each branch and runs `next build`, which also type checks and lints. Preview URLs sit behind Vercel deployment protection. |
| Production | `main` | Supabase project `xlkvwklcjnpfgbxcwclb` | Promoted automatically from `main`. |

## Environment variables

Set in the Vercel project settings. **No environment file is committed.**
`.env.production` was removed from the repository on 2026-12-27 and is now
gitignored; the values below are names only.

| Variable | Scope | Required | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | public | yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | yes | Publishable key; RLS protects the data |
| `SUPABASE_SERVICE_ROLE_KEY` | server only | yes in production | Admin mutations. Never expose it to the browser and never commit it. |
| `NEXT_PUBLIC_SITE_URL` | public | recommended | Canonical site URL for metadata, sitemap and hreflang |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | public | optional | Overrides the owner-confirmed number in `src/lib/site.ts` |
| `RESEND_API_KEY` | server only | optional | Enables the notification email on bookings and contact messages |
| `RESEND_FROM_EMAIL` | server only | optional | Sender for those notifications |
| `NOTIFICATION_EMAIL` | server only | optional | Where notifications are delivered (default `info@capocentro.com`) |

Without the two public Supabase variables the app runs in demo mode on seed
content, and the admin screens are read-only. That is the fallback a fresh clone
sees.

## Database migrations

Apply in filename order from `supabase/migrations/` with `psql` against the
session pooler URI, or paste into the Supabase SQL editor:

1. `20261224_admin_authorization.sql`
2. `20261225_trip_trust_fields.sql`
3. `20261227_booking_rules_and_settings.sql`

Every file is additive and safe to run twice. Demo content lives outside the
migrations, in `supabase/seed-trust-demo.sql` and
`supabase/seed-booking-rules-demo.sql`, and both only write NULL columns.

Rollback for an additive migration is a deliberate, reviewed drop of the added
columns or tables. There is no automated down migration, because dropping a
column would destroy any content the owner has since entered.

## Backups and recovery

- Supabase takes daily automated backups on the paid plan; check the plan's
  retention before relying on them for point-in-time recovery.
- Before any content-heavy change, take a manual backup:
  `pg_dump "$DATABASE_URL" -Fc -f capo-centro-$(date +%F).dump`.
- Vercel keeps every deployment; rolling back production is "promote the
  previous deployment", which needs no database change because migrations are
  additive.

## Monitoring

- Vercel deployment status and build logs are the first place to look.
- Supabase logs cover auth, Postgres and edge functions.
- No error tracker is wired yet. Adding Sentry or equivalent is on the open list
  in CODE_AUDIT.md.

## Continuous integration

The CI workflow is versioned at `ci/ci.yml`. It belongs at `.github/workflows/ci.yml`
and cannot be pushed there yet: the GitHub token used during the build has no
`workflow` scope, so GitHub rejects files under `.github/workflows/`.

To switch it on: add the `workflow` scope to the token (or paste the file into
`.github/workflows/ci.yml` in the GitHub UI), delete `ci/ci.yml`, and set the
repository variable `SMOKE_BASE_URL` to the deployed URL, for example
`https://capo-centro.vercel.app`.

It runs two jobs. `verify` regenerates the messages and fails if they are stale,
checks that every key exists in all four locales, runs the copy guard, the Vitest
suite, typecheck, lint and the production build. `smoke` runs on pushes, installs
Chromium, runs the Playwright suite against the deployment URL, then the 21-check
smoke test. Every one of those commands passes today when run by hand; see
`TESTING.md` for the results.
