import { money } from '@/lib/utils';
import type { Trip } from '@/lib/types';
import type { Locale } from '@/i18n/routing';

/**
 * Home showcase strip.
 *
 * Every tile must show a photograph that belongs to the item it links to, so the
 * strip takes only the owner's own photographs: the generated stand-ins that fill
 * out the rest of a gallery are skipped, and a trip that has none is left out
 * rather than shown behind someone else's picture.
 */

export interface ShowcaseTile {
  href: string;
  image: string;
  alt: string;
  title: string;
  meta: string;
}

/** Generated stand-ins are named `<slug>-gen<n>.webp`; everything else is the owner's. */
const GENERATED = /-gen\d+\.[a-z0-9]+$/i;

export function firstRealPhoto(trip: Trip): { index: number; src: string } | null {
  const images = trip.images ?? [];
  const index = images.findIndex((src) => Boolean(src) && !GENERATED.test(src));
  return index === -1 ? null : { index, src: images[index] };
}

export function tripShowcaseTiles(
  trips: Trip[],
  locale: Locale,
  labels: { day: string; days: string },
  limit = 5,
): ShowcaseTile[] {
  return trips
    .flatMap((trip): ShowcaseTile[] => {
      const photo = firstRealPhoto(trip);
      if (!photo) return [];
      const title = trip.title_i18n[locale] ?? trip.title_i18n.en;
      const alt =
        trip.images_alt_i18n?.[locale]?.[photo.index] ?? trip.images_alt?.[photo.index] ?? title;
      const duration = `${trip.duration_days} ${trip.duration_days === 1 ? labels.day : labels.days}`;
      return [
        {
          href: `/${locale}/trips/${trip.slug}`,
          image: photo.src,
          alt,
          title,
          meta: `${money(trip.price, locale)} · ${duration}`,
        },
      ];
    })
    .slice(0, limit);
}
