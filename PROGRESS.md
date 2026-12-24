# Resume notes — Capo Centro / Egypt Travel

Work dir: **/tmp/cc** (fast local disk). NEVER build in /workspace (rclone/S3 mount, ~20x slower).

## State: BUILD PASSES. Site renders in all 5 locales. Screenshots taken (25 files in screenshots/).

- `npx tsc --noEmit` clean, `npx next lint` clean, `npx next build` clean.
- Screenshots: node scripts/screenshots.mjs (needs server: `npx next start -p 3100 &` then run, same bash call).
- FIXED: home section key collision `destinations` -> `destinationsSection` (raw key was showing).

## TODO (finish line)
1. Rebuild + retake screenshots after the key fix; ADD missing routes: hotels-mobile exists; add trips-mobile/ar? main asked 1280+390 for main pages. Add 390 for trips, trip-detail, hotels, transfers, blog, contact (ar+en).
2. Write screenshots/index.md (route, locale, width, what it shows).
3. README.md (setup, schema+seed, first admin user, Vercel, Cloudflare DNS SSL Full Strict, i18n notes, image credits pointer).
4. Zip: `zip -r /downloads/capo-centro-egypt-travel.zip . -x 'node_modules/*' '.next/*' '*.tsbuildinfo'` — include screenshots/, supabase/, README, .env.example.
5. Report to main: what was built, what he must provide (Supabase project + keys + admin user), ambiguities decided.
6. Also: delete /workspace/capo-centro (stale node_modules from the first attempt) if cheap.
