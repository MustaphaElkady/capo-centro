# Desert Soul Tours & Properties

A four-language Egypt tourism site: Next.js 15 (App Router, TypeScript, Server Components and
Server Actions), Supabase (Postgres, Auth, Storage) and Vercel.

- **Locales:** `en` (default), `it`, `pl`, `de` — all LTR.
- **Brand:** the approved DS monogram with the DESERT SOUL wordmark and the TOURS & PROPERTIES
  descriptor, in the header and the footer. See `BRAND_GUIDE.md`.
- **Palette:** Petrol Green `#063D40`, Sand Gold `#F4DCAE`, Ivory `#FCF9F1`, plus Stone
  `#405461` for secondary copy and Lagoon `#006D70` for links and the focus ring. Gold on
  petrol, petrol on ivory; never gold text on white.
- **Fonts:** Fraunces (headings) and Inter (body and the wordmark), loaded with
  `next/font/google` including the `latin-ext` subset so Polish and German diacritics render
  correctly.

---

## 1. Requirements

- Node.js 20 or newer
- A Supabase project (free tier is enough)
- Optional: a Resend account for booking/contact notification emails

## 2. Local setup

```bash
git clone <your-repo> capo-centro
cd capo-centro
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000 → redirects to /en
```

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | yes | Supabase → Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | yes | Supabase → Project Settings → API → anon public key |
| `SUPABASE_SERVICE_ROLE_KEY` | recommended | Server-only. Used by admin mutations and uploads; never exposed to the browser |
| `RESEND_API_KEY` | no | When unset, notification emails are skipped silently and everything else works |
| `RESEND_FROM_EMAIL` | no | Verified sender for Resend |
| `NOTIFICATION_EMAIL` | no | Where booking/contact notifications go |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | yes | Drives every WhatsApp button, e.g. `+201234567890` |
| `NEXT_PUBLIC_SITE_URL` | yes | Canonical URL, used for hreflang, sitemap and Open Graph |

> **Demo mode.** If `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` are missing the
> app serves the bundled seed content from `src/lib/seed-data.ts` so the design can be reviewed
> without a database. Forms refuse to save in that state and say so. Set the keys before going live.

## 3. Database

1. Open the Supabase SQL editor.
2. Run `supabase/schema.sql` (tables, enums, indexes, RLS policies, and the public `media` Storage bucket).
3. Run `supabase/seed.sql` (3 destinations, 6 trips, 6 hotels, 3 transfer vehicles, 5 blog posts, 6 reviews — every `*_i18n` column carries all four languages).

Both files are idempotent enough to re-run: `schema.sql` uses `if not exists` / `drop policy if exists`,
and `seed.sql` truncates the content tables first.

### Creating the first admin user

Admin access is Supabase Auth (email + password). There is no public sign-up, so create the user by hand:

1. Supabase → **Authentication → Users → Add user** → *Create new user*.
2. Enter the email and password, and tick **Auto Confirm User**.
3. Sign in at `https://your-domain.com/en/admin/login`.

Every authenticated user can read and write through RLS. Keep the project's sign-up disabled
(**Authentication → Providers → Email → Disable sign-ups**) so only users you create exist.

## 4. Deploying to Vercel

1. Push the repository to GitHub.
2. Vercel → **Add New → Project** → import the repo. The framework is detected as Next.js; no build tweaks needed (`npm run build`).
3. Add every variable from `.env.example` under **Settings → Environment Variables** (Production, Preview and Development).
4. Deploy. `NEXT_PUBLIC_SITE_URL` should be the final custom domain, so set it before the first production deploy or redeploy after changing it.

## 5. Custom domain via Cloudflare DNS

1. Add the domain in Vercel → **Settings → Domains** and copy the records Vercel shows.
2. In Cloudflare → **DNS**, create:
   - `A  @  76.76.21.21` (or the value Vercel shows), **Proxy status: Proxied** (orange cloud) is fine.
   - `CNAME  www  cname.vercel-dns.com`, proxied.
