import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { FaqAccordion } from '@/components/faq-accordion';
import { isLocale, type Locale } from '@/i18n/routing';
import { localizedAlternates } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: isLocale(locale) ? locale : 'en', namespace: 'faqPage' });
  const active: Locale = isLocale(locale) ? locale : 'en';
  return { title: t('metaTitle'), alternates: localizedAlternates(active, '/faq') };
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);

  const [t, common, faq] = await Promise.all([
    getTranslations('faqPage'),
    getTranslations('common'),
    getTranslations('faq'),
  ]);

  const items = [1, 2, 3, 4].map((index) => ({
    question: faq(`q${index}` as 'q1'),
    answer: faq(`a${index}` as 'a1'),
  }));

  return (
    <div className="bg-canvas pb-16">
      <div className="border-b border-slate-200 bg-white">
        <div className="container py-8">
          <Breadcrumbs locale={locale} items={[{ label: common('breadcrumbHome'), href: `/${locale}` }, { label: t('title') }]} />
          <h1 className="mt-4 font-serif text-3xl font-semibold text-brand-900 md:text-4xl">{t('title')}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{t('subtitle')}</p>
        </div>
      </div>
      <div className="container py-10">
        <FaqAccordion items={items} />
      </div>
    </div>
  );
}
