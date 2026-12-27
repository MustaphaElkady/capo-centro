# Desert Soul | Business requirements

Status of the 17 requirements in the owner's brief, mapped to the code that
implements them, how each was verified, and what is still missing from the
owner. Implementation status and content approval are kept separate: a
requirement can be built and tested while its real content is still pending.

Last updated: 2026-12-27, after stage 4.

Legend: **Done** = implemented and verified on the live site. **Partial** =
implemented for some listings or surfaces. **Pending** = not started.
**Awaiting owner** = built, but the real content must come from him.

| # | Requirement | Implementation | Verified | Owner input |
| --- | --- | --- | --- | --- |
| 1 | Official Arabic and English company names, Arabic right-to-left | English name applied everywhere as "Desert Soul" (title, footer, site name); `company.legalNameAr` holds the Arabic form flagged as awaiting confirmation; `site_settings` columns exist for the admin override | Live: page title and footer now read Desert Soul | Confirm the registered Arabic legal name |
| 2 | Ministry of Tourism license number in footer and contact page | `public.site_settings.license_number`; nothing renders until set | Column exists, deliberately empty | License number, with proof it is current |
| 3 | One owner-confirmed WhatsApp number everywhere, prefilled with listing and date | `src/lib/site.ts` (`whatsappNumber`, `inquiryMessage`), `src/lib/utils.ts` (`whatsappLink`) | Live contact page shows `+20 100 009 8140` and `wa.me/201000098140?text=...` | None for the number. Date prefill on the trip page still sends title, duration and price only |
| 4 | Verified company-domain email in contact links and booking mail | `src/lib/site.ts`, `src/lib/email.ts`, privacy text in all four locales | Live contact page shows `info@capocentro.com`; `i18n:check` green | Confirmed mailbox owner (works) |
| 5 | Separate tap-to-call emergency number, 24/7 label only after confirmation | `contact.emergencyPhone`, `contact.emergencyIs24_7`; contact page adds the line only when set | Renders nothing today, by design | Emergency number and its real hours |
| 6 | High-resolution SVG logos for light and dark backgrounds | `public/brand/*.svg` are byte-identical to the `capo-centro-identity/` originals; header uses the primary lockup, footer the reverse | Verified by md5 comparison | None |
| 7 | Apartments alongside hotels, 10 approved photos per trip and apartment, shortages flagged | `hotels.property_type` (hotel/apartment) with a check constraint, admin select and all four labels; trip photo count per admin row and the Required images field | Migration applied, hotels still 6 rows all hotel, build green | 10 authentic photos per trip and per apartment; the real apartments once he has them |
| 7b | Sortable galleries with alt text | Not started | - | Photo captions if he wants them |
| 8 | Itinerary with timed stops, pickup, return and total door-to-door duration | `ItineraryStop` in `src/lib/types.ts` (start_time, end_time, duration_minutes, kind); trip columns `pickup_time`, `return_time`, `total_duration_minutes`; rendered by `TripTerms` | Pickup and return times live on all six trips | Per-stop times, and the total duration for multi-day trips |
| 9 | Included and excluded side by side | Existing `src/app/[locale]/trips/[slug]/page.tsx` two-column block | Visible on every trip page | None |
| 10 | Min/max guests, child age bands, child prices, currency, server-side quote | Trip columns + `tripSchema` + `src/lib/pricing.ts` (`quoteFor`); `createBooking` recalculates and stores the quote | Live terms panel shows the limits and the child price; the action rejects requests that break the rules | Confirm the real limits, child band and prices |
| 11 | Exact meeting instructions, map link, meeting point photo | Trust block: `meeting_point_name`, `meeting_point_note`, `meeting_map_url`, `meeting_point_photo_url` | Live on every trip page with the demo meeting point | The real meeting point and a photo of it |
| 12 | Guide languages per trip | `guide_languages` in the trust block | Live on every trip page | The real languages each guide speaks |
| 13 | Guides and drivers linked to trips, shown only with permission | `trips.guide_id` / `driver_id` reference `guides`; the trust block prefers the linked guide when `permission_granted` is true; admin trip form has Guide and Driver selects under "People on this trip" | Live: each trip page renders its linked guide's name, portrait and languages | Real names, portraits and written permission |
| 14 | Payment methods, deposit, amount due now, remaining balance before booking | Trip columns + `TripTerms` + `quoteFor` (`deposit_percent`, `balance_due_days`) | Live panel shows methods, 30% deposit and the balance date | The real payment methods and deposit terms |
| 15 | Cancellation deadlines, refunds and bad-weather options before submission | `cancellation_policy_i18n`, `weather_policy_i18n`, rendered by `TripTerms` | Live panel shows both, in the visitor's language | Approved policy wording |
| 16 | Operating weekdays and date exceptions, unavailable dates disabled and rechecked in Africa/Cairo | `operating_weekdays`, `trip_blocked_dates`, `src/lib/pricing.ts` (`isTripAvailableOn`, `isDateAllowed`, `cairoToday`); the booking form refuses an unavailable date before submitting and `createBooking` rechecks | Live on both sides | Any closed dates, beyond the weekly pattern |
| 17 | FAQs drafted from redacted WhatsApp questions, only approved answers published | `faq_entries` is an admin entity with an FAQ screen (status, group, source, four-locale question and answer); the public FAQ page renders approved entries only | Live: the approved demo answer appears under "More questions we are asked"; the draft does not | The redacted question screenshots, when he has them |

## Content that must never be invented

Ministry of Tourism license number, emergency number and hours, extra phone
lines, real staff identities and portraits, customer reviews, prices and
policies that he has not confirmed. Where a value is missing the site either
omits it or offers the WhatsApp inquiry; the admin marks the field Required.

Demo content currently in the database, all from `supabase/seed-trust-demo.sql`
and `supabase/seed-booking-rules-demo.sql`, and all to be replaced before the
site is treated as finished:

- Guide names, languages, notes, meeting points, map links and guarantees for the six trips.
- Capacity, child pricing, deposit 30%, balance 14 days, payment methods, opening days, pickup and return times.
- The four-language cancellation and weather policy.

## Missing owner inputs, per listing

Every trip (six): real guide name, guide photo, guide languages, guide note,
meeting point name and photo, Google Maps link, late-arrival note, written
guarantee, and at least 10 authentic photos.

Every apartment (not yet built): the same photo requirement once apartments
exist, plus the unit details.

Site wide: license number, emergency number and hours, real social URLs,
confirmed policies, the registered Arabic legal name, and the WhatsApp question
screenshots for the FAQ work.

Demo guides now exist as rows in `public.guides` (`supabase/seed-guides-demo.sql`)
with `permission_granted = true` purely so the block renders; that flag must be
revisited when the real names arrive.

## Photographs before launch (REQUIRED)

- Every property needs the owner's own photographs: at least ten per property, replacing the generated stand-in exterior, room and shared-space images now in place.
- Every trip needs the owner's own photographs: the galleries are padded to ten images each with generated stand-ins, and those must be replaced.
- Every guide needs a real photograph plus the written consent the guides table already requires (permission_granted) before the portrait is shown.
- Generated stand-ins are labelled in the alt text and flagged REQUIRED in the admin. They are placeholders, not the property, not the trip and not the person.
