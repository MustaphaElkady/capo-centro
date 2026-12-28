# Desert Soul brand guide

Status: the identity is the owner's **approved** mark, supplied in his brand pack
(`Desert-Soul-Brand/approved-logo.png`, with `ds.svg` and the brief in `PROMPT.md`). The
doorway-horizon symbol this repo proposed before that is replaced and its files are gone.

Nothing in this document is a claim about the business. The trading name, licence number,
address and phone numbers live in the site settings and in `src/lib/site.ts`, not here.

## The mark

The DS monogram: the two letters cut as flat strokes in one square field, gold on petrol or
petrol on ivory. No gradient, no shadow, no badge, no outer ring, no letterpress.

| Asset | File | Use |
| --- | --- | --- |
| Gold mark | `public/brand/ds-mark-gold.svg` | Header and footer on petrol |
| Petrol mark | `public/brand/ds-mark-petrol.svg` | On ivory, and any light surface |
| Ivory mark | `public/brand/ds-mark-ivory.svg` | On a photograph or a dark panel |
| Browser icon | `src/app/icon.png` | Tab, 16 to 48 px |
| Apple icon | `src/app/apple-icon.png` | Home screen |
| Social preview | `src/app/opengraph-image.png` | Link previews |

The lockup is built in `src/components/layout/logo.tsx` in three variants: horizontal for the
header and footer, stacked for social previews, icon where the wordmark would not fit. The
full square mark is never dropped into the navbar on its own with no wordmark.

- Header symbol: 32 px on a phone, 42 px on desktop. Never below 24 px, except the browser
  icon, which is drawn separately for 16 px.
- Clear space: one quarter of the mark's width on every side.
- Known limitation: the traced path in `ds.svg` fills in at 16 px and reads as a solid block.
  A proper vector source from the owner is still needed before it can be used that small; the
  browser icon carries its own simplified path in the meantime.
- Never: stretch, rotate, recolour outside the palette, add a drop shadow or an outline, or
  place it on a busy photograph without a scrim.

## Colour

| Role | Token | Value | Use |
| --- | --- | --- | --- |
| Petrol Green | `brand-700` | `#063D40` | Header, footer, primary button fill, headings |
| Sand Gold | `sunset-500` | `#F4DCAE` | The mark on petrol, the header action, small accents |
| Ivory | `paper` / `cream` | `#FCF9F1` | Page background, text on petrol |
| Stone | `stone` | `#405461` | Secondary copy on light surfaces |
| Lagoon | `lagoon-600` | `#006D70` | Links, active controls, focus ring |

Gold on petrol, petrol on ivory. Gold is never set as text on white or ivory: at that pairing
it fails contrast and reads as decoration rather than words. Gold carries the mark, the header
action and small accents; it is not a body-text or heading colour.

Measured pairs, all above AAA for body text: ivory on petrol 11.4:1, gold on petrol 9.0:1,
petrol on ivory 11.4:1, stone on ivory 7.5:1, petrol on gold 9.0:1.

Tokens are defined once in `src/app/globals.css` and mapped in `tailwind.config.ts`. Utility
names stay stable so components follow the palette without a class-by-class rewrite.

## Type

- Headings: Fraunces, weights 500 and 600, Latin Extended.
- Body and controls: Inter, weights 400 and 500.
- Wordmark: DESERT SOUL, uppercase, Inter medium, 13 px on a phone and 15 px on desktop,
  tracking 0.13em.
- Descriptor: TOURS & PROPERTIES, uppercase, Inter regular, 8.5 px and 9.5 px, the same
  0.13em tracking.
- Body copy 17 px at 1.55 line height, controls 13 to 14 px.
- No letter spacing on Arabic. Arabic copy falls back to the system Arabic face until a
  licensed family is chosen; the Arabic legal name is still awaiting the owner's confirmation.

## Buttons

- Primary: petrol fill, ivory label.
- Secondary: petrol outline on ivory.
- The gold fill is the header action ("Book Now") and the hero's first action, with a petrol
  label. Gold is never used as a label colour on ivory.

## Layout

- 1200 px content width, 8 px spacing scale, 12 px card corners, 10 px controls.
- Header: 64 px on a phone, 76 px on desktop, petrol, sticky, and the logo links to the
  current locale home. The same lockup sits in the footer.
- Rectangular photographs everywhere except the gallery, which keeps a 16:10 frame.
- One outline icon family (Lucide). No icon collages, no glass panels, no heavy shadows.

## Photography

- Trips show people and activity. Properties show light and space.
- A photograph is only used for the place it was taken in. A Marsa Alam turtle never appears on
  a Hurghada trip, and no trip photograph ever appears on a property card.
- When a listing has no photograph of its own, it keeps the illustrated placeholder rather than
  borrowing a neighbour's image, and the alt text says it is an illustration.
- Identifiable people need the owner's confirmation that they consented.
- Still missing: property interiors and exteriors (ten or more per property covering entrance,
  living area, bedrooms, kitchen, bathroom, outlook and amenities), and dive or wreck
  photographs for the Hurghada diving trip.

## Two journeys

Trips and Properties carry equal weight in the header, on the first screen and in the rows below
it. Properties is one catalogue holding hotels and apartments with a property-type filter; the
URLs `/hotels` and the hotel detail pages keep working. Until the owner confirms whether his
properties are short lets, long lets or sales, a property inquiry is neutral: it asks about the
property, it never routes into tour checkout.

## The descriptor

The trading name is **Desert Soul Tours & Properties**. The lockup is the DS symbol, the
wordmark DESERT SOUL, and the descriptor TOURS & PROPERTIES set under it in the same
0.13em tracking.

The descriptor is part of the lockup, not a caption: it always sits directly under the
wordmark, uppercase, and it is never set at the same weight or size as the wordmark. The
wordmark is medium; the descriptor is regular and smaller, so the eye reads DESERT SOUL
first. Do not add it to the header as a separate line of copy, and do not translate it.

The marketing tagline is separate: "Explore the Red Sea. Find Your Place." It belongs in
the meta description, the social preview text, the footer line under the lockup and the
email signature. It does not belong in the header.
