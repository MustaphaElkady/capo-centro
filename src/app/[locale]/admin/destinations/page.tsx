import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireAdmin } from '@/lib/admin-guard';
import { Collection, type FieldDef } from '@/components/admin/collection';
import { getAdminDestinations } from '@/lib/data';
import { isLocale, locales, type Locale } from '@/i18n/routing';
import { text } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function AdminDestinationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);
  await requireAdmin(locale);

  const [t, entity, destinations] = await Promise.all([
    getTranslations('admin'),
    getTranslations('admin.entity'),
    getAdminDestinations(),
  ]);

  const empty = (value: string | string[]) => Object.fromEntries(locales.map((item) => [item, value]));

  const fields: FieldDef[] = [
    { name: 'slug', label: entity('slug'), type: 'text' },
    { name: 'name_i18n', label: entity('name'), type: 'i18n-text' },
    { name: 'description_i18n', label: entity('description'), type: 'i18n-textarea' },
    { name: 'highlights_i18n', label: entity('highlights'), type: 'i18n-list' },
    { name: 'image_url', label: entity('imageUrl'), type: 'url' },
    { name: 'image_alt_i18n', label: entity('photoAltPerLanguage'), type: 'i18n-text', hint: entity('photoAltHint') },
  ];

  return (
    <Collection
      table="destinations"
      title={t('nav.destinations')}
      rowTitle={entity('destinationRowTitle')}
      fields={fields}
      rows={destinations.map((destination) => ({
        id: destination.id,
        label: text(destination.name_i18n, 'en'),
        sub: destination.slug,
      }))}
      emptyDraft={{
        slug: '',
        name_i18n: empty(''),
        description_i18n: empty(''),
        highlights_i18n: empty([]),
        image_url: '',
      }}
    />
  );
}
