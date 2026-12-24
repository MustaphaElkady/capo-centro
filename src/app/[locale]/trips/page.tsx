import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { TripCard } from '@/components/cards';
import { TripFilters } from '@/components/trips/trip-filters';
import { getDestinations, getTrips } from '@/lib/data';
import { isLocale, type Locale } from '@/i18n/routing';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: isLocale(locale) ? locale : 'en', namespace: 'trips' });
  return { title: t('metaTitle'), description: t('metaDescription') };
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
    getDestinations(),
    getTrips({ destination, category }),
  ]);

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
              destinations={destinations.map((item) => ({ value: item.slug, label: item.name_i18n[locale] ?? item.name_i18n.en }))}
              categories={(['water-sports', 'adventure', 'culture', 'history'] as const).map((value) => ({
                value,
                label: tripsT(value),
              }))}
            />
          </aside>

          <div>
            <p className="mb-4 text-sm text-slate-500">{common('resultsCount', { count: trips.length })}</p>
            {trips.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <p className="font-serif text-lg font-semibold text-brand-900">{common('noResults')}</p>
                <p className="mt-2 text-sm text-slate-600">{common('noResultsText')}</p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {trips.map((trip) => (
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
