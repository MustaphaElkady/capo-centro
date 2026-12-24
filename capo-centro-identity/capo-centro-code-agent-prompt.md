# Prompt: apply the Capo Centro visual identity to the codebase

Paste everything below the line into your coding agent, with the repository checked out.

---

You are applying a finished visual identity to an existing Next.js 15 (App Router) tourism site, **Capo Centro / Egypt Travel**. This is a styling and layout job. It is not a redesign of content, routes or behaviour.

## Ground rules, in priority order

1. **Do not change copy.** No edits to any string a visitor reads. All text lives in `src/messages/en.json`, `it.json`, `pl.json`, `de.json`. Do not edit those files, do not rename keys, do not reorder keys.
2. **Do not touch routing or i18n mechanics.** Leave `src/i18n/routing.ts`, `src/i18n/request.ts`, `src/i18n/navigation.ts`, `middleware.ts`, `src/middleware.ts` and the `[locale]` segment exactly as they are. All four locales must keep working.
3. **Do not change data, forms, server actions or schema.** Leave `src/actions/*`, `src/lib/*` (Supabase clients, validation, types, entities), `supabase/*` alone. Only their presentation changes.
4. **No new dependencies.** No UI kit, no CSS-in-JS, no icon package, no second font loader. Tailwind and `next/font` only.
5. **LTR only.** No Arabic, no RTL, no `dir` switching. Keep `<html lang={locale} dir="ltr">` behaviour as it is today.
6. **Every hex value lives in one place.** No raw hex in components. If you need a colour, it comes from a Tailwind token defined in step 2.

Before you edit anything, print the files you are about to touch so you can see the current state:

```bash
git status --short
git ls-files | grep -E '^(tailwind\.config\.ts|src/app/globals\.css|src/app/\[locale\]/layout\.tsx|src/components/|src/app/\[locale\]/)' | sort
grep -rn "amber-\|brand-[0-9]\|sand-[0-9]\|Crimson" src --include=*.tsx --include=*.ts --include=*.css | sort
```

That last command is the important one: it lists every place the old palette and the old serif are referenced. Work from that list, and check it again at the end to prove it is empty.

> Path note: this prompt was written against the deployed build. If a path below differs in the repo, follow the repo and keep the same role for that file.

## 1. Colour and type tokens — `tailwind.config.ts`

Replace the existing `theme.extend.colors` and `theme.extend.fontFamily` blocks with the following. **Keep the `brand` and `sand` family names**: components already use `bg-brand-900`, `text-brand-700`, `bg-sand-100` and similar, and keeping the names means those classes restyle themselves without touching every file. Keep every numeric key that exists today so nothing becomes an undefined class.

```ts
// tailwind.config.ts
const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Pine — structure. `brand-*` is the historical name; it now maps to Pine.
        brand: {
          50:  '#F2F8F6',
          100: '#DCEDE9',
          200: '#B9DAD5',
          300: '#8FC3BB',
          400: '#4E9C90',
          500: '#2C8478',
          600: '#1A6A61',
          700: '#0F4C46', // primary surface: header, footer, dark sections
          800: '#0B3B37',
          900: '#06302D', // scrims and the darkest section background
          950: '#04211F',
        },
        // Sunset — the single accent, the single action.
        sunset: {
          100: '#F7E1D5',
          300: '#E8946F',
          500: '#D2603A', // the mark, badges, one accent per screen
          700: '#B14A28', // primary button, price, link, error text
        },
        sand: { 50: '#FAF6EE', 100: '#F4EDE0', 200: '#E9DCC6', 300: '#D6C4A5' },
        paper: '#FBF8F3',
        cream: '#F7F3EA',
        ink:   '#12201F',
        stone: '#6F6759',
        line:  '#E2D8C7',
      },
      fontFamily: {
        sans:  ['var(--font-sans)', 'system-ui', 'sans-serif'],   // Inter
        serif: ['var(--font-serif)', 'Georgia', 'serif'],         // Fraunces
      },
      fontSize: {
        'display-xl': ['56px',   { lineHeight: '58px', letterSpacing: '-0.022em' }],
        'display-l':  ['44px',   { lineHeight: '48px', letterSpacing: '-0.020em' }],
        heading:      ['34px',   { lineHeight: '40px', letterSpacing: '-0.015em' }],
        subheading:   ['24px',   { lineHeight: '30px', letterSpacing: '-0.010em' }],
        lead:         ['19px',   { lineHeight: '30px' }],
        body:         ['16px',   { lineHeight: '26px' }],
        small:        ['14px',   { lineHeight: '22px' }],
        label:        ['13px',   { lineHeight: '18px', letterSpacing: '0.04em' }],
        overline:     ['11.5px', { lineHeight: '16px', letterSpacing: '0.18em' }],
      },
      borderRadius: {
        chip:    '6px',
        control: '10px',
        card:    '18px',
      },
      spacing: {
        // 4 px base unit. Only these values; a 37px gap is a bug.
        1: '4px', 2: '8px', 3: '12px', 4: '16px', 6: '24px',
        8: '32px', 12: '48px', 16: '64px', 24: '96px', 32: '128px',
      },
      boxShadow: {
        card:   '0 1px 2px rgba(18, 32, 31, 0.06)',
        sticky: '0 18px 40px -28px rgba(18, 32, 31, 0.45)',
      },
      maxWidth: { container: '1200px' },
      height:   { header: '76px' },
    },
  },
}
```

