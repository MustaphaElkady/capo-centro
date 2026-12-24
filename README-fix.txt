Capo Centro — 3 small fixes (25 Dec)
====================================

Files in this zip replace the same paths in your project folder.

1) tailwind.config.ts
   The identity rewrite dropped the `container` setting from Tailwind.
   Without it every page using class="container" (hero, contact, privacy,
   transfers, blog, trips, admin) lost its centring and padding, so text
   sat flush against the left edge. Restored: centred, capped at 1200px,
   padding 24px / 32px on large screens. Same width as the header.

2) src/components/layout/language-switcher.tsx
   The options list started open (useState(true)), so "EN" appeared twice:
   once on the button and once in the list. Now starts closed.

3) src/components/layout/header.tsx
   Phone link got whitespace-nowrap + shrink-0 so the number can never
   wrap onto three lines when the header is tight.

Verified with a production build and screenshots at 1440, 1280 and 390.
