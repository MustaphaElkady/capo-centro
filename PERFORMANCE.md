# Performance | Desert Soul

Measured on 2026-12-27 against production (`https://capo-centro.vercel.app`), from
a single vantage point. These are not Lighthouse scores: they are server timings
and payload sizes anyone can reproduce with `curl -w`.

## What the numbers are today

| Page | TTFB | Total | HTML |
| --- | --- | --- | --- |
| `/en` | 0.85 s | 0.94 s | 126 KB |
| `/en/trips/marsa-snorkel-1` | 1.00 s | 1.10 s | 136 KB |
| `/en/hotels/marsa-resort-1` | 0.47 s | 0.48 s | 89 KB |

The first two numbers include a cold function start from the vantage point used;
repeated requests to the same page are faster. The HTML is large for a page of this
size because the whole message catalogue for the active locale is serialised into
the client bundle by `NextIntlClientProvider`, and because the RSC payload repeats
the trip and hotel records.

The image set is 20 SVG illustrations totalling 53 KB for the entire site. There
are no photographs to download, no external image host, and no image optimizer in
the path (`images.unoptimized` is on because the owner's uploads will come from
Supabase Storage already sized).

## What is already in place

- **Fonts** are loaded through `next/font` (Inter, Fraunces) and self-hosted, so
  there is no third-party font request and no layout shift from a late swap.
- **Server rendering** everywhere: every page is a server component. Only the
  gallery, carousel, filters, toasts and forms are client components.
- **`force-dynamic` only where it is needed.** Trip, hotel, destination, blog and
  FAQ detail pages read the database per request; the static pages do not.
- **Streaming boundaries are scoped**, not global: only the admin area ships a
  loading skeleton, which is what makes real 404 statuses possible elsewhere.
- **Vector placeholders**: one SVG per scene, reused across rows, cached by the CDN
  with a long TTL.
- **No client-side data fetching**: no SWR, no React Query, no browser Supabase
  client on public pages, so there is no request waterfall after hydration.

## Known costs and the next levers

1. **Message catalogue size.** All four locales are compiled, but only the active
   one is sent. Splitting the admin catalogue out of the public bundle would cut
   the public payload most, because admin strings are the largest block and no
   visitor uses them.
2. **RSC payload duplication.** Trip pages send the trip record twice (once for the
   page, once for the client gallery). Passing only `images` and `captions` to the
   gallery, instead of the whole record, would trim several kilobytes.
3. **No `Cache-Control` on public pages.** They are dynamic because they read the
   database. A short `s-maxage` with `stale-while-revalidate` on list pages, plus
   revalidation on admin writes, would remove most of the TTFB above.
4. **No image dimension hints on the illustrations.** They are SVGs with a fixed
   viewBox, so the browser reserves space correctly, but a `width`/`height` on the
   wrapper would make the reservation explicit.
5. **No performance budget in CI.** Once the workflow can be pushed (it needs a
   token with `workflow` scope), a size check on the built HTML would catch
   regressions before they reach production.

## How to re-measure

```
curl -s -o /dev/null -w 'ttfb=%{time_starttransfer} total=%{time_total} size=%{size_download}\n' \
  https://capo-centro.vercel.app/en/trips/marsa-snorkel-1
```

Run it three times and read the warm numbers, not the first cold one.