Two rules for the rest of the job:

- **One terracotta action per screen.** `sunset-700` is a button, a price or a link — pick one role per screen. `sunset-500` is the mark, badges and a single accent. Never a full-width background.
- **Two shadows only** (`shadow-card`, `shadow-sticky`). No shadow on buttons, inputs or images. No gradients except the photograph scrim.

## 2. Tokens and base layer — `src/app/globals.css`

Keep the existing `@tailwind base; @tailwind components; @tailwind utilities;` lines. Paste the delivered `capo-centro-tokens.css` (`:root { … }` and the base rules at the bottom of that file) directly after them. That file is the reference copy of every value in step 1 — if you change a value, change it in both places, and keep the CSS variables authoritative for anything that needs a variable (scrim, focus ring, gradients, media queries).

Delete any old `:root` block, any hard-coded `#0F5C6E`, `#F5B841`, `#E9A020`, `#C9821A` values, and any `.bg-brand-900\/85` style utility that duplicates a Tailwind token — the class `bg-brand-900/85` already works once `brand-900` is defined.

Base layer, in `globals.css`:

```css
@layer base {
  body { @apply bg-paper text-ink font-sans text-body antialiased; }
  h1 { @apply font-serif font-medium text-display-l; }
  h2 { @apply font-serif font-medium text-heading; }
  h3 { @apply font-serif font-medium text-subheading; }
  p  { @apply text-body; }
  ::selection { background: #DCEDE9; color: #12201F; }
  :where(a, button, input, select, textarea):focus-visible {
    outline: 2px solid var(--color-pine-600);
    outline-offset: 2px;
  }
}
```

## 3. Fonts — `src/app/[locale]/layout.tsx`

Replace the `Crimson_Text` import and instance with `Fraunces`. Keep `Inter` and keep the existing `variable` wiring, class names and `className` order on `<html>` and `<body>`; only the serif changes.

```ts
import { Fraunces, Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sans',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})
```

`latin-ext` is not optional: Polish and German need `ą ć ę ł ń ó ś ź ż ä ö ü ß`. If `Crimson_Text` is imported anywhere else, remove it there too. `metadata` and `generateMetadata` stay untouched except the icons in step 4.

## 4. Logo and icon assets

Copy from the delivered identity folder into `public/brand/`:

```
public/brand/capo-centro-logo-primary.svg      header and light surfaces
public/brand/capo-centro-logo-reverse.svg      footer and Pine 700 surfaces
public/brand/capo-centro-logo-mono.svg         one-colour print, invoices
public/brand/capo-centro-mark.svg              mark only, light backgrounds
public/brand/capo-centro-mark-reverse.svg      mark only, dark backgrounds
public/brand/capo-centro-favicon.svg           small-size optical variant
```

Icons, using App Router file conventions next to `src/app/layout`/`[locale]/layout.tsx`:

- `src/app/favicon.ico` — replace with the delivered `capo-centro-favicon.ico`.
- `src/app/icon.png` — the delivered 512 px PNG.
- `src/app/apple-icon.png` — the delivered 180 px PNG.

If the project instead references a favicon from `public/` in `metadata.icons`, replace that file in place and leave the metadata object as it is. Remove any old logo files that are now unused.

Use the SVG lockup in the header and footer with `next/image` (`width`/`height` set, `priority` in the header) or as an inline `<img>` with explicit dimensions. Never scale the lockup below 120 px wide; below a 380 px viewport, swap to `capo-centro-mark.svg`. Never set the lockup on a photograph without a Pine 900 scrim of at least 55%.

## 5. Components

Work file by file. Keep every prop signature, every `className` merge through `cn()` in `src/lib/utils.ts`, and every conditional variant name the code already uses.

**`src/components/ui/button.tsx`** — three variants, one radius (`rounded-control`), no shadow, `font-medium text-label tracking-[0.02em]`, height 48 px (`h-12`), horizontal padding 24 px.

- `primary`: `bg-sunset-700 text-cream hover:bg-sunset-500`. Disabled: `bg-sand-200 text-stone`.
- `secondary`: transparent, `border border-brand-700 text-brand-700 hover:bg-brand-50`.
- `ghost`: `text-brand-700 underline-offset-4 hover:underline`, used for WhatsApp and secondary links.
- Small variant (inside cards and tables): `h-8 px-4 rounded-chip text-small`.

**`src/components/ui/card.tsx`** and **`src/components/trips/trip-card.tsx`** — `rounded-card border border-line bg-paper shadow-card`, no hover lift, no image zoom. Media `aspect-[16/10] object-cover`. Title in `font-serif text-subheading`, meta line `text-small text-stone`, price `font-serif text-heading tabular-nums` with the currency in `text-small text-stone`. The card CTA is the only `sunset-700` element inside the card.

