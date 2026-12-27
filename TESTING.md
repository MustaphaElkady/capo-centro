# Testing | Desert Soul

There is no automated test suite yet. This document records exactly what has been
verified, how it was verified, and what a test suite has to cover first. Nothing
here is aspirational: if a check is described as done, it was run against the live
site or the live database on the date given.

## What is verified on every change

Every branch is pushed to its own preview deployment before it reaches `main`.
Because `eslint.ignoreDuringBuilds` and `typescript.ignoreBuildErrors` are both
false, a green Vercel build means the production build compiled, typechecked and
linted. That is the current safety net, and it is the reason a red preview is never
merged.

What a green build does **not** prove: that a page renders. A client/server
boundary mistake compiles and then throws at request time. So after any change that
touches a server component boundary, the built page is fetched and inspected, not
assumed.

## Checks run by hand on 2026-12-27

| Area | Check | Result |
| --- | --- | --- |
| Routing | `/en`, `/it/trips`, `/de/faq`, `/pl/hotels/...` return 200 | pass |
| Not found | `/en/this-does-not-exist`, `/en/trips/nope`, `/en/hotels/nope`, `/en/blog/nope`, `/en/destinations/nope` return **404** with the branded page | pass |
| Admin gate | `/en/admin` redirects (307) to the login page without a session | pass |
| Admin gate | a signed-in non-admin is refused by `requireAdmin()`, a real admin reaches every admin screen | pass |
| Quotes | the server recomputes the price from the row, the guests and the child percentage | pass |
| Guides | a linked guide with permission publishes name, portrait and languages; without permission, no name and no portrait | pass |
| Photos | 10 images and 10 captions per trip and per hotel; no `http` image URLs left in the database | pass |
| Alt text | `/de` and `/pl` pages carry German and Polish captions, `/en` English, `/it` Italian | pass |
| i18n fallback | removing the Italian FAQ question, then blanking it, both fall back to English; the Italian text was restored afterwards | pass |
| Duration | `hurghada-diving-1` shows "8 h 30 min" derived from 08:00 and 16:30 | pass |
| Copy claims | no licence, insurance, 24/7, hold or response-time claim remains in the shipped messages | pass |
| SEO | `og:image` is a 1200×630 PNG, `twitter:card` present, JSON-LD present, one `h1` per page, canonical and hreflang alternates | pass |
| Accessibility | skip link, labelled controls, `role="alert"` on field errors, gallery dialog with `aria-modal` and Escape | pass (by inspection) |

The database was checked directly with `psql` for the row counts quoted above
(trips 6 / 60 images / 60 captions, hotels 6 / 60 / 60) and for the absence of
`http` image URLs in `trips`, `hotels`, `destinations`, `transfer_vehicles` and
`blog_posts`.

## What the suite has to cover first

1. **Quote calculation** - unit tests over `src/lib/pricing.ts`: child percentage,
   deposit, rounding, zero and missing values, and the boundary at capacity.
2. **Duration derivation** - `durationMinutesFromTimes` across normal, missing,
   malformed and after-midnight times.
3. **i18n fallback** - `text`, `list`, `facts`, `itinerary` and `captionsFor` with
   a present locale, a blank string, a missing key and an empty array.
4. **Validation** - the Zod schemas accept a good payload and reject a bad one for
   each admin table.
5. **Admin authorization** - `requireAdmin()` refuses an anonymous caller, a plain
   signed-in user and a non-admin; accepts a member of `public.admins`.
6. **Routing** - a smoke test that every locale renders the home, list, detail, FAQ
   and contact pages, and that an unknown path answers 404.
7. **Copy guard** - a test that fails when a banned claim (licence, insured, 24/7
   outside the settings-driven label, "within X hours") appears in the message
   files.

## Automated tests, 2026-12-27

There is now a Vitest suite: 35 tests across pricing, dates, the i18n fallback,
captions and the Zod schemas. It runs locally:

```
npm test        # vitest run
```

Last run: **35 passed, 0 failed** (3 files, 591 ms), on a clean `npm ci` in a
shallow clone. `npx tsc --noEmit` and `npx next lint` also pass on the same tree.

Three tests failed on the first run and each one was worth having:

- `facts()` returned an empty object instead of falling back to English. That was
  a real gap in the fallback: `isBlank` did not treat `{}` as blank. Fixed in
  `src/lib/utils.ts`.
- Two expectations were wrong, not the code: a fully prepaid quote reports its
  balance as `null` (nothing left to pay later), and `durationMinutesFromTimes`
  accepts `8.30` as well as `08:30`.

A copy guard also runs without a test runner: `node scripts/check-copy.mjs`
fails when a message file contains a claim the site cannot back (a licence, an
insurance cover, a hold period, a response time). It passes today.

### Why npm ci failed before and works now

`npm ci` hung in the deep `/workspace` tree with near-zero CPU. In a shallow
clone (`/tmp/ci`) the same command installs 407 packages in about ten seconds
with `--cache /tmp/npmcache`. So the earlier note in this file about the sandbox
being unable to install was a path-depth problem, not the network, and the local
commands above are now the first line of verification rather than the Vercel build.

## How to run the checks that exist

```
npm run i18n:build     # regenerate messages from scripts/i18n/*.mjs
npm run i18n:check     # every key present in all four locales
npm run typecheck      # tsc --noEmit
npm run lint           # next lint
npm run build          # production build, typecheck and lint included
```

Install with `npm ci --no-audit --no-fund` in a shallow directory. The Vercel build
remains the verification of record for what actually ships, because it builds the
real deployment; the local commands are what catch a problem before the push.

## Browser tests, 2026-12-27

Playwright runs against the deployed site rather than a local server, because the
thing worth testing is the real build with its CSP, its middleware and its data.
Five tests, all passing against production (10.6 s):

| Test | What it proves |
| --- | --- |
| Home and language switch | one `h1`, and `/it` really serves `lang="it"` |
| Trip gallery | opens on click, moves with ArrowRight, closes on Escape |
| Booking form | an empty submit surfaces an announced error, not a silent failure |
| Admin gate | an anonymous visitor is sent to `/admin/login` |
| Unknown path | the response is a real 404 and the branded page renders |

The gallery test is also the proof that React hydrates under the new
Content-Security-Policy: opening the dialog is a click handler, so a blocked script
would fail it.

```
npx playwright install chromium   # once
npm run test:e2e                  # PLAYWRIGHT_BASE_URL to point elsewhere
```

Playwright is a devDependency and its browser download is cached in the sandbox, so
this runs in a shallow clone the same way the unit tests do.
