# Screenshot index

Every screen below was captured from the production build (`next build && next start`)
with no Supabase credentials, so the bundled seed content is what you see. The site ships
four LTR locales (en, it, pl, de). Filenames follow `route-locale-width.png`.

Total: **54 captures**.

## admin-bookings

Admin bookings table with the type filter and the status selector

| File | Locale | Viewport |
| --- | --- | --- |
| `admin-bookings-en-1280.png` | en | 1280px |
| `admin-bookings-pl-1280.png` | pl | 1280px |

## admin-dashboard

Admin dashboard with the counters for bookings, trips, hotels, posts, messages and subscribers

| File | Locale | Viewport |
| --- | --- | --- |
| `admin-dashboard-en-1280.png` | en | 1280px |
| `admin-dashboard-pl-1280.png` | pl | 1280px |

## admin-login

Admin sign-in page (/admin/login)

| File | Locale | Viewport |
| --- | --- | --- |
| `admin-login-en-1280.png` | en | 1280px |
| `admin-login-pl-1280.png` | pl | 1280px |

## admin-trips

Admin trips list with the edit / delete actions and the "New" button

| File | Locale | Viewport |
| --- | --- | --- |
| `admin-trips-en-1280.png` | en | 1280px |
| `admin-trips-pl-1280.png` | pl | 1280px |

## blog-article

Article reader: the featured "Top 10 Things to Do in Marsa Alam" post

| File | Locale | Viewport |
| --- | --- | --- |
| `blog-article-en-1280.png` | en | 1280px |
| `blog-article-pl-1280.png` | pl | 1280px |

## blog

Blog index with category tabs, the featured article and the latest grid

| File | Locale | Viewport |
| --- | --- | --- |
| `blog-en-1280.png` | en | 1280px |
| `blog-en-390.png` | en | 390px |
| `blog-pl-1280.png` | pl | 1280px |
| `blog-pl-390.png` | pl | 390px |

## contact

Contact page: info cards (2 phones, 2 emails, WhatsApp) and the message form

| File | Locale | Viewport |
| --- | --- | --- |
| `contact-en-1280.png` | en | 1280px |
| `contact-en-390.png` | en | 390px |
| `contact-pl-1280.png` | pl | 1280px |
| `contact-pl-390.png` | pl | 390px |

## destination-hurghada

Destination page for Hurghada (Italian capture)

| File | Locale | Viewport |
| --- | --- | --- |
| `destination-hurghada-it-1280.png` | it | 1280px |

## destination-luxor

Destination page for Luxor (German capture)

| File | Locale | Viewport |
| --- | --- | --- |
| `destination-luxor-de-1280.png` | de | 1280px |

## destination-marsa-alam

Destination page for Marsa Alam: hero, highlights, quick facts, related trips and hotels

| File | Locale | Viewport |
| --- | --- | --- |
| `destination-marsa-alam-en-1280.png` | en | 1280px |
| `destination-marsa-alam-pl-1280.png` | pl | 1280px |

## faq

FAQ page with the four localized questions

| File | Locale | Viewport |
| --- | --- | --- |
| `faq-en-1280.png` | en | 1280px |

## hero

Above-the-fold hero capture (viewport, not full page) after the contrast fix: white heading over a darkened photo, WhatsApp button tucked in the corner

| File | Locale | Viewport |
| --- | --- | --- |
| `hero-ar-1280.png` | ar | 1280px |
| `hero-ar-390.png` | ar | 390px |
| `hero-en-1280.png` | en | 1280px |
| `hero-en-390.png` | en | 390px |

## home

Home page: hero carousel, best-selling trips, destinations, why-us, reviews, FAQ, newsletter

| File | Locale | Viewport |
| --- | --- | --- |
| `home-de-1280.png` | de | 1280px |
| `home-de-390.png` | de | 390px |
| `home-en-1280.png` | en | 1280px |
| `home-en-390.png` | en | 390px |
| `home-it-1280.png` | it | 1280px |
| `home-it-390.png` | it | 390px |
| `home-pl-1280.png` | pl | 1280px |
| `home-pl-390.png` | pl | 390px |

## hotel-detail

Hotel detail: gallery, stars, room types, amenities, sticky booking card

| File | Locale | Viewport |
| --- | --- | --- |
| `hotel-detail-en-1280.png` | en | 1280px |
| `hotel-detail-pl-1280.png` | pl | 1280px |

## hotels

Hotels catalogue with city / price / rating / room-type filters

| File | Locale | Viewport |
| --- | --- | --- |
| `hotels-en-1280.png` | en | 1280px |
| `hotels-en-390.png` | en | 390px |
| `hotels-pl-1280.png` | pl | 1280px |
| `hotels-pl-390.png` | pl | 390px |

## privacy

Privacy policy page (Polish capture)

| File | Locale | Viewport |
| --- | --- | --- |
| `privacy-pl-1280.png` | pl | 1280px |

## transfers

Airport transfers: the three airports, the fleet cards and the direct booking form

| File | Locale | Viewport |
| --- | --- | --- |
| `transfers-en-1280.png` | en | 1280px |
| `transfers-en-390.png` | en | 390px |
| `transfers-pl-1280.png` | pl | 1280px |
| `transfers-pl-390.png` | pl | 390px |

## trip-detail

Trip detail: gallery, overview, included/excluded, itinerary, reviews, sticky booking card

| File | Locale | Viewport |
| --- | --- | --- |
| `trip-detail-en-1280.png` | en | 1280px |
| `trip-detail-en-390.png` | en | 390px |
| `trip-detail-pl-1280.png` | pl | 1280px |
| `trip-detail-pl-390.png` | pl | 390px |

## trips

Trips catalogue with the destination / trip-type filters and all six seeded trips

| File | Locale | Viewport |
| --- | --- | --- |
| `trips-en-1280.png` | en | 1280px |
| `trips-en-390.png` | en | 390px |
| `trips-pl-1280.png` | pl | 1280px |
| `trips-pl-390.png` | pl | 390px |

## What was checked

- No raw translation keys: every route was scanned in all five locales for leaked `namespace.key` strings — none found.
- No clipped headings or horizontal overflow at 390px: the header collapses to the menu button, the grids stack to one column, and tables scroll inside their container.
- Every route returns 200 in all four locales, and `/ar` is no longer served (it redirects to the default locale).
- Polish and German diacritics (ą, ł, ż, ü, ß) render with the Inter `latin-ext` subset — no empty boxes.
