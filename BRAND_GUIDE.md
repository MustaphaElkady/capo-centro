# Desert Soul brand guide

Status: working draft for the owner's review. The identity here is **proposed**, not approved.
Nothing in this document is a claim about the business: the company name, licence, address and
phone numbers live in the site settings and in `src/lib/site.ts`, not here.

## The idea

A horizon seen through a doorway. A low sun sits on a slightly curved line inside a rounded
arch. Read one way it is a dune, read another it is the shoreline, and the arch gives the
property side of the business a place in the same shape. It has to survive at favicon size, so
the arch is thick, the sun is large and there are only three elements.

## Logo

| Asset | File | Use |
| --- | --- | --- |
| Symbol, full colour | `public/brand/desert-soul-symbol.svg` | Header, footer, app icon source |
| Symbol, reversed | `public/brand/desert-soul-symbol-reverse.svg` | On Midnight |
| Symbol, mono | `public/brand/desert-soul-symbol-mono.svg` | One-colour print, fax, stamps |
| Favicon | `public/brand/desert-soul-favicon.svg` | Browser tab |
| Lockup | Symbol + wordmark set in Fraunces, rendered in `src/components/layout/logo.tsx` | Header and footer |

**Approval status: proposed.** The mark was drawn from the cues of the owner's own badge
(sunset, sea, dark blue) and is not a redraw or an enlargement of it. The poster badge is a
small raster asset and must never be scaled up to act as a logo.

- Minimum size: 24 px for the symbol, 16 px for the favicon. Below 24 px use the favicon file.
- Clear space: keep one quarter of the symbol's width free on every side.
- Wordmark: Fraunces semibold, no tracking changes, "Red Sea · Egypt" only at 16 px and above.
- Never: stretch, rotate, recolour outside the palette, place on a busy photograph without a
  scrim, add a drop shadow, outline it, or set the wordmark in another typeface.

## Colour

| Role | Token | Value | Use |
| --- | --- | --- | --- |
| Midnight | `brand-700` | `#092337` | Headings, primary buttons, footer |
| Ivory | `paper` | `#FFFCF5` | Page background, text on Midnight |
| Dune | `sand-100` | `#F1E4D1` | Secondary surfaces, gallery backgrounds |
| Lagoon | `lagoon-600` | `#006D70` | Links, active controls, focus ring |
| Sunset | `sunset-500` | `#F39849` | The sun in the mark, small highlights |
| Slate | `stone` | `#405461` | Secondary copy on light surfaces |

Tokens are defined once in `src/app/globals.css` and mapped in `tailwind.config.ts`. Utility
names stay stable so components follow the palette without a class-by-class rewrite. Primary
buttons are Midnight; Sunset is an accent, never a button fill.

## Type

- Headings: Fraunces, weights 500 and 600, Latin Extended.
- Body and controls: Inter, weights 400 and 500.
- Body copy 17 px at 1.55 line height, controls 13–14 px.
- No letter spacing on Arabic. Arabic copy falls back to the system Arabic face until a
  licensed family is chosen; the Arabic legal name is still awaiting the owner's confirmation.

## Layout

- 1200 px content width, 8 px spacing scale, 12 px card corners, 10 px controls.
- Rectangular photographs everywhere except the gallery, which keeps a 16:10 frame.
- One outline icon family (Lucide). No icon collages, no glass panels, no heavy shadows.

## Photography

- Trips show people and activity. Properties show light and space.
- A photograph is only used for the place it was taken in. A Marsa Alam turtle never appears on
  a Hurghada trip, and no trip photograph ever appears on a property card.
- When a listing has no photograph of its own, it keeps the illustrated placeholder rather than
  borrowing a neighbour's image.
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
