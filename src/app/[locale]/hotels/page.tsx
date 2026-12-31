import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { HotelCard } from '@/components/cards';
import { HotelFilters } from '@/components/hotels/hotel-filters';
import { getDestinationsResult, getHotelsResult } from '@/lib/data';
import { isLocale, type Locale } from '@/i18n/routing';
import { localizedAlternates } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: isLocale(locale) ? locale : 'en', namespace: 'hotels' });
  const active: Locale = isLocale(locale) ? locale : 'en';
  return { title: t('metaTitle'), description: t('metaDescription'), alternates: localizedAlternates(active, '/hotels') };
}

export default async function HotelsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ city?: string; price?: string; rating?: string; room?: string; type?: string }>;
}) {
  const { locale: raw } = await params;
  const filters = await searchParams;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);

  const [t, common, destinations, hotels] = await Promise.all([
    getTranslations('hotels'),
    getTranslations('common'),
    getDestinationsResult(),
    getHotelsResult(filters),
  ]);
  // Amenity keys are stored untranslated; the card prints these labels instead.
  const amenityLabels = t.raw('amenitiesList') as Record<string, string>;

  if (!destinations.ok || !hotels.ok) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-container flex-col items-center justify-center px-6 text-center">
        <p className="text-body text-stone">{common('error')}</p>
        <a href={`/${locale}/hotels`} className="mt-6 inline-flex h-12 items-center rounded-control bg-brand-700 px-6 text-label font-medium text-cream">
          {common('reset')}
        </a>
      </div>
    );
  }

  const destinationRows = destinations.data;
  const hotelRows = hotels.data;

  const cityName = (destinationId: string | null) => {
    const found = destinationRows.find((item) => item.id === destinationId);
    return found ? found.name_i18n[locale] ?? found.name_i18n.en : '';
  };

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
            <HotelFilters cities={destinationRows.map((item) => ({ value: item.slug, label: item.name_i18n[locale] ?? item.name_i18n.en }))} />
          </aside>
          <div>
            <p className="mb-4 text-sm text-slate-500">{common('resultsCount', { count: hotelRows.length })}</p>
            {hotelRows.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <p className="font-serif text-lg font-semibold text-brand-900">{common('noResults')}</p>
                <p className="mt-2 text-sm text-slate-600">{t('noResultsText')}</p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {hotelRows.map((hotel) => (
                  <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                    locale={locale}
                    cityLabel={cityName(hotel.destination_id)}
                    labels={{ perNight: t('perNightShort'), view: common('viewDetails'), starClass: t('starClass') }}
                    amenityLabels={amenityLabels}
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
