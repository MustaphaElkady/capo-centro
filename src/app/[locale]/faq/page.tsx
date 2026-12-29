import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { FaqAccordion } from '@/components/faq-accordion';
import { isLocale, type Locale } from '@/i18n/routing';
import { localizedAlternates } from '@/lib/seo';
import { getApprovedFaqs } from '@/lib/data';
import { text } from '@/lib/utils';
import { faqSchema } from '@/lib/schema';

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

  const [t, common, faq, approvedFaqs] = await Promise.all([
    getTranslations('faqPage'),
    getTranslations('common'),
    getTranslations('faq'),
    getApprovedFaqs(),
  ]);

  const items = [1, 2, 3, 4].map((index) => ({
    question: faq(`q${index}` as 'q1'),
    answer: faq(`a${index}` as 'a1'),
  }));

  // Brief item 17: answers the owner approved from real customer questions.
  // Drafts never reach this list, and an entry with no text in this locale is
  // skipped rather than shown half-empty.
  const ownerItems = approvedFaqs
    .map((entry) => ({
      question: text(entry.question_i18n, locale).trim(),
      answer: text(entry.answer_i18n, locale).trim(),
      category: entry.category?.trim() ?? '',
    }))
    .filter((entry) => entry.question && entry.answer);

  /* One FAQPage node for everything the page actually shows, in the visitor's
     language, so an answer engine reads the same answers a person does. */
  const faqJsonLd = faqSchema(
    [...items, ...ownerItems.map(({ question, answer }) => ({ question, answer }))].filter(
      (entry) => entry.question && entry.answer
    )
  );

  return (
    <div className="bg-canvas pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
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
      {ownerItems.length > 0 && (
        <div className="container pb-10">
          <h2 className="font-serif text-2xl font-semibold text-brand-900">{t('moreQuestions')}</h2>
          <div className="mt-4">
            <FaqAccordion items={ownerItems.map(({ question, answer }) => ({ question, answer }))} />
          </div>
        </div>
      )}
    </div>
  );
}
