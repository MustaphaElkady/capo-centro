import Image from 'next/image';
import Link from 'next/link';
import { Clock, MapPin, Star, Users } from 'lucide-react';
import { cn, money } from '@/lib/utils';
import type { Locale } from '@/i18n/routing';
import type { Destination, Hotel, Trip } from '@/lib/types';

export function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-0.5', className)} aria-label={`${rating}/5`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn('h-3.5 w-3.5', index < Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-300')}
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
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lift">
      <Link href={`/${locale}/trips/${trip.slug}`} className="relative block aspect-[4/3] overflow-hidden">
        <Image
          src={trip.images[0]}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute start-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-700">
          {categoryLabel}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-lg font-semibold leading-snug text-brand-900">
          <Link href={`/${locale}/trips/${trip.slug}`} className="hover:text-brand-700">{title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{trip.overview_i18n[locale] ?? trip.overview_i18n.en}</p>
        <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden />{trip.duration_days} {labels.days}</span>
        </div>
        <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-slate-400">{labels.from}</p>
            <p className="font-serif text-xl font-semibold text-brand-700">{money(trip.price, locale)}</p>
          </div>
          <Link
            href={`/${locale}/trips/${trip.slug}`}
            className="rounded-full bg-brand-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-700"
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
      className="group relative flex aspect-[3/4] overflow-hidden rounded-2xl shadow-card"
    >
      <Image src={destination.image_url} alt={name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-900/85 via-brand-900/20 to-transparent" />
      <div className="relative mt-auto w-full p-5 text-white">
        <h3 className="font-serif text-2xl font-semibold">{name}</h3>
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
}: {
  hotel: Hotel;
  locale: Locale;
  cityLabel: string;
  labels: { perNight: string; view: string };
}) {
  const name = hotel.name_i18n[locale] ?? hotel.name_i18n.en;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lift">
      <Link href={`/${locale}/hotels/${hotel.slug}`} className="relative block aspect-[16/10] overflow-hidden">
        <Image src={hotel.images[0]} alt={name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute end-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-brand-700">
          {money(hotel.price_per_night, locale)} {labels.perNight}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2">
          <Stars rating={hotel.stars} />
          <span className="text-xs text-slate-500">{hotel.stars}/5</span>
        </div>
        <h3 className="mt-2 font-serif text-lg font-semibold text-brand-900">
          <Link href={`/${locale}/hotels/${hotel.slug}`} className="hover:text-brand-700">{name}</Link>
        </h3>
        <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5" aria-hidden />
          {cityLabel}
        </p>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">{hotel.description_i18n[locale] ?? hotel.description_i18n.en}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {(hotel.amenities_i18n[locale] ?? hotel.amenities_i18n.en).slice(0, 3).map((amenity) => (
            <span key={amenity} className="rounded-full bg-sand-100 px-2.5 py-1 text-[11px] font-medium text-brand-800">{amenity}</span>
          ))}
        </div>
        <Link
          href={`/${locale}/hotels/${hotel.slug}`}
          className="mt-5 inline-flex items-center justify-center rounded-full bg-brand-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-700"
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
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
      <div className="relative aspect-[16/9]">
        <Image src={image} alt={name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
      </div>
      <div className="p-5">
        <h3 className="font-serif text-lg font-semibold text-brand-900">{name}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <Users className="h-3.5 w-3.5" aria-hidden />
            {labels.upTo}
          </span>
          <span className="text-right">
            <span className="block font-serif text-xl font-semibold text-brand-700">{money(price, locale)}</span>
            <span className="text-[11px] uppercase tracking-wide text-slate-400">{labels.oneWay}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