3. Cloudflare → **SSL/TLS → Overview** → set the mode to **Full (strict)**.
4. Cloudflare → **SSL/TLS → Edge Certificates** → enable **Always Use HTTPS**.
5. Back in Vercel, wait for the domain to show *Valid Configuration*.

If you see a redirect loop, the usual cause is Cloudflare set to *Flexible* while Vercel already
serves HTTPS — switch it to *Full (strict)*.

## 6. Internationalisation

- Routing: `src/i18n/routing.ts` (locales, default locale) and `src/middleware.ts`.
- Messages: `src/messages/{en,it,pl,de}.json`. **All four files share the same 400+ keys.**
  They are generated from a single source (`scripts/i18n/*.mjs`) so a locale can never drift:

  ```bash
  npm run i18n:build   # regenerate the five JSON files
  npm run i18n:check   # verify key parity and that no locale falls back to English
  ```

- Adding a locale: add it to `src/i18n/routing.ts` and to `scripts/i18n/t.mjs` (every tuple gains a
  value), then re-run `npm run i18n:build`.
- Canonical + `hreflang` alternates are emitted per page; `src/app/sitemap.ts` covers all four locales.

## 7. Content, images and screenshots

- Content lives in Supabase; the admin at `/[locale]/admin` manages bookings, trips, hotels,
  transfers and blog posts (full CRUD, five-language fields, image upload to the `media` bucket),
  and reads contact messages and newsletter subscribers.
- Photography is hot-linked from Wikimedia Commons under free licences. Author, licence and file
  page for every image are listed in `IMAGE_SOURCES.md`; the URL map is `src/lib/images.ts`.
  Replace them with your own photography by uploading to Supabase Storage and pasting the URL.
- `screenshots/` holds the review captures (route × locale × width) and `screenshots/index.md` says what each one shows.

## 8. Project structure

```
src/
  app/
    [locale]/            pages: home, trips, hotels, transfers, destinations, blog, contact, faq, privacy, admin
    api/admin/record/    authenticated single-record fetch used by the admin editor
    sitemap.ts robots.ts
  actions/               server actions: bookings, contact, newsletter, auth, admin CRUD
  components/            ui primitives, layout, home, trips, hotels, blog, admin
  i18n/                  routing, navigation, request config
  lib/                   supabase clients, data layer, types, validation, email, utils
  messages/              en, it, pl, de JSON
supabase/
  schema.sql seed.sql
scripts/                 message + seed generators, image fetcher, screenshot runner
```

## 9. Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (TypeScript + ESLint must pass) |
| `npm run start` | Serve the production build |
| `npm run lint` | `next lint` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run i18n:build` | Regenerate the five message files |
| `npm run i18n:check` | Fail if a locale is missing a key |
| `npm run seed:build` | Regenerate `supabase/seed.sql` and `src/lib/seed-data.ts` |
| `node scripts/screenshots.mjs` | Capture the review screenshots (needs the app running) |

## 10. Decisions worth knowing

1. **Seed fallback.** The site is previewable with no database. This is deliberate: it lets a client
   review the design before Supabase exists. It is documented above and never kicks in once the keys are set.
2. **`images.unoptimized = true`.** Photography is served from CDNs that already deliver the right
   width, and it keeps the build working without `sharp`. Flip it to `false` in `next.config.ts` if you
   prefer Vercel's optimizer.
3. **Admin authorisation.** Any Supabase Auth user is treated as an admin (RLS grants `authenticated`
   full access). Disable public sign-ups; create admins by hand. If you need several roles later,
   add an `admins` table and narrow the policies.
4. **Four languages, one source.** UI strings and seed content are generated from single sources so a
   locale cannot silently fall back to English.
5. **Reviews keep their original language.** A guest review is shown as written (`locale` column), not
   machine-translated.
