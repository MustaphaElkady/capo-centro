# Image sources

The site never hot-links stock photography. Every image it renders is either one of the
owner's own photographs, an illustration drawn for this project, or a vector illustration from
the site palette. Nothing is a stock photograph of another country, and nothing pretends to be
a photograph of a specific hotel, beach or vehicle.

## What ships today

| Where | Files | Kind | Alt text |
| --- | --- | --- | --- |
| `public/photos/trips/` | 24 numbered `.webp` | **The owner's own photographs** (turtles, the cove, the sandbar, beach umbrellas and loungers, Luxor colonnade and painted corridors, the bazaar, balloons, quad bikes, the desert camp, stargazing) | Real captions, one per photo per locale |
| `public/photos/trips/` | 40 `*-gen<n>.webp` | Illustrations drawn for this project, filling the galleries to ten | `Illustrative image, not a photograph of this trip: …` |
| `public/photos/hotels/` | 18 `.webp`, three per property | Illustrations drawn for this project: exterior, room, and one of pool, rooftop, garden or courtyard | `Illustrative image, not a photograph of the property: …` |
| `public/photos/guides/` | 6 `.webp` portraits | Illustrations drawn for this project | `Illustrative portrait, not a photograph of the guide` |
| `public/photos/*.svg` | 20 vectors | Flat palette illustrations used where no photograph belongs (blog cards, vehicles, social card) | Described per use |
| `public/brand/` | 3 marks | The owner's approved DS monogram, in gold, petrol and ivory | Decorative, `alt=""` with the lockup carrying the name |

## Rules the images follow

- The owner's photographs come first in every gallery, in the order he supplied them.
- A photograph is only ever used for the place it was taken in. No trip borrows another trip's
  photo, and no trip photograph is ever used on a property card.
- An illustration is never captioned or presented as a photograph of the real thing. Its alt
  text says it is illustrative, in all four locales.
- Identifiable people in the owner's photographs need his confirmation that they consented.

## Still waiting on the owner

- **Property photographs**: ten or more per property, covering entrance, living area, bedrooms,
  kitchen, bathroom, the outlook and the amenities. Until they arrive every property shows the
  three illustrations above, and the home showcase strip carries trips only because a property
  tile would have to show an illustration.
- **Guide photographs**, with written consent for each guide.
- **Dive and wreck photographs** for Hurghada Deep Sea Diving, whose ten gallery images are all
  illustrations today, so it appears in no showcase.

## How new photographs get in

The owner uploads from the admin: the file goes to the Supabase `media` bucket and its URL
replaces the illustration URL in the trip, hotel or guide row. `images_alt` and
`images_alt_i18n` carry the caption per photo, so a replaced image keeps an honest alt.

## What must not be run

`src/lib/images.ts` is hand-maintained. `scripts/fetch-images.mjs` used to generate it from
Wikimedia Commons; it is kept for reference only and refuses to run, because running it would
put stock photographs back into the site. Wikimedia Commons attribution is not required
anywhere on the site today.
