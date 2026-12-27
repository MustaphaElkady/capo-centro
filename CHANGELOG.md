# Changelog

All changes to the Capo Centro site, newest first. Dates are the day the change
reached `main`.

## 2026-12-27

### Trust, guides and content
- "Who you will meet" trust block on trip pages: guide, meeting point, late-arrival
  note and guarantee, each rendered only when the owner has filled it.
- Guides and drivers become records linked to trips. The guides list is the single
  source for a guide's name, portrait and languages; the trip's free-text fields are
  a fallback for trips with no linked guide, and a guide whose permission box is
  unticked publishes no name and no portrait.
- Guides, destinations and reviews admin surfaces, plus a settings screen for the
  legal name, licence number, emergency line, contact email and WhatsApp number.
  Every one of those renders only when it is filled.
- FAQ review workflow: drafts stay private, only approved entries publish.

### Photographs and alt text
- Every stock photograph is gone. Trips, hotels, destinations, transfer vehicles and
  blog covers now use 20 local vector illustrations in `public/photos`, drawn in the
  site palette: no identifiable people, nothing presented as a real photo of a place.
- Ten images per trip and per hotel, each with a caption that becomes its alt text.
- Captions are stored per language (`images_alt_i18n`, additive migration) and fall
  back to English, then to a generated `title - photo N`.
- Hotel pages use the same gallery component as trips; they used to show three images
  with no captions.
- `next.config.ts` no longer allows Unsplash, Pexels or Wikimedia as image hosts, so
  stock photography cannot be reintroduced by configuration.

### Booking and pricing
- Server-side quote: the price shown is computed on the server from the trip row, the
  guest count and the child percentage, never from the client's numbers.
- Total duration is derived from the pickup and return times when the owner has not
  typed one. Nothing is written back to the row.
- Booking rules per trip: capacity, child ages and price, deposit, balance days,
  payment methods, operating weekdays, cancellation and weather terms. Anything left
  empty is not quoted; the visitor is offered an inquiry instead.

### Correctness and search
- Real 404 status on every unknown path. A route-level loading skeleton used to flush
  the shell first and turn every 404 into a soft 200; loading boundaries are now
  scoped to the routes that need them.
- Blank translations fall back to English, and the admin save no longer stores blank
  locales.
- SEO: 1200×630 raster social image, Twitter card, `TravelAgency` and `TouristTrip`
  structured data, canonical and hreflang alternates, one `h1` per page.
- Accessibility: skip link, announced field errors, labelled form controls, keyboard
  and swipe gallery with a focus-managed dialog.

- Two-factor enrolment for the admin account (Admin > Security), available but not
  enforced: signing in still accepts the password alone until the owner enrols.
- Content-Security-Policy with a per-request nonce, plus baseline security headers.
- Atomic capacity reservation in Postgres (`reserve_booking()`) and a
  database-backed rate limit on the booking, contact and newsletter forms.
- A Vitest suite (35 tests) and a copy guard that fails when a message file carries
  an unbacked claim.

### Copy
- Removed claims the site cannot back: licensed boats and guides, insured transport, a
  24/7 emergency line, a 24-hour room hold, an average reply time and "verified"
  review badges. What remains describes only what the flow actually does.

## Earlier
The initial build (design system, home, trips, hotels, transfers, blog, FAQ, contact,
admin, Supabase schema and RLS, seed data) is described in `ARCHITECTURE.md` and
`BUSINESS_REQUIREMENTS.md`.
