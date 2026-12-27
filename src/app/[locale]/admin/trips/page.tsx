import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireAdmin } from '@/lib/admin-guard';
import { Collection, type FieldDef } from '@/components/admin/collection';
import { getAdminTrips, getDestinations } from '@/lib/data';
import { isLocale, locales, type Locale } from '@/i18n/routing';
import { text } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function AdminTripsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);
  await requireAdmin(locale);

  const [t, entity, tripsT, trips, destinations] = await Promise.all([
    getTranslations('admin'),
    getTranslations('admin.entity'),
    getTranslations('trips.categories'),
    getAdminTrips(),
    getDestinations(),
  ]);

  const empty = (value: string | string[] | Record<string, unknown>) =>
    Object.fromEntries(locales.map((item) => [item, value]));

  const fields: FieldDef[] = [
    { name: 'slug', label: entity('slug'), type: 'text' },
    {
      name: 'destination_id',
      label: entity('destination'),
      type: 'select',
      options: destinations.map((item) => ({ value: item.id, label: text(item.name_i18n, 'en') })),
    },
    {
      name: 'category',
      label: entity('category'),
      type: 'select',
      options: (['water-sports', 'adventure', 'culture', 'history'] as const).map((value) => ({ value, label: tripsT(value) })),
    },
    { name: 'price', label: entity('price'), type: 'number' },
    { name: 'duration_days', label: entity('duration'), type: 'number' },
    { name: 'is_bestseller', label: entity('bestseller'), type: 'checkbox' },
    { name: 'title_i18n', label: entity('title_i18n'), type: 'i18n-text' },
    { name: 'overview_i18n', label: entity('overview'), type: 'i18n-textarea' },
    { name: 'included_i18n', label: entity('included'), type: 'i18n-list' },
    { name: 'excluded_i18n', label: entity('excluded'), type: 'i18n-list' },
    { name: 'itinerary_i18n', label: entity('itinerary'), type: 'itinerary' },
    { name: 'departure_info_i18n', label: entity('departureInfo'), type: 'i18n-textarea' },
    { name: 'images', label: entity('images'), type: 'images' },
    { name: 'trust-heading', label: entity('trustSection'), type: 'heading', hint: entity('trustHint') },
    { name: 'guide_name', label: entity('guideName'), type: 'text', required: true },
    { name: 'guide_photo_url', label: entity('guidePhotoUrl'), type: 'url', required: true },
    { name: 'guide_video_url', label: entity('guideVideoUrl'), type: 'url' },
    { name: 'guide_languages', label: entity('guideLanguages'), type: 'text', required: true },
    { name: 'guide_note', label: entity('guideNote'), type: 'textarea' },
    { name: 'meeting_point_name', label: entity('meetingPointName'), type: 'text', required: true },
    { name: 'meeting_point_photo_url', label: entity('meetingPointPhotoUrl'), type: 'url', required: true },
    { name: 'meeting_map_url', label: entity('meetingMapUrl'), type: 'url', required: true },
    { name: 'meeting_point_note', label: entity('meetingPointNote'), type: 'textarea' },
    { name: 'late_arrival_note', label: entity('lateArrivalNote'), type: 'textarea', required: true },
    { name: 'guarantee_text', label: entity('guaranteeText'), type: 'textarea', required: true },
  ];

  return (
    <Collection
      table="trips"
      title={t('nav.trips')}
      rowTitle={entity('listTitle')}
      fields={fields}
      rows={trips.map((trip) => ({ id: trip.id, label: text(trip.title_i18n, 'en'), sub: `${trip.slug} · $${trip.price}` }))}
      emptyDraft={{
        slug: '',
        destination_id: destinations[0]?.id ?? null,
        category: 'water-sports',
        price: 0,
        duration_days: 1,
        is_bestseller: false,
        title_i18n: empty(''),
        overview_i18n: empty(''),
        included_i18n: empty([]),
        excluded_i18n: empty([]),
        itinerary_i18n: empty([]),
        departure_info_i18n: empty(''),
        images: [],
        guide_name: '',
        guide_photo_url: '',
        guide_video_url: '',
        guide_languages: '',
        guide_note: '',
        meeting_point_name: '',
        meeting_point_photo_url: '',
        meeting_map_url: '',
        meeting_point_note: '',
        late_arrival_note: '',
        guarantee_text: '',
      }}
    />
  );
}
