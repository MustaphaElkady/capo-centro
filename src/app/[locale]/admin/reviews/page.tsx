import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireAdmin } from '@/lib/admin-guard';
import { Collection, type FieldDef } from '@/components/admin/collection';
import { getAdminReviews } from '@/lib/data';
import { isLocale, type Locale } from '@/i18n/routing';

export const dynamic = 'force-dynamic';

export default async function AdminReviewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);
  await requireAdmin(locale);

  const [t, entity, reviews] = await Promise.all([
    getTranslations('admin'),
    getTranslations('admin.entity'),
    getAdminReviews(),
  ]);

  const fields: FieldDef[] = [
    { name: 'author_name', label: entity('reviewAuthor'), type: 'text' },
    { name: 'rating', label: entity('reviewRating'), type: 'number' },
    { name: 'comment', label: entity('reviewComment'), type: 'textarea' },
    { name: 'locale', label: entity('reviewLocale'), type: 'text', hint: entity('reviewLocaleHint') },
    { name: 'is_published', label: entity('published'), type: 'checkbox', hint: entity('reviewPublishedHint') },
  ];

  return (
    <Collection
      table="reviews"
      title={t('nav.reviews')}
      rowTitle={entity('reviewRowTitle')}
      fields={fields}
      rows={reviews.map((review) => ({
        id: review.id,
        label: `${review.author_name} · ${review.rating}/5`,
        sub: review.comment.slice(0, 60),
      }))}
      emptyDraft={{ author_name: '', rating: 5, comment: '', locale: 'en' }}
    />
  );
}
