# Trip trust block: what changed

A new section on every trip page, under the photos: **"Who you will meet"**.
It answers the three things a European booking a small Egyptian operator direct
worries about.

1. Is this real? A face, a name, the languages the guide speaks, and a 20 second clip of the guide talking.
2. Where exactly do I meet you? The meeting point by name, a photo of the spot, and a link that opens Google Maps.
3. What happens if something goes wrong? What the driver does when a flight is late, and the written guarantee in a highlighted strip.

Every field is optional. The section shows only what you fill in. If you fill
nothing, the trip page is exactly the page it is today, pixel for pixel.

---

## 1. Do this first: add the columns

Open your Supabase project, then **SQL Editor**, then **New query**. Paste the
whole of `supabase/migrations/20261225_trip_trust_fields.sql` and press **Run**.

It only adds nullable text columns to `public.trips`. It is safe to run twice.
Nothing else in your database changes, and no existing row is touched.

## 2. Then unzip

Extract this zip over your project folder. It replaces files, so commit or back
up first if you want a clean diff in git.

Changed and added files:

```
src/lib/types.ts                                  Trip type, new optional fields
src/lib/validation.ts                             zod schema, new optional fields
src/app/[locale]/trips/[slug]/page.tsx            renders the section
src/components/trips/trip-trust.tsx               NEW: the section itself
src/components/trips/guide-media.tsx              NEW: photo / click-to-play video
src/app/[locale]/admin/trips/page.tsx             the 11 new fields in the trip form
src/components/admin/collection.tsx               small change: the form can show a section heading
src/messages/en.json, it.json, pl.json, de.json   the new strings, all four languages
scripts/i18n/pages.mjs, scripts/i18n/admin.mjs    the same strings in the source of truth
supabase/schema.sql                               new columns for a fresh install
supabase/migrations/20261225_trip_trust_fields.sql NEW: the SQL you just ran
```

No new dependencies. No package.json change. Run `npm install` only if you are
on a fresh machine.

If you edit `scripts/i18n/*.mjs` later, run `npm run i18n:build` and
`npm run i18n:check` to regenerate the four JSON files.

## 3. Where the fields are in the admin

`/{locale}/admin/trips`, edit a trip, scroll to the bottom of the form. There is
a heading **"Trust block: who meets the guest"** and eleven fields under it.
Save. The trip page updates on the next request.

## 4. What to type

| Field | What it is | Example |
| --- | --- | --- |
| Guide name | Who meets the guest | `Mahmoud Salem` |
| Guide photo URL | A real photo of that person, not stock | `https://.../mahmoud.jpg` |
| Welcome video URL | A direct `.mp4` / `.webm` file, or a YouTube link | `https://.../welcome.mp4` |
| Languages spoken | Free text, one line | `Italiano, English, العربية` |
| One line from you | One sentence in your own voice | `I answer the messages myself, and I am the one waiting for you at arrivals.` |
| Meeting point name | The exact spot | `Marsa Alam Airport, arrivals hall` |
| Meeting point photo URL | A photo of the exact spot, so they recognise it | `https://.../arrivals.jpg` |
| Google Maps link | Must start with `https://` | `https://maps.app.goo.gl/...` |
| How to find you there | Walking directions from the exit | `Out of arrivals, turn right. I stand by the last pillar with a sign.` |
| If the flight is late | What actually happens | `Your driver waits up to 90 minutes after landing at no extra cost.` |
| Guarantee text | The promise, in one or two sentences | `If the trip is not what these photos show, you do not pay.` |

Photo and video are URLs. Upload the files to the Supabase `media` bucket (the
same bucket the admin already uses for trip images), copy the public URL, paste
it here. Any https image host works, it does not have to be Supabase.

Video: a direct file plays inside the page, muted until tapped, never autoplaying.
A YouTube or Vimeo link cannot play inside the page, so it opens in a new tab.
For iPhone footage, export as `.mp4` (H.264): a `.mov` from the phone may not
play in some browsers.

A URL field rejects anything that does not start with `https://` (or `/`), so a
typo cannot silently break a link on the live page.

## 5. What happens when a field is empty

Nothing renders. No grey box, no placeholder, no gap. Specifically:

- No guide fields and no meeting fields and no notes: the whole section disappears.
- Only some guide fields: the photo frame is skipped if there is no photo and no
  video, and the row is text only.
- Only the meeting point: it renders alone, full width.
- Photo but no video: the photo shows, no play button.
- The photo frame keeps the same shape whether or not an image is present, so
  filling it later does not move the page.

## 6. One limitation you should know

The four text fields (the guide line, the meeting point note, the late arrival
note, the guarantee) are **one language each**, not per language like the trip
title and overview. If you write them in English, a German visitor reads English
there. That was a deliberate trade to keep the form short: eleven fields instead
of forty-four.

If you want them per language later, the change is small: turn those four
columns into `jsonb` like `overview_i18n` and switch the form field type to
`i18n-textarea`. Say the word and it can be done in one pass.

## 7. What was checked

- `npx tsc --noEmit` passes.
- `npx next build` passes, lint included.
- `npm run i18n:check` passes: every key exists in all four locales, none empty.
- The section was rendered in a real browser at 1280 and 390 wide, filled and
  empty, in English, Italian and German.
- The empty state was compared against the same page built from the previous
  code: the 1280 screenshot is pixel for pixel identical.

Not verified, because it needs your data: a real video playing, and the admin
save writing to your Supabase project. The SQL is plain `add column if not
exists`, and the save path is the same one the rest of the form already uses.
