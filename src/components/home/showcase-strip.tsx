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
 */
export function ShowcaseStrip({ title, tiles }: { title: string; tiles: ShowcaseTile[] }) {
  if (tiles.length === 0) return null;

  const copy = (variant: 'primary' | 'repeat') => (
    <ul
      className="flex shrink-0 items-stretch gap-4 pe-4"
      aria-hidden={variant === 'repeat' ? true : undefined}
    >
      {tiles.map((tile) => (
        <li key={`${variant}-${tile.href}`} className="w-[248px] shrink-0 sm:w-[300px] lg:w-[340px]">
          <Link
            href={tile.href}
            tabIndex={variant === 'repeat' ? -1 : undefined}
            className="group/tile relative block h-[184px] overflow-hidden rounded-card border border-line bg-brand-900 shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-[200px] lg:h-[224px]"
          >
            <Image
              src={tile.image}
              alt={tile.alt}
              fill
              sizes="(max-width: 640px) 248px, (max-width: 1024px) 300px, 340px"
              className="object-cover transition duration-700 group-hover/tile:scale-[1.04] motion-reduce:transition-none"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/90 via-brand-950/55 to-transparent px-4 pb-3.5 pt-10">
              <span className="block text-small font-medium leading-5 text-cream">{tile.title}</span>
              <span className="mt-1 block text-overline uppercase tracking-[0.14em] text-gold">{tile.meta}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="home-showcase" className="bg-paper py-10 md:py-12">
      <div className="container">
        <h2 id="home-showcase" className="font-serif text-subheading font-medium text-brand-900">
          {title}
        </h2>
      </div>
      <div className="group mt-5 overflow-hidden motion-reduce:overflow-x-auto motion-reduce:pb-3">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none">
          {copy('primary')}
          {copy('repeat')}
        </div>
      </div>
    </section>
  );
}
