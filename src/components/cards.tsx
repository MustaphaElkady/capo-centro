import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin, Star, Users } from 'lucide-react';
import { cn, money, text } from '@/lib/utils';
import type { Locale } from '@/i18n/routing';
import type { Destination, Hotel, Trip } from '@/lib/types';

export function Stars({ rating, className, label }: { rating: number; className?: string; label?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-0.5', className)} aria-label={label ?? `${rating}/5`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn('h-3.5 w-3.5', index < Math.round(rating) ? 'fill-sunset-700 text-sunset-700' : 'text-line')}
          aria-hidden
        />
      ))}
    </span>
  );
}

/**
 * Editorial cards: the photograph is bare, the caption sits under it behind a
 * hairline, and the only colour on the plate is the petrol price. Nothing is
 * boxed, so a row of them reads as a page of plates rather than a grid of tiles.
 */
function CaptionLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-[44px] items-center gap-2 text-small font-medium text-brand-700 transition-colors duration-micro hover:text-brand-500"
    >
      {label}
      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
    </Link>
  );
}

export function TripCard({
  trip,
  locale,
  categoryLabel,
  labels,
  featured = false,
}: {
  trip: Trip;
  locale: Locale;
  categoryLabel: string;
  labels: { days: string; from: string; view: string };
  /** The lead plate of a section: wider photograph, larger title. */
  featured?: boolean;
}) {
  const title = trip.title_i18n[locale] ?? trip.title_i18n.en;
  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/${locale}/trips/${trip.slug}`}
        className={`relative block overflow-hidden bg-sand-100 ${featured ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}
      >
        <Image
          src={trip.images[0]}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-image ease-smooth group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
        />
      </Link>
      <div className="mt-4 flex flex-1 flex-col border-t border-line pt-4">
        <p className="section-index">{categoryLabel}</p>
        <h3
          className={`mt-2 font-serif font-medium text-brand-900 text-balance ${featured ? 'text-heading md:text-display-l' : 'text-subheading'}`}
        >
          <Link href={`/${locale}/trips/${trip.slug}`} className="transition-colors duration-micro hover:text-brand-700">
            {title}
          </Link>
        </h3>
        <p className={`mt-2 text-small text-stone ${featured ? 'max-w-measure' : 'line-clamp-2'}`}>
          {trip.overview_i18n[locale] ?? trip.overview_i18n.en}
        </p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-small text-stone">
          <Clock className="h-3.5 w-3.5" aria-hidden />
          {trip.duration_days} {labels.days}
        </p>
        <div className="mt-auto flex items-end justify-between gap-4 border-t border-line pt-3">
          <div>
            <p className="text-overline uppercase tracking-[0.14em] text-stone">{labels.from}</p>
            <p className="font-serif text-heading font-medium tabular-nums text-brand-800">{money(trip.price, locale)}</p>
          </div>
          <CaptionLink href={`/${locale}/trips/${trip.slug}`} label={labels.view} />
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
      className="group relative flex aspect-[3/4] overflow-hidden bg-brand-900"
    >
      <Image
        src={destination.image_url}
        alt={text(destination.image_alt_i18n ?? null, locale) || name}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover transition duration-image ease-smooth group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/25 to-transparent" />
      <div className="relative mt-auto w-full px-5 pb-5 text-cream">
        <span aria-hidden className="mb-3 block h-px w-8 bg-sunset-500" />
        <h3 className="font-serif text-subheading font-medium text-balance">{name}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-small text-cream/85">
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
}: {
  hotel: Hotel;
  locale: Locale;
  cityLabel: string;
  labels: { perNight: string; view: string; starClass: string };
}) {
  const name = hotel.name_i18n[locale] ?? hotel.name_i18n.en;
  return (
    <article className="group flex h-full flex-col">
      <Link href={`/${locale}/hotels/${hotel.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-sand-100">
        <Image
          src={hotel.images[0]}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-image ease-smooth group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
        />
      </Link>
      <div className="mt-4 flex flex-1 flex-col border-t border-line pt-4">
        <div className="flex items-center gap-2">
          <Stars rating={hotel.stars} label={labels.starClass.replace('%count', String(hotel.stars))} />
          <span className="text-small text-stone">{labels.starClass.replace('%count', String(hotel.stars))}</span>
        </div>
        <h3 className="mt-2 font-serif text-subheading font-medium text-brand-900 text-balance">
          <Link href={`/${locale}/hotels/${hotel.slug}`} className="transition-colors duration-micro hover:text-brand-700">
            {name}
          </Link>
        </h3>
        <p className="mt-1 inline-flex items-center gap-1.5 text-small text-stone">
          <MapPin className="h-3.5 w-3.5" aria-hidden />
          {cityLabel}
        </p>
        <p className="mt-3 line-clamp-2 text-small text-stone">{hotel.description_i18n[locale] ?? hotel.description_i18n.en}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {(hotel.amenities_i18n[locale] ?? hotel.amenities_i18n.en).slice(0, 3).map((amenity) => (
            <span key={amenity} className="border border-line px-2 py-1 text-[11px] font-medium text-brand-800">
              {amenity}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-end justify-between gap-4 border-t border-line pt-3">
          <div>
            <p className="text-overline uppercase tracking-[0.14em] text-stone">{labels.perNight}</p>
            <p className="font-serif text-heading font-medium tabular-nums text-brand-800">
              {money(hotel.price_per_night, locale)}
            </p>
          </div>
          <CaptionLink href={`/${locale}/hotels/${hotel.slug}`} label={labels.view} />
        </div>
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
    <article>
      <div className="relative aspect-[16/9] overflow-hidden bg-sand-100">
        <Image src={image} alt={name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
      </div>
      <div className="mt-4 border-t border-line pt-4">
        <h3 className="font-serif text-subheading font-medium text-brand-900 text-balance">{name}</h3>
        <p className="mt-2 text-small text-stone">{description}</p>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
          <span className="inline-flex items-center gap-1.5 text-small text-stone">
            <Users className="h-3.5 w-3.5" aria-hidden />
            {labels.upTo}
          </span>
          <span className="text-right">
            <span className="block font-serif text-xl font-medium tabular-nums text-brand-800">{money(price, locale)}</span>
            <span className="text-[11px] uppercase tracking-wide text-stone">{labels.oneWay}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
