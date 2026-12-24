import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { TripCard } from '@/components/cards';
import { TripFilters } from '@/components/trips/trip-filters';
import { getDestinationsResult, getTripsResult } from '@/lib/data';
import { isLocale, type Locale } from '@/i18n/routing';
import { localizedAlternates } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: isLocale(locale) ? locale : 'en', namespace: 'trips' });
  const active: Locale = isLocale(locale) ? locale : 'en';
  return { title: t('metaTitle'), description: t('metaDescription'), alternates: localizedAlternates(active, '/trips') };
}

export default async function TripsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ destination?: string; category?: string }>;
}) {
  const { locale: raw } = await params;
  const { destination, category } = await searchParams;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);

  const [t, common, tripsT, destinations, trips] = await Promise.all([
    getTranslations('trips'),
    getTranslations('common'),
    getTranslations('trips.categories'),
    getDestinationsResult(),
    getTripsResult({ destination, category }),
  ]);

  if (!destinations.ok || !trips.ok) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-container flex-col items-center justify-center px-6 text-center">
        <p className="text-body text-stone">{common('error')}</p>
        <a href={`/${locale}/trips`} className="mt-6 inline-flex h-12 items-center rounded-control bg-sunset-700 px-6 text-label font-medium text-cream">
          {common('reset')}
        </a>
      </div>
    );
  }

  const destinationRows = destinations.data;
  const tripRows = trips.data;

  return (
    <div className="bg-canvas">
      <div className="border-b border-slate-200 bg-white">
        <div className="container py-8">
          <Breadcrumbs locale={locale} items={[{ label: common('breadcrumbHome'), href: `/${locale}` }, { label: t('title') }]} />
          <h1 className="mt-4 font-serif text-3xl font-semibold text-brand-900 md:text-4xl">{t('title')}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{t('subtitle')}</p>
        </div>
      </div>

      <div className="container py-10">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside>
            <TripFilters
              destinations={destinationRows.map((item) => ({ value: item.slug, label: item.name_i18n[locale] ?? item.name_i18n.en }))}
              categories={(['water-sports', 'adventure', 'culture', 'history'] as const).map((value) => ({
                value,
                label: tripsT(value),
              }))}
            />
          </aside>

          <div>
            <p className="mb-4 text-sm text-slate-500">{common('resultsCount', { count: tripRows.length })}</p>
            {tripRows.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <p className="font-serif text-lg font-semibold text-brand-900">{common('noResults')}</p>
                <p className="mt-2 text-sm text-slate-600">{common('noResultsText')}</p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {tripRows.map((trip) => (
                  <TripCard
                    key={trip.id}
                    trip={trip}
                    locale={locale}
                    categoryLabel={tripsT(trip.category)}
                    labels={{ days: common('days'), from: common('startingFrom'), view: common('readMore') }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