**`src/components/ui/field.tsx`, `input.tsx`, `src/components/forms/booking-form.tsx`** — input `h-12 rounded-control border border-line bg-paper px-4 text-body placeholder:text-stone/70`, focus `border-brand-600 ring-2 ring-brand-600/20`, error `border-sunset-700` with the message in `text-small text-sunset-700`. Labels `text-label font-medium text-ink` above the field, always visible — never a placeholder-only label. Keep all validation, server actions and error plumbing untouched.

**`src/components/ui/badge.tsx`** — `rounded-pill px-2.5 py-1 text-overline uppercase font-semibold`; default `bg-sand-100 text-brand-700`; accent `bg-sunset-100 text-sunset-700`. Badges are never buttons and never carry a shadow.

**`src/components/layout/header.tsx`** — 76 px tall (`h-header`), sticky, `bg-paper/94 backdrop-blur` with a `border-b border-line`; solid `bg-paper` once the page is scrolled. Lockup on the left at 50 px tall, nav links `text-small font-medium text-ink hover:text-brand-700`, one `primary` button on the right. All four locales stay visible in `language-switcher.tsx` as text, never a dropdown with an unknown label.

**`src/components/layout/mobile-nav.tsx`** — Paper panel, `rounded-card`, links at `text-lead` with `border-b border-line` between rows, the primary CTA pinned at the bottom of the panel.

**`src/components/layout/footer.tsx`** — `bg-brand-700 text-cream`, reverse lockup at 44 px tall, link columns as `text-small` in `text-brand-200` for headings and `text-cream/85` for links, hairlines `border-cream/15`. Address, phone and licence stay visible.

**`src/components/ui/section.tsx`** and page shells — alternate `bg-paper` and `bg-sand-100` sections, never two sand sections in a row. Vertical padding `py-24 md:py-16` (96 / 64 px), container `max-w-container mx-auto px-6 lg:px-8`.

**`src/components/home/hero-carousel.tsx`** — full-bleed media with the scrim recipe (`--scrim`, 55% minimum), headline in `font-serif text-display-xl text-cream` (44 px below 768 px), one `primary` button plus a `ghost` WhatsApp link, trust row (`deposit`, `free cancellation`, `24/7`) as `text-small` on the scrim with `border-cream/20` separators. Keep the carousel logic and its autoplay behaviour as they are.

**FAQ / accordion, wherever it lives** — question in `font-serif text-lead`, answer `text-body text-stone`, one `border-line` hairline between rows, no card, no shadow, `+ / −` marker in `rounded-pill bg-sand-100 text-brand-700`.

**`src/components/admin/collection.tsx`** — admin keeps the same tokens with no exceptions: Paper surfaces, `border-line` tables, `text-label` column headers, `tabular-nums` for figures, `sunset-700` only for destructive or primary row actions.

## 6. Accessibility and locale checks

Contrast pairs that are approved (do not invent new pairs):

| Pair | Ratio |
|---|---|
| Ink `#12201F` on Paper `#FBF8F3` | 15.8:1 |
| Pine 700 `#0F4C46` on Paper | 9.3:1 |
| Cream `#F7F3EA` on Pine 700 | 9.8:1 |
| Cream on Sunset 700 `#B14A28` | 4.9:1 |
| Sunset 700 on Paper | 5.1:1 |
| Stone `#6F6759` on Paper | 5.3:1 |
| Ink on Sunset 500 `#D2603A` | 4.4:1 — large text only |

`Sunset 500` on Paper is 3.6:1 and fails for body text. Use `Sunset 700` for text and `Sunset 500` only for the mark, fills and badges.

Layout must survive the longest string, not the English one. Check these four headings and two buttons at 375 px and at 1280 px after you finish:

- `en` "Discover Paradise in Marsa Alam"
- `it` "Scopri il paradiso di Marsa Alam"
- `pl` "Odkryj raj w Marsa Alam"
- `de` "Entdecke das Paradies in Marsa Alam"

No truncation, no overlap, no letter-spacing on lowercase, headings never centred except in a hero, line length 55–70 characters.

## 7. Definition of done

Run all of these and paste the output:

```bash
npx tsc --noEmit
npm run lint
npm run build
node scripts/check-i18n.mjs          # if present: keys must still match across all four locales
git diff --stat -- src/messages src/i18n middleware.ts src/middleware.ts src/lib src/actions supabase   # must be empty
grep -rn "amber-\|Crimson\|#0F5C6E\|#F5B841\|#E9A020\|#C9821A" src   # must return nothing
grep -rn "#[0-9A-Fa-f]\{6\}" src --include=*.tsx                     # only the scrim rgba() in globals.css may remain
```

Then report: files changed, the token list you ended up with, any place where the identity could not be applied without touching copy or routing (leave it unstyled and list it rather than changing words), and a screenshot of the header, the trip card and the booking form at 375 px and 1280 px in two locales.
