import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireAdmin } from '@/lib/admin-guard';
import { Collection, type FieldDef } from '@/components/admin/collection';
import { getAdminGuides, getAdminTrips, getDestinations } from '@/lib/data';
import { isLocale, locales, type Locale } from '@/i18n/routing';
import { text } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function AdminTripsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);
  await requireAdmin(locale);

  const [t, entity, tripsT, trips, destinations, guides] = await Promise.all([
    getTranslations('admin'),
    getTranslations('admin.entity'),
    getTranslations('trips.categories'),
    getAdminTrips(),
    getDestinations(),
    getAdminGuides(),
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
    { name: 'images', label: entity('images'), type: 'images', required: true, hint: entity('photosHint') },
    { name: 'images_alt', label: entity('photoCaptions'), type: 'list', hint: entity('photoCaptionsHint') },
    { name: 'images_alt_i18n', label: entity('photoCaptionsPerLanguage'), type: 'i18n-list', hint: entity('photoCaptionsPerLanguageHint') },
    { name: 'trust-heading', label: entity('trustSection'), type: 'heading', hint: entity('trustHint') },
    { name: 'guide_name', label: entity('guideName'), type: 'text', hint: entity('guideFallbackHint') },
    { name: 'guide_photo_url', label: entity('guidePhotoUrl'), type: 'url' },
    { name: 'guide_video_url', label: entity('guideVideoUrl'), type: 'url' },
    { name: 'guide_languages', label: entity('guideLanguages'), type: 'text' },
    { name: 'guide_note', label: entity('guideNote'), type: 'textarea' },
    { name: 'meeting_point_name', label: entity('meetingPointName'), type: 'text', required: true },
    { name: 'meeting_point_photo_url', label: entity('meetingPointPhotoUrl'), type: 'url', required: true },
    { name: 'meeting_map_url', label: entity('meetingMapUrl'), type: 'url', required: true },
    { name: 'meeting_point_note', label: entity('meetingPointNote'), type: 'textarea' },
    { name: 'late_arrival_note', label: entity('lateArrivalNote'), type: 'textarea', required: true },
    { name: 'guarantee_text', label: entity('guaranteeText'), type: 'textarea', required: true },
    { name: 'booking-heading', label: entity('bookingRules'), type: 'heading', hint: entity('bookingRulesHint') },
    { name: 'min_guests', label: entity('minGuests'), type: 'number' },
    { name: 'max_guests', label: entity('maxGuests'), type: 'number' },
    { name: 'child_age_min', label: entity('childAgeMin'), type: 'number' },
    { name: 'child_age_max', label: entity('childAgeMax'), type: 'number' },
    { name: 'child_price_percent', label: entity('childPricePercent'), type: 'number' },
    { name: 'currency', label: entity('currency'), type: 'text' },
    { name: 'deposit_percent', label: entity('depositPercent'), type: 'number' },
    { name: 'balance_due_days', label: entity('balanceDueDays'), type: 'number' },
    { name: 'payment_methods', label: entity('paymentMethods'), type: 'list', hint: entity('paymentMethodsHint') },
    { name: 'operating_weekdays', label: entity('operatingWeekdays'), type: 'list', hint: entity('operatingWeekdaysHint') },
    { name: 'timing-heading', label: entity('timing'), type: 'heading', hint: entity('timingHint') },
    { name: 'pickup_time', label: entity('pickupTime'), type: 'text' },
    { name: 'return_time', label: entity('returnTime'), type: 'text' },
    { name: 'total_duration_minutes', label: entity('totalDuration'), type: 'number', hint: entity('totalDurationHint') },
    { name: 'people-heading', label: entity('people'), type: 'heading', hint: entity('peopleHint') },
    {
      name: 'guide_id',
      label: entity('linkedGuide'),
      type: 'select',
      options: [{ value: '', label: entity('none') }, ...guides.map((item) => ({ value: item.id, label: item.name }))],
    },
    {
      name: 'driver_id',
      label: entity('linkedDriver'),
      type: 'select',
      options: [{ value: '', label: entity('none') }, ...guides.map((item) => ({ value: item.id, label: item.name }))],
    },
    { name: 'policies-heading', label: entity('policies'), type: 'heading', hint: entity('policiesHint') },
    { name: 'cancellation_policy_i18n', label: entity('cancellationPolicy'), type: 'i18n-textarea' },
    { name: 'weather_policy_i18n', label: entity('weatherPolicy'), type: 'i18n-textarea' },
  ];

  return (
    <Collection
      table="trips"
      title={t('nav.trips')}
      rowTitle={entity('listTitle')}
      fields={fields}
      rows={trips.map((trip) => ({
        id: trip.id,
        label: text(trip.title_i18n, 'en'),
        sub: `${trip.slug} · $${trip.price} · ${trip.images?.length ?? 0}/10 ${entity('photos')}`,
      }))}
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
        images_alt: [],
        images_alt_i18n: empty([]),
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
        min_guests: 1,
        max_guests: 20,
        child_age_min: 2,
        child_age_max: 11,
        child_price_percent: 50,
        currency: 'EUR',
        deposit_percent: 100,
        balance_due_days: 0,
        payment_methods: [],
        operating_weekdays: [0, 1, 2, 3, 4, 5, 6],
        pickup_time: '',
        return_time: '',
        total_duration_minutes: 0,
        guide_id: '',
        driver_id: '',
        cancellation_policy_i18n: empty(''),
        weather_policy_i18n: empty(''),
      }}
    />
  );
}
