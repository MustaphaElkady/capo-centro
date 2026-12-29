import type { Locale } from '@/i18n/routing';

/**
 * Flags are drawn as inline SVG, not emoji.
 *
 * Regional-indicator emoji flags do not render on Chrome and Edge for Windows:
 * the OS ships no flag glyphs, so a visitor there sees the two letters instead,
 * which is exactly what a flag switcher is meant to replace. These render
 * everywhere because they are just shapes.
 *
 * The English entry is the Union flag: the site prices in euro and its other six
 * locales are European. It is one line in FLAGS to change.
 */
export function LocaleFlag({ locale, className }: { locale: Locale; className?: string }) {
  return (
    <span
      // The hairline is an outer ring, not an inset one: an inset shadow paints
      // under the SVG child, so it is invisible. It needs to be strong because
      // the flags that carry white at the top (Poland, Czechia, Italy) sit on a
      // cream drawer and a white panel, where plain white has no edge at all and
      // Poland reads as a solid red bar.
      className={
        'inline-block overflow-hidden rounded-[3px] ring-1 ring-black/35 ' +
        (className ?? 'h-4 w-6')
      }
      aria-hidden
    >
      <svg viewBox="0 0 24 16" className="block h-full w-full" preserveAspectRatio="none">
        {FLAGS[locale]}
      </svg>
    </span>
  );
}

const FLAGS: Record<Locale, React.ReactNode> = {
  // Union flag, simplified: field, saltire, cross.
  en: (
    <>
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0 L24 16 M24 0 L0 16" stroke="#ffffff" strokeWidth="3.2" />
      <path d="M0 0 L24 16 M24 0 L0 16" stroke="#c8102e" strokeWidth="1.6" />
      <path d="M12 0 V16 M0 8 H24" stroke="#ffffff" strokeWidth="5.3" />
      <path d="M12 0 V16 M0 8 H24" stroke="#c8102e" strokeWidth="3.2" />
    </>
  ),
  // Green, white, red, vertical.
  it: (
    <>
      <rect width="8" height="16" fill="#009246" />
      <rect x="8" width="8" height="16" fill="#ffffff" />
      <rect x="16" width="8" height="16" fill="#ce2b37" />
    </>
  ),
  // White over red.
  pl: (
    <>
      <rect width="24" height="8" fill="#ffffff" />
      <rect y="8" width="24" height="8" fill="#dc143c" />
    </>
  ),
  // Black, red, gold.
  de: (
    <>
      <rect width="24" height="5.33" fill="#000000" />
      <rect y="5.33" width="24" height="5.33" fill="#dd0000" />
      <rect y="10.66" width="24" height="5.34" fill="#ffce00" />
    </>
  ),
  // White, blue, red.
  ru: (
    <>
      <rect width="24" height="5.33" fill="#ffffff" />
      <rect y="5.33" width="24" height="5.33" fill="#0039a6" />
      <rect y="10.66" width="24" height="5.34" fill="#d52b1e" />
    </>
  ),
  // White over red, blue wedge from the hoist.
  cs: (
    <>
      <rect width="24" height="8" fill="#ffffff" />
      <rect y="8" width="24" height="8" fill="#d7141a" />
      <path d="M0 0 L10 8 L0 16 Z" fill="#11457e" />
    </>
  ),
  // Blue, yellow, red, vertical.
  ro: (
    <>
      <rect width="8" height="16" fill="#002b7f" />
      <rect x="8" width="8" height="16" fill="#fcd116" />
      <rect x="16" width="8" height="16" fill="#ce1126" />
    </>
  ),
};
