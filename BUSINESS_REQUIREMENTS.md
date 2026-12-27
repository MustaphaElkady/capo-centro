# Capo Centro | Business requirements

Status of the 17 requirements in the owner's brief, mapped to the code that
implements them, how each was verified, and what is still missing from the
owner. Implementation status and content approval are kept separate: a
requirement can be built and tested while its real content is still pending.

Last updated: 2026-12-27, after stage 3.

Legend: **Done** = implemented and verified on the live site. **Partial** =
implemented for some listings or surfaces. **Pending** = not started.
**Awaiting owner** = built, but the real content must come from him.

| # | Requirement | Implementation | Verified | Owner input |
| --- | --- | --- | --- | --- |
| 1 | Official Arabic and English company names, Arabic right-to-left | `public.site_settings.legal_name_en` / `legal_name_ar` (migration `20261227_booking_rules_and_settings.sql`), defaults in `src/lib/site.ts` (`company`) | Schema and RLS verified; no admin form or public rendering yet | Confirmed English and Arabic legal names |
| 2 | Ministry of Tourism license number in footer and contact page | `public.site_settings.license_number`; nothing renders until set | Column exists, deliberately empty | License number, with proof it is current |
| 3 | One owner-confirmed WhatsApp number everywhere, prefilled with listing and date | `src/lib/site.ts` (`whatsappNumber`, `inquiryMessage`), `src/lib/utils.ts` (`whatsappLink`) | Live contact page shows `+20 100 009 8140` and `wa.me/201000098140?text=...` | None for the number. Date prefill on the trip page still sends title, duration and price only |
| 4 | Verified company-domain email in contact links and booking mail | `src/lib/site.ts`, `src/lib/email.ts`, privacy text in all four locales | Live contact page shows `info@capocentro.com`; `i18n:check` green | Confirmed mailbox owner (works) |
| 5 | Separate tap-to-call emergency number, 24/7 label only after confirmation | `contact.emergencyPhone`, `contact.emergencyIs24_7`; contact page adds the line only when set | Renders nothing today, by design | Emergency number and its real hours |
| 6 | High-resolution SVG logos for light and dark backgrounds | Not started | - | None, the SVGs are in `capo-centro-identity/` |
| 7 | Apartments alongside hotels, sortable galleries with alt text, 10 approved photos per trip and apartment, shortages flagged | Trips: count shown per row in admin ("4/10 photos") and the images field marked Required. Apartments: not started. Gallery sorting and alt text: not started | Trip count verified in admin code; apartments pending | 10 authentic photos per trip and per apartment |
| 8 | Itinerary with timed stops, pickup, return and total door-to-door duration | `ItineraryStop` in `src/lib/types.ts` (start_time, end_time, duration_minutes, kind); trip columns `pickup_time`, `return_time`, `total_duration_minutes`; rendered by `TripTerms` | Pickup and return times live on all six trips | Per-stop times, and the total duration for multi-day trips |
| 9 | Included and excluded side by side | Existing `src/app/[locale]/trips/[slug]/page.tsx` two-column block | Visible on every trip page | None |
| 10 | Min/max guests, child age bands, child prices, currency, server-side quote | Trip columns + `tripSchema` + `src/lib/pricing.ts` (`quoteFor`); `createBooking` recalculates and stores the quote | Live terms panel shows the limits and the child price; the action rejects requests that break the rules | Confirm the real limits, child band and prices |
| 11 | Exact meeting instructions, map link, meeting point photo | Trust block: `meeting_point_name`, `meeting_point_note`, `meeting_map_url`, `meeting_point_photo_url` | Live on every trip page with the demo meeting point | The real meeting point and a photo of it |
| 12 | Guide languages per trip | `guide_languages` in the trust block | Live on every trip page | The real languages each guide speaks |
| 13 | Guides and drivers linked to trips, shown only with permission | Tables `guides` (with `permission_granted`) and `trip_guides`; RLS publishes only `permission_granted = true` | Schema and RLS verified; no admin UI or public rendering yet | Names, portraits and written permission |
| 14 | Payment methods, deposit, amount due now, remaining balance before booking | Trip columns + `TripTerms` + `quoteFor` (`deposit_percent`, `balance_due_days`) | Live panel shows methods, 30% deposit and the balance date | The real payment methods and deposit terms |
| 15 | Cancellation deadlines, refunds and bad-weather options before submission | `cancellation_policy_i18n`, `weather_policy_i18n`, rendered by `TripTerms` | Live panel shows both, in the visitor's language | Approved policy wording |
| 16 | Operating weekdays and date exceptions, unavailable dates disabled and rechecked in Africa/Cairo | `operating_weekdays`, `trip_blocked_dates`, `src/lib/pricing.ts` (`isTripAvailableOn`, `cairoToday`), enforced in `createBooking` | Server side live; the booking form's date picker does not disable dates yet | Any closed dates, beyond the weekly pattern |
| 17 | FAQs drafted from redacted WhatsApp questions, only approved answers published | `faq_entries` table with `status` draft/approved and RLS publishing only `approved` | Schema and RLS verified; no intake or review UI yet | The redacted question screenshots, when he has them |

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
confirmed policies, and the WhatsApp question screenshots for the FAQ work.
