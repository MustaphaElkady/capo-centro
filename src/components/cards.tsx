import Image from 'next/image';
import Link from 'next/link';
import { Clock, MapPin, Star, Users } from 'lucide-react';
import { cn, money, text } from '@/lib/utils';
import type { Locale } from '@/i18n/routing';
import type { Destination, Hotel, Trip } from '@/lib/types';

export function Stars({ rating, className, label }: { rating: number; className?: string; label?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-0.5', className)} aria-label={label ?? `${rating}/5`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn('h-3.5 w-3.5', index < Math.round(rating) ? 'fill-sunset-500 text-sunset-500' : 'text-line')}
          aria-hidden
        />
      ))}
    </span>
  );
}

export function TripCard({
  trip,
  locale,
  categoryLabel,
  labels,
}: {
  trip: Trip;
  locale: Locale;
  categoryLabel: string;
  labels: { days: string; from: string; view: string };
}) {
  const title = trip.title_i18n[locale] ?? trip.title_i18n.en;
  return (
    <article className="group surface card-lift flex h-full flex-col overflow-hidden">
      <Link href={`/${locale}/trips/${trip.slug}`} className="relative block aspect-[4/3] overflow-hidden">
        <Image
          src={trip.images[0]}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-image ease-smooth group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
        />
        <span className="absolute start-3 top-3 rounded-chip bg-paper/95 px-2.5 py-1 text-overline font-semibold text-brand-700 shadow-card">
          {categoryLabel}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-subheading font-medium text-brand-900 text-balance">
          <Link href={`/${locale}/trips/${trip.slug}`} className="transition-colors duration-micro hover:text-brand-700">{title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-small text-stone">{trip.overview_i18n[locale] ?? trip.overview_i18n.en}</p>
        <div className="mt-4 flex items-center gap-4 text-small text-stone">
          <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" aria-hidden />{trip.duration_days} {labels.days}</span>
        </div>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
          <div>
            <p className="text-overline uppercase tracking-[0.14em] text-stone">{labels.from}</p>
            <p className="font-serif text-heading font-medium tabular-nums text-brand-700">{money(trip.price, locale)}</p>
          </div>
          <Link
            href={`/${locale}/trips/${trip.slug}`}
            className="inline-flex h-11 items-center justify-center rounded-control bg-brand-700 px-4 text-small font-medium text-cream transition-colors duration-hover ease-smooth hover:bg-brand-500"
          >
            {labels.view}
          </Link>
        </div>
      </div>
    </article>
  );
}

export function DestinationCard({
  destination,
  locale,
  tripCount,
  label,
}: {
  destination: Destination;
  locale: Locale;
  tripCount: number;
  label: string;
}) {
  const name = destination.name_i18n[locale] ?? destination.name_i18n.en;
  return (
    <Link
      href={`/${locale}/destinations/${destination.slug}`}
      className="group card-lift relative flex aspect-[3/4] overflow-hidden rounded-card bg-sand-100 shadow-card"
    >
      <Image src={destination.image_url} alt={text(destination.image_alt_i18n ?? null, locale) || name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-image ease-smooth group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-900/85 via-brand-900/20 to-transparent" />
      <div className="relative mt-auto w-full p-5 text-white">
        <h3 className="font-serif text-subheading font-medium text-balance">{name}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-white/80">
          <MapPin className="h-3.5 w-3.5" aria-hidden />
          {label.replace('{count}', String(tripCount))}
        </p>
      </div>
    </Link>
  );
}

export function HotelCard({
  hotel,
  locale,
  cityLabel,
  labels,
  amenityLabels = {},
}: {
  hotel: Hotel;
  locale: Locale;
  cityLabel: string;
  labels: { perNight: string; view: string; starClass: string };
  /** Translated amenity labels keyed by the stored key ("beachfront", "pool", ...). */
  amenityLabels?: Record<string, string>;
}) {
  const name = hotel.name_i18n[locale] ?? hotel.name_i18n.en;
  // The column holds keys ("beachfront", "pool"), not labels, and it only has the
  // four original locales: the card was printing the raw English key everywhere.
  // Translate each key and keep the key itself as the fallback for anything new.
  const amenities = (hotel.amenities_i18n[locale] ?? hotel.amenities_i18n.en ?? Object.values(hotel.amenities_i18n)[0] ?? []) as string[];
  return (
    <article className="group surface card-lift flex h-full flex-col overflow-hidden">
      <Link href={`/${locale}/hotels/${hotel.slug}`} className="relative block aspect-[4/3] overflow-hidden">
        <Image src={hotel.images[0]} alt={name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-image ease-smooth group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none" />
        <span className="absolute end-3 top-3 rounded-chip bg-paper/95 px-2.5 py-1 text-overline font-semibold text-brand-700 shadow-card">
          {money(hotel.price_per_night, locale)} {labels.perNight}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2">
          <Stars rating={hotel.stars} label={labels.starClass.replace('%count', String(hotel.stars))} />
          <span className="text-small text-stone">{labels.starClass.replace('%count', String(hotel.stars))}</span>
        </div>
        <h3 className="mt-2 font-serif text-subheading font-medium text-brand-900 text-balance">
          <Link href={`/${locale}/hotels/${hotel.slug}`} className="transition-colors duration-micro hover:text-brand-700">{name}</Link>
        </h3>
        <p className="mt-1 inline-flex items-center gap-1.5 text-small text-stone">
          <MapPin className="h-3.5 w-3.5" aria-hidden />
          {cityLabel}
        </p>
        <p className="mt-3 line-clamp-2 text-small text-stone">{hotel.description_i18n[locale] ?? hotel.description_i18n.en}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {amenities.slice(0, 3).map((amenity) => (
            <span key={amenity} className="rounded-chip bg-sand-100 px-2.5 py-1 text-[11px] font-medium text-brand-800">
              {amenityLabels[amenity] ?? amenity}
            </span>
          ))}
        </div>
        <Link
          href={`/${locale}/hotels/${hotel.slug}`}
          className="mt-5 inline-flex h-11 items-center justify-center rounded-control bg-brand-700 px-4 text-small font-medium text-cream transition-colors duration-hover ease-smooth hover:bg-brand-500"
        >
          {labels.view}
        </Link>
      </div>
    </article>
  );
}

export function VehicleCard({
  name,
  description,
  image,
  price,
  passengers,
  locale,
  labels,
}: {
  name: string;
  description: string;
  image: string;
  price: number;
  passengers: number;
  locale: Locale;
  labels: { upTo: string; oneWay: string };
}) {
  return (
    <article className="surface card-lift overflow-hidden">
      <div className="relative aspect-[16/9]">
        <Image src={image} alt={name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
      </div>
      <div className="p-5">
        <h3 className="font-serif text-subheading font-medium text-brand-900 text-balance">{name}</h3>
        <p className="mt-2 text-small text-stone">{description}</p>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
          <span className="inline-flex items-center gap-1.5 text-small text-stone">
            <Users className="h-3.5 w-3.5" aria-hidden />
            {labels.upTo}
          </span>
          <span className="text-right">
            <span className="block font-serif text-xl font-semibold text-brand-700">{money(price, locale)}</span>
            <span className="text-[11px] uppercase tracking-wide text-stone">{labels.oneWay}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
