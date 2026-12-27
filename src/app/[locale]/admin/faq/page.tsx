import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireAdmin } from '@/lib/admin-guard';
import { Collection, type FieldDef } from '@/components/admin/collection';
import { getAdminFaqs } from '@/lib/data';
import { isLocale, locales, type Locale } from '@/i18n/routing';
import { text } from '@/lib/utils';

export const dynamic = 'force-dynamic';

/**
 * Brief item 17: the review queue. Answers drafted from customer questions land
 * here as drafts; only an entry the owner switches to Approved is published, and
 * the RLS policy on faq_entries enforces the same rule for anyone reading the
 * table directly.
 */
export default async function AdminFaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);
  await requireAdmin(locale);

  const [t, entity, entries] = await Promise.all([
    getTranslations('admin'),
    getTranslations('admin.entity'),
    getAdminFaqs(),
  ]);

  const empty = (value: string) => Object.fromEntries(locales.map((item) => [item, value]));

  const fields: FieldDef[] = [
    { name: 'category', label: entity('faqCategory'), type: 'text' },
    {
      name: 'status',
      label: entity('faqStatus'),
      type: 'select',
      options: [
        { value: 'draft', label: entity('faqDraft') },
        { value: 'approved', label: entity('faqApproved') },
      ],
    },
    {
      name: 'source',
      label: entity('faqSource'),
      type: 'select',
      options: [
        { value: 'manual', label: entity('faqSourceManual') },
        { value: 'whatsapp', label: entity('faqSourceWhatsapp') },
      ],
    },
    { name: 'question_i18n', label: entity('faqQuestion'), type: 'i18n-textarea' },
    { name: 'answer_i18n', label: entity('faqAnswer'), type: 'i18n-textarea' },
  ];

  return (
    <Collection
      table="faq_entries"
      title={t('nav.faq')}
      rowTitle={entity('faqRowTitle')}
      fields={fields}
      rows={entries.map((entry) => ({
        id: entry.id,
        label: text(entry.question_i18n, 'en') || entity('faqUntitled'),
        sub: `${entry.status} · ${entry.category ?? '-'}`,
      }))}
      emptyDraft={{
        category: '',
        status: 'draft',
        source: 'manual',
        question_i18n: empty(''),
        answer_i18n: empty(''),
      }}
    />
  );
}
