import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireAdmin } from '@/lib/admin-guard';
import { Collection, type FieldDef } from '@/components/admin/collection';
import { getAdminGuides } from '@/lib/data';
import { isLocale, type Locale } from '@/i18n/routing';

export const dynamic = 'force-dynamic';

/** Brief item 13: the guides and drivers a trip can be linked to. */
export default async function AdminGuidesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);
  await requireAdmin(locale);

  const [t, entity, guides] = await Promise.all([
    getTranslations('admin'),
    getTranslations('admin.entity'),
    getAdminGuides(),
  ]);

  const fields: FieldDef[] = [
    { name: 'name', label: entity('guidePersonName'), type: 'text', required: true },
    { name: 'photo_url', label: entity('guidePhotoUrl'), type: 'url', required: true, hint: entity('photosHint') },
    { name: 'languages', label: entity('guideLanguages'), type: 'list', hint: entity('guideLanguagesHint') },
    { name: 'permission_granted', label: entity('permission'), type: 'checkbox', hint: entity('permissionHint') },
  ];

  return (
    <Collection
      table="guides"
      title={t('nav.guides')}
      rowTitle={entity('guideRowTitle')}
      fields={fields}
      rows={guides.map((guide) => ({
        id: guide.id,
        label: guide.name,
        sub: `${guide.languages.join(', ') || '-'} · ${guide.permission_granted ? entity('published') : entity('hidden')}`,
      }))}
      emptyDraft={{ name: '', photo_url: '', languages: [], permission_granted: false }}
    />
  );
}
