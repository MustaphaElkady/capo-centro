# Where the work stands

Written for whoever picks this up next. The history is in `CHANGELOG.md`; this is only the
current state.

## Branches

| Branch | Head | What it is |
| --- | --- | --- |
| `main` | `82fda2b` | Live at https://capo-centro.vercel.app — the pre-rebrand site: real trip photographs, confirmed phone numbers, admin, FAQ, CI green |
| `rebrand/identity` | see `git log` | The Desert Soul rebrand, unmerged. Preview: https://capo-centro-git-rebrand-identity-elkady4.vercel.app |

`rebrand/identity` is not merged and must not be merged until the owner has reviewed it. It is
not deployed to production. Nothing on it changes the booking flow, admin permissions or the
four locales.

## What the rebrand branch adds

- The owner's approved DS monogram, the petrol / sand gold / ivory palette, and a petrol header
  with the lockup and the TOURS & PROPERTIES descriptor (`BRAND_GUIDE.md`).
- Regenerated browser icon, Apple icon and social preview.
- The home hero with "Where the desert meets the sea." and two equal actions, plus a moving
  showcase strip of the owner's own trip photographs under it.
- Naming throughout: trading name, tagline, structured data, page titles, email signature.
- Footer claims driven by settings: the licence sentence appears only when a licence number is
  set, and the address row disappears entirely when no address is set. The copy guard covers
  both.
- Ten-photo galleries, destination photographs with per-locale captions, illustrated property
  and guide stand-ins with honest alt text, and the admin fields to replace them.

## Blocked on the owner

Each of these is a fact only he holds. Nothing here should be invented or filled from a
plausible guess.

1. **Licence number** — until it is in Settings the footer does not say "licensed".
2. **Business address** — the field exists and is empty; the row hides itself until he fills it.
3. **Contact email** — still `info@capocentro.com`, unconfirmed.
4. **Property photographs** — every property shows illustrations today.
5. **Guide photographs and written consent** for each guide.
6. **Dive and wreck photographs** for the Hurghada diving trip.
7. **Short let, long let or sale** — decides the property detail form.
8. **Arabic legal name** — the Arabic copy currently uses no legal entity.
9. **Whether a written guarantee exists** — the trip pages promise one.
10. **Four copy promises** left exactly as they are pending his answer: the same guide
    throughout, a person on WhatsApp before, during and after the trip, the payment methods and
    the 20% deposit, and the written guarantee.
11. **A vector version of the mark** — the traced `ds.svg` fills in at 16 px.

## Deploy notes

- Vercel's free plan allows 100 deployments a day; a busy day can return 402 and skip a push.
  The commit still lands in git, and the next push builds.
- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set for **preview** as well
  as production, so a preview reads the real database. `SUPABASE_SERVICE_ROLE_KEY` stays
  production-only.
- Deployment protection is currently off for the project so the owner can open the preview
  link; restore it when he is done reviewing.
