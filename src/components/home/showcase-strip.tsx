import Image from 'next/image';
import Link from 'next/link';
import type { ShowcaseTile } from '@/lib/showcase';

/**
 * A moving strip of the owner's own photographs, directly under the hero.
 *
 * The motion is a CSS transform on a duplicated track: no layout shift, no
 * scroll listener, nothing that touches layout on a frame. It pauses while the
 * pointer is over it and while any tile has keyboard focus, and under
 * prefers-reduced-motion the animation stops entirely and the strip becomes a
 * normal horizontal scroller the visitor moves by hand.
 *
 * Editorial direction: the photograph is bare - no rounded corners, no overlay -
 * and its caption sits under it on paper behind a hairline, the way a plate is
 * captioned in print.
 */
export function ShowcaseStrip({ title, tiles }: { title: string; tiles: ShowcaseTile[] }) {
  if (tiles.length === 0) return null;

  const copy = (variant: 'primary' | 'repeat') => (
    <ul
      className="flex shrink-0 items-stretch gap-6 pe-6"
      aria-hidden={variant === 'repeat' ? true : undefined}
    >
      {tiles.map((tile) => (
        <li key={`${variant}-${tile.href}`} className="w-[248px] shrink-0 sm:w-[300px] lg:w-[340px]">
          <Link
            href={tile.href}
            tabIndex={variant === 'repeat' ? -1 : undefined}
            className="group/tile block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <span className="relative block h-[184px] overflow-hidden bg-sand-100 sm:h-[200px] lg:h-[224px]">
              <Image
                src={tile.image}
                alt={tile.alt}
                fill
                sizes="(max-width: 640px) 248px, (max-width: 1024px) 300px, 340px"
                className="object-cover transition duration-image ease-smooth group-hover/tile:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
              />
            </span>
            <span className="mt-3 block border-t border-line pt-2.5">
              <span className="block font-serif text-lead leading-6 text-brand-900 transition-colors duration-micro group-hover/tile:text-brand-700">
                {tile.title}
              </span>
              <span className="mt-1 block text-overline uppercase tracking-[0.16em] text-stone">{tile.meta}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="home-showcase" className="bg-paper pb-4 pt-12 md:pt-16">
      <div className="container flex items-baseline justify-between gap-4">
        <h2 id="home-showcase" className="font-serif text-subheading font-medium text-brand-900">
          {title}
        </h2>
        <span aria-hidden className="hidden h-px flex-1 bg-line sm:block" />
      </div>
      <div className="group mt-6 overflow-hidden motion-reduce:overflow-x-auto motion-reduce:pb-3">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none">
          {copy('primary')}
          {copy('repeat')}
        </div>
      </div>
    </section>
  );
}
