import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { CalendarDays, Coins, Languages, Plane } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { DestinationCard, HotelCard, TripCard } from '@/components/cards';
import { Section, SectionHeading } from '@/components/section';
import { getDestination, getDestinationResult, getDestinationsResult, getHotels, getTrips } from '@/lib/data';
import { isLocale, type Locale } from '@/i18n/routing';
import { facts, list, text } from '@/lib/utils';
import { localizedAlternates } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const destination = await getDestination(slug);
  if (!destination) return {};
  const active = isLocale(locale) ? locale : 'en';
  return {
    title: text(destination.name_i18n, active),
    description: text(destination.description_i18n, active).slice(0, 160),
    alternates: localizedAlternates(active, `/destinations/${slug}`),
  };
}

export default async function DestinationPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);

  const destinationResult = await getDestinationResult(slug);
  if (!destinationResult.ok) {
    const t = await getTranslations('common');
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-container flex-col items-center justify-center px-6 text-center">
        <p className="text-body text-stone">{t('error')}</p>
        <a href={`/${locale}/destinations/${slug}`} className="mt-6 inline-flex h-12 items-center rounded-control bg-brand-700 px-6 text-label font-medium text-cream">
          {t('reset')}
        </a>
      </div>
    );
  }
  if (!destinationResult.data) notFound();
  const destination = destinationResult.data;

  const [t, common, tripsT, hotelsT, allResult, trips, hotels] = await Promise.all([
    getTranslations('destinations'),
    getTranslations('common'),
    getTranslations('trips'),
    getTranslations('hotels'),
    getDestinationsResult(),
    getTrips({ destination: slug }),
    getHotels({ city: slug }),
  ]);
  // Amenity keys are stored untranslated; the card prints these labels instead.
  const amenityLabels = hotelsT.raw('amenitiesList') as Record<string, string>;

  if (!allResult.ok) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-container flex-col items-center justify-center px-6 text-center">
        <p className="text-body text-stone">{common('error')}</p>
        <a href={`/${locale}/destinations/${slug}`} className="mt-6 inline-flex h-12 items-center rounded-control bg-brand-700 px-6 text-label font-medium text-cream">
          {common('reset')}
        </a>
      </div>
    );
  }
  const all = allResult.data;

  const name = text(destination.name_i18n, locale);
  const quickFacts = facts(destination.quick_facts_i18n, locale);
  const highlights = list(destination.highlights_i18n, locale);

  const factCards = quickFacts
    ? [
        { icon: CalendarDays, label: t('bestTime'), value: quickFacts.best_time },
        { icon: Plane, label: t('gettingThere'), value: quickFacts.getting_there },
        { icon: Languages, label: t('language'), value: quickFacts.language },
        { icon: Coins, label: t('currency'), value: quickFacts.currency },
      ]
    : [];

  return (
    <div className="bg-canvas pb-16">
      <section className="relative h-[380px] w-full overflow-hidden bg-brand-900 md:h-[440px]">
        <Image src={destination.image_url} alt={text(destination.image_alt_i18n ?? null, locale) || name} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-brand-900/40 bg-gradient-to-t from-brand-900/95 via-brand-900/60 to-brand-900/30" />
        <div className="container relative flex h-full flex-col justify-end pb-10 text-white">
          <Breadcrumbs
            locale={locale}
            items={[
              { label: common('breadcrumbHome'), href: `/${locale}` },
              { label: t('metaTitle'), href: `/${locale}/trips` },
              { label: name },
            ]}
          />
          <h1 className="mt-3 font-serif text-4xl font-semibold text-white md:text-5xl">{name}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/85">{text(destination.description_i18n, locale)}</p>
        </div>
      </section>

      <Section tone="canvas">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-brand-900">{t('highlights')}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {highlights.map((highlight) => (
                <li key={highlight} className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="font-serif text-lg font-semibold text-brand-900">{t('quickFacts')}</h2>
            <dl className="mt-4 space-y-4">
              {factCards.map((fact) => (
                <div key={fact.label} className="flex gap-3">
                  <fact.icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                  <div>
                    <dt className="text-[11px] uppercase tracking-wide text-slate-400">{fact.label}</dt>
                    <dd className="text-sm text-slate-700">{fact.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading align="start" title={t('tripsIn', { name })} />
        {trips.length === 0 ? (
          <p className="text-sm text-slate-600">{t('noTrips')}</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trips.map((trip) => (
              <TripCard
                key={trip.id}
                trip={trip}
                locale={locale}
                categoryLabel={tripsT(`categories.${trip.category}`)}
                labels={{ days: common('days'), from: common('startingFrom'), view: common('readMore') }}
              />
            ))}
          </div>
        )}
      </Section>

      <Section tone="sand">
        <SectionHeading align="start" title={t('hotelsIn', { name })} />
        {hotels.length === 0 ? (
          <p className="text-sm text-slate-600">{t('noHotels')}</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hotels.map((hotel) => (
              <HotelCard
                key={hotel.id}
                hotel={hotel}
                locale={locale}
                cityLabel={name}
                labels={{ perNight: hotelsT('perNightShort'), view: common('viewDetails'), starClass: hotelsT('starClass') }}
                amenityLabels={amenityLabels}
              />
            ))}
          </div>
        )}
      </Section>

      <Section tone="canvas">
        <SectionHeading align="start" title={t('explore')} />
        <div className="grid gap-5 sm:grid-cols-3">
          {all
            .filter((item) => item.slug !== destination.slug)
            .map((item) => (
              <DestinationCard
                key={item.id}
                destination={item}
                locale={locale}
                tripCount={0}
                label={t('tripsIn', { name: item.name_i18n[locale] ?? item.name_i18n.en })}
              />
            ))}
        </div>
      </Section>
    </div>
  );
}
