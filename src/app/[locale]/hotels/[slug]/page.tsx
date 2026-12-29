import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { BedDouble, MapPin, Star } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { BookingForm } from '@/components/forms/booking-form';
import { Stars } from '@/components/cards';
import { TripGallery } from '@/components/trips/trip-gallery';
import { getDestinations, getHotel, getRelatedHotels } from '@/lib/data';
import { isLocale, type Locale } from '@/i18n/routing';
import { captionsFor, list, money, text } from '@/lib/utils';
import { localizedAlternates } from '@/lib/seo';
import { getSiteUrl } from '@/lib/site';
import { lodgingSchema } from '@/lib/schema';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const hotel = await getHotel(slug);
  if (!hotel) return {};
  const active = isLocale(locale) ? locale : 'en';
  return {
    title: text(hotel.name_i18n, active),
    description: text(hotel.description_i18n, active).slice(0, 160),
    alternates: localizedAlternates(active, `/hotels/${slug}`),
  };
}

export default async function HotelPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);

  const hotel = await getHotel(slug);
  if (!hotel) notFound();

  const [t, common, gallery, destinations, related] = await Promise.all([
    getTranslations('hotels'),
    getTranslations('common'),
    getTranslations('trips'),
    getDestinations(),
    getRelatedHotels(hotel.destination_id, hotel.slug, 3),
  ]);

  const name = text(hotel.name_i18n, locale);
  const destination = destinations.find((item) => item.id === hotel.destination_id);
  const amenities = list(hotel.amenities_i18n, locale);

  const hotelJsonLd = lodgingSchema({
    siteUrl: getSiteUrl(),
    locale,
    slug: hotel.slug,
    name,
    description: text(hotel.description_i18n, locale),
    images: hotel.images ?? [],
    pricePerNight: hotel.price_per_night ?? null,
    currency: 'EUR',
    stars: hotel.stars ?? null,
    city: destination ? destination.name_i18n[locale] ?? destination.name_i18n.en : null,
  });

  return (
    <div className="bg-canvas pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelJsonLd) }} />
      <div className="border-b border-slate-200 bg-white">
        <div className="container py-8">
          <Breadcrumbs
            locale={locale}
            items={[
              { label: common('breadcrumbHome'), href: `/${locale}` },
              { label: t('title'), href: `/${locale}/hotels` },
              { label: name },
            ]}
          />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Stars rating={hotel.stars} label={t('starClass').replace('%count', String(hotel.stars))} />
            <span className="text-xs text-slate-500">{t('starClass').replace('%count', String(hotel.stars))}</span>
            {destination && (
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {destination.name_i18n[locale] ?? destination.name_i18n.en}
              </span>
            )}
          </div>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-brand-900 md:text-4xl">{name}</h1>
        </div>
      </div>

      <div className="container py-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-10">
            <TripGallery
              images={hotel.images ?? []}
              captions={captionsFor(hotel.images_alt_i18n, hotel.images_alt, locale)}
              title={name}
              labels={{
                open: gallery('galleryOpen', { count: hotel.images?.length ?? 0 }),
                close: gallery('galleryClose'),
                next: gallery('galleryNext'),
                previous: gallery('galleryPrevious'),
                counterTemplate: gallery('galleryCounter', { index: '{index}', total: '{total}' }),
              }}
            />

            <section>
              <h2 className="font-serif text-2xl font-semibold text-brand-900">{t('metaTitle')}</h2>
              <p className="mt-3 text-[15px] leading-7 text-slate-600">{text(hotel.description_i18n, locale)}</p>
            </section>

            <section className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-brand-900">
                  <BedDouble className="h-4 w-4 text-brand-500" aria-hidden />
                  {t('roomType')}
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {hotel.room_types.map((room) => (
                    <li key={room} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                      {t(`rooms.${room}`)}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-brand-900">
                  <Star className="h-4 w-4 text-brand-500" aria-hidden />
                  {t('amenities')}
                </h2>
                <ul className="mt-3 grid gap-1.5 text-sm text-slate-600">
                  {amenities.map((amenity) => (
                    <li key={amenity}>{t(`amenitiesList.${amenity}` as 'amenitiesList.pool')}</li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-brand-900">{t('related') ?? ''}</h2>
              <div className="mt-4 grid gap-5 sm:grid-cols-3">
                {related.map((item) => (
                  <a key={item.id} href={`/${locale}/hotels/${item.slug}`} className="block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
                    <div className="relative aspect-[16/10]">
                      <Image src={item.images[0]} alt={text(item.name_i18n, locale)} fill sizes="33vw" className="object-cover" />
                    </div>
                    <div className="p-4">
                      <p className="font-serif text-sm font-semibold text-brand-900">{text(item.name_i18n, locale)}</p>
                      <p className="mt-1 text-xs text-slate-500">{money(item.price_per_night, locale)} {t('perNightShort')}</p>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <p className="text-xs uppercase tracking-wide text-slate-400">{t('perNightShort')}</p>
              <p className="font-serif text-3xl font-semibold text-brand-700">{money(hotel.price_per_night, locale)}</p>
              <h3 className="mt-5 font-serif text-lg font-semibold text-brand-900">{t('bookingTitle')}</h3>
              <p className="mb-4 mt-1 text-xs text-slate-500">{t('bookingSubtitle')}</p>
              <BookingForm bookingType="hotel" itemId={hotel.id} itemTitle={name} mode="hotel" />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
