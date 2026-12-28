import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireAdmin } from '@/lib/admin-guard';
import { Collection, type FieldDef } from '@/components/admin/collection';
import { getAdminHotels, getDestinations } from '@/lib/data';
import { isLocale, locales, type Locale } from '@/i18n/routing';
import { text } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function AdminHotelsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);
  await requireAdmin(locale);

  const [t, entity, hotelsT, hotels, destinations] = await Promise.all([
    getTranslations('admin'),
    getTranslations('admin.entity'),
    getTranslations('hotels'),
    getAdminHotels(),
    getDestinations(),
  ]);

  const empty = (value: string | string[]) => Object.fromEntries(locales.map((item) => [item, value]));

  const fields: FieldDef[] = [
    { name: 'slug', label: entity('slug'), type: 'text' },
    {
      name: 'property_type',
      label: entity('propertyType'),
      type: 'select',
      options: [
        { value: 'hotel', label: entity('propertyHotel') },
        { value: 'apartment', label: entity('propertyApartment') },
      ],
    },
    {
      name: 'destination_id',
      label: entity('destination'),
      type: 'select',
      options: destinations.map((item) => ({ value: item.id, label: text(item.name_i18n, 'en') })),
    },
    { name: 'stars', label: entity('stars'), type: 'number' },
    { name: 'price_per_night', label: entity('price'), type: 'number' },
    {
      name: 'room_types',
      label: entity('roomTypes'),
      type: 'multiselect',
      options: (['single', 'double', 'suite'] as const).map((value) => ({ value, label: hotelsT(`rooms.${value}`) })),
    },
    { name: 'name_i18n', label: entity('name'), type: 'i18n-text' },
    { name: 'description_i18n', label: entity('description'), type: 'i18n-textarea' },
    { name: 'amenities_i18n', label: entity('amenities'), type: 'i18n-list' },
    { name: 'images', label: entity('images'), type: 'images', required: true, hint: entity('photosHint') },
    { name: 'images_alt', label: entity('photoCaptions'), type: 'list', hint: entity('photoCaptionsHint') },
    { name: 'images_alt_i18n', label: entity('photoCaptionsPerLanguage'), type: 'i18n-list', hint: entity('photoCaptionsPerLanguageHint') },
  ];

  return (
    <Collection
      table="hotels"
      title={t('nav.hotels')}
      rowTitle={entity('listTitle')}
      fields={fields}
      rows={hotels.map((hotel) => ({ id: hotel.id, label: text(hotel.name_i18n, 'en'), sub: `${hotel.slug} · $${hotel.price_per_night}` }))}
      emptyDraft={{
        slug: '',
        property_type: 'hotel',
        destination_id: destinations[0]?.id ?? null,
        stars: 4,
        price_per_night: 0,
        room_types: ['double'],
        name_i18n: empty(''),
        description_i18n: empty(''),
        amenities_i18n: empty([]),
        images: [],
        images_alt: [],
        images_alt_i18n: empty([]),
      }}
    />
  );
}
