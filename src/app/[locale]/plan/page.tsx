import Link from 'next/link';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, Clock, MapPin, MessageCircle } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { Section } from '@/components/section';
import { getDestinations, getTrips } from '@/lib/data';
import { isLocale, type Locale } from '@/i18n/routing';
import { localizedAlternates } from '@/lib/seo';
import { money, text, whatsappLink } from '@/lib/utils';
import { whatsappNumber } from '@/lib/site';

export const dynamic = 'force-dynamic';

const LENGTHS = [3, 5, 7, 10, 14];

type Stop = {
  slug: string;
  name: string;
  nights: number;
  from: number;
  tripSlug: string;
  tripTitle: string;
  tripPrice: number;
  tripDays: number;
};

/**
 * A route built from the trips we actually run, laid out across the days the
 * visitor has. No availability claim and no price total: each stop shows the
 * price of the trip that fills it, and the note under the plan says plainly
 * that dates are confirmed with the owner before anything is reserved.
 */
function buildRoute(
  days: number,
  destinations: { id: string; slug: string; name: string }[],
  trips: { slug: string; title: string; price: number; duration_days: number; destination_id: string | null }[]
): Stop[] {
  const byDestination = destinations
    .map((destination) => ({
      destination,
      trips: trips.filter((trip) => trip.destination_id === destination.id),
    }))
    .filter((group) => group.trips.length > 0)
    .sort((a, b) => b.trips.length - a.trips.length);

  if (byDestination.length === 0) return [];

  const stops = byDestination.slice(0, Math.max(1, Math.min(byDestination.length, days)));
  const nights = new Array(stops.length).fill(1) as number[];
  let remaining = days - stops.length;
  let cursor = 0;
  while (remaining > 0) {
    nights[cursor % stops.length] += 1;
    remaining -= 1;
    cursor += 1;
  }

  return stops.map((group, index) => {
    const trip = group.trips[0];
    return {
      slug: group.destination.slug,
      name: group.destination.name,
      nights: nights[index],
      from: 0,
      tripSlug: trip.slug,
      tripTitle: trip.title,
      tripPrice: trip.price,
      tripDays: trip.duration_days,
    };
  });
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const active: Locale = isLocale(locale) ? locale : 'en';
  const t = await getTranslations({ locale: active, namespace: 'planPage' });
  return { title: t('metaTitle'), alternates: localizedAlternates(active, '/plan') };
}

export default async function PlanPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ days?: string }>;
}) {
  const { locale: raw } = await params;
  const { days: daysParam } = await searchParams;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);

  const requested = Number.parseInt(daysParam ?? '', 10);
  const days = Number.isFinite(requested) ? Math.min(21, Math.max(2, requested)) : 7;

  const [t, common, destinations, trips] = await Promise.all([
    getTranslations('planPage'),
    getTranslations('common'),
    getDestinations(),
    getTrips(),
  ]);

  const route = buildRoute(
    days,
    destinations.map((destination) => ({
      id: destination.id,
      slug: destination.slug,
      name: destination.name_i18n[locale] ?? destination.name_i18n.en,
    })),
    trips.map((trip) => ({
      slug: trip.slug,
      title: text(trip.title_i18n, locale),
      price: trip.price,
      duration_days: trip.duration_days,
      destination_id: trip.destination_id,
    }))
  );

  const planSummary = route
    .map((stop) => `${stop.name} (${stop.nights} ${common('nights').toLowerCase()})`)
    .join(' · ');
  const whatsappHref = whatsappLink(
    whatsappNumber,
    `${t('heading')} — ${days} ${common('days')}: ${planSummary}`
  );

  let dayCursor = 1;

  return (
    <div className="bg-paper">
      <div className="border-b border-line">
        <div className="container pb-10 pt-8 md:pb-14">
          <Breadcrumbs
            locale={locale}
            items={[
              { label: common('breadcrumbHome'), href: `/${locale}` },
              { label: t('metaTitle') },
            ]}
          />
          <span aria-hidden className="mt-8 block h-px w-14 bg-sunset-700" />
          <h1 className="mt-5 max-w-[20ch] font-serif text-display-l font-medium leading-[1.02] tracking-[-0.02em] text-brand-900 text-balance md:text-display-xl">
            {t('title')}
          </h1>
          <p className="mt-4 max-w-measure text-body text-stone">{t('subtitle')}</p>

          <div className="mt-8 flex flex-wrap gap-2">
            {LENGTHS.map((length) => {
              const active = length === days;
              return (
                <Link
                  key={length}
                  href={`/${locale}/plan?days=${length}`}
                  aria-current={active ? 'true' : undefined}
                  className={`inline-flex h-11 items-center rounded-chip border px-4 text-small font-medium transition-colors duration-hover ease-smooth ${
                    active
                      ? 'border-brand-700 bg-brand-700 text-cream'
                      : 'border-line text-brand-800 hover:border-brand-700'
                  }`}
                >
                  {length} {common('days')}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <Section tone="canvas">
        <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
          <h2 className="font-serif text-heading font-medium text-brand-900">{t('heading')}</h2>
          <span className="section-index shrink-0">
            {days} {common('days')}
          </span>
        </div>

        <ol className="mt-8 space-y-0">
          {route.map((stop) => {
            const from = dayCursor;
            const to = dayCursor + stop.nights - 1;
            dayCursor = to + 1;
            return (
              <li key={stop.slug} className="border-b border-line py-6 first:border-t">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <p className="section-index">
                      {from === to
                        ? `${common('day')} ${from}`
                        : `${common('day')} ${from}–${to}`}
                    </p>
                    <h3 className="mt-2 font-serif text-subheading font-medium text-brand-900">
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-brand-600" aria-hidden />
                        {stop.name}
                      </span>
                    </h3>
                    <p className="mt-1 text-small text-stone">
                      {t('nightsIn', { count: stop.nights })} {stop.name}
                    </p>
                  </div>
                  <div className="sm:text-end">
                    <Link
                      href={`/${locale}/trips/${stop.tripSlug}`}
                      className="inline-flex items-center gap-2 font-serif text-lead text-brand-800 transition-colors duration-micro hover:text-brand-600"
                    >
                      {stop.tripTitle}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
                    </Link>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-small text-stone">
                      <Clock className="h-3.5 w-3.5" aria-hidden />
                      {stop.tripDays} {common('days')}
                    </p>
                    <p className="mt-1 font-serif text-lead font-medium tabular-nums text-brand-800">
                      {money(stop.tripPrice, locale)}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-measure text-small text-stone">{t('note')}</p>
          <Link
            href={`/${locale}/planner`}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-control border border-brand-700 px-6 text-label font-semibold text-brand-700 transition-colors duration-micro hover:bg-brand-50"
          >
            {t('talkCta')}
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-control bg-whatsapp px-6 text-label font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            {t('cta')}
          </a>
        </div>
      </Section>
    </div>
  );
}
