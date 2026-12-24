import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireAdmin } from '@/lib/admin-guard';
import { Collection, type FieldDef } from '@/components/admin/collection';
import { getAdminVehicles } from '@/lib/data';
import { isLocale, locales, type Locale } from '@/i18n/routing';
import { text } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function AdminTransfersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);
  await requireAdmin(locale);

  const [t, entity, vehicles] = await Promise.all([
    getTranslations('admin'),
    getTranslations('admin.entity'),
    getAdminVehicles(),
  ]);

  const empty = (value: string) => Object.fromEntries(locales.map((item) => [item, value]));

  const fields: FieldDef[] = [
    { name: 'slug', label: entity('slug'), type: 'text' },
    { name: 'max_passengers', label: entity('maxPassengers'), type: 'number' },
    { name: 'price', label: entity('price'), type: 'number' },
    {
      name: 'airports',
      label: entity('airports'),
      type: 'multiselect',
      options: ['hurghada', 'marsa-alam', 'luxor'].map((value) => ({ value, label: value })),
    },
    { name: 'name_i18n', label: entity('name'), type: 'i18n-text' },
    { name: 'description_i18n', label: entity('description'), type: 'i18n-textarea' },
    { name: 'image_url', label: entity('imageUrl'), type: 'url' },
  ];

  return (
    <Collection
      table="transfer_vehicles"
      title={t('nav.transfers')}
      rowTitle={entity('listTitle')}
      fields={fields}
      rows={vehicles.map((vehicle) => ({ id: vehicle.id, label: text(vehicle.name_i18n, 'en'), sub: `${vehicle.slug} · $${vehicle.price}` }))}
      emptyDraft={{
        slug: '',
        max_passengers: 3,
        price: 0,
        airports: ['hurghada'],
        name_i18n: empty(''),
        description_i18n: empty(''),
        image_url: '',
      }}
    />
  );
}
