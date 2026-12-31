import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { DestinationCard } from '@/components/cards';
import { getDestinationsResult, getTripCounts } from '@/lib/data';
import { isLocale, type Locale } from '@/i18n/routing';
import { localizedAlternates } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const active: Locale = isLocale(locale) ? locale : 'en';
  const t = await getTranslations({ locale: active, namespace: 'destinations' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: localizedAlternates(active, '/destinations'),
  };
}

export default async function DestinationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);

  const [t, common, destinations, counts] = await Promise.all([
    getTranslations('destinations'),
    getTranslations('common'),
    getDestinationsResult(),
    getTripCounts(),
  ]);

  if (!destinations.ok) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-container flex-col items-center justify-center px-6 text-center">
        <p className="text-body text-stone">{common('error')}</p>
        <a href={`/${locale}/destinations`} className="mt-6 inline-flex h-12 items-center rounded-control bg-brand-700 px-6 text-label font-medium text-cream">
          {common('reset')}
        </a>
      </div>
    );
  }

  const rows = destinations.data;

  return (
    <div className="bg-canvas">
      <div className="border-b border-slate-200 bg-white">
        <div className="container py-8">
          <Breadcrumbs locale={locale} items={[{ label: common('breadcrumbHome'), href: `/${locale}` }, { label: t('metaTitle') }]} />
          <h1 className="mt-4 font-serif text-3xl font-semibold text-brand-900 md:text-4xl">{t('metaTitle')}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{t('indexSubtitle')}</p>
        </div>
      </div>

      <div className="container py-10">
        {rows.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="font-serif text-lg font-semibold text-brand-900">{common('noResults')}</p>
            <p className="mt-2 text-sm text-slate-600">{common('noResultsText')}</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rows.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                locale={locale}
                tripCount={counts[destination.slug] ?? 0}
                label={common('tripsCount', { count: counts[destination.slug] ?? 0 })}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
