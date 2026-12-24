import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { HotelCard } from '@/components/cards';
import { HotelFilters } from '@/components/hotels/hotel-filters';
import { getDestinations, getHotels } from '@/lib/data';
import { isLocale, type Locale } from '@/i18n/routing';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: isLocale(locale) ? locale : 'en', namespace: 'hotels' });
  return { title: t('metaTitle'), description: t('metaDescription') };
}

export default async function HotelsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ city?: string; price?: string; rating?: string; room?: string }>;
}) {
  const { locale: raw } = await params;
  const filters = await searchParams;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);

  const [t, common, destinations, hotels] = await Promise.all([
    getTranslations('hotels'),
    getTranslations('common'),
    getDestinations(),
    getHotels(filters),
  ]);

  const cityName = (destinationId: string | null) => {
    const found = destinations.find((item) => item.id === destinationId);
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
            <HotelFilters cities={destinations.map((item) => ({ value: item.slug, label: item.name_i18n[locale] ?? item.name_i18n.en }))} />
          </aside>
          <div>
            <p className="mb-4 text-sm text-slate-500">{common('resultsCount', { count: hotels.length })}</p>
            {hotels.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <p className="font-serif text-lg font-semibold text-brand-900">{common('noResults')}</p>
                <p className="mt-2 text-sm text-slate-600">{common('noResultsText')}</p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {hotels.map((hotel) => (
                  <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                    locale={locale}
                    cityLabel={cityName(hotel.destination_id)}
                    labels={{ perNight: t('perNightShort'), view: common('viewDetails') }}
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
