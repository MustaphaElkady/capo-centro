import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Check, Clock, MapPin, MessageCircle, X } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { FaqAccordion } from '@/components/faq-accordion';
import { BookingForm } from '@/components/forms/booking-form';
import { Stars } from '@/components/cards';
import { TripTrust } from '@/components/trips/trip-trust';
import { TripGallery } from '@/components/trips/trip-gallery';
import { TripTerms } from '@/components/trips/trip-terms';
import { getDestinationById, getPublishedGuides, getRelatedTrips, getReviews, getTrip, getTripBlockedDates } from '@/lib/data';
import { isLocale, type Locale } from '@/i18n/routing';
import { captionsFor, list, money, shortDate, text, whatsappLink } from '@/lib/utils';
import { getSiteUrl, whatsappNumber } from '@/lib/site';
import { localizedAlternates } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const trip = await getTrip(slug);
  if (!trip) return {};
  const active = isLocale(locale) ? locale : 'en';
  return {
    title: text(trip.title_i18n, active),
    description: text(trip.overview_i18n, active).slice(0, 160),
    alternates: localizedAlternates(active, `/trips/${slug}`),
  };
}

export default async function TripPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);

  const trip = await getTrip(slug);
  if (!trip) notFound();

  const [t, common, tripsT, destination, reviews, related] = await Promise.all([
    getTranslations('trips'),
    getTranslations('common'),
    getTranslations('trips.categories'),
    trip.destination_id ? getDestinationById(trip.destination_id) : Promise.resolve(null),
    getReviews(trip.id),
    getRelatedTrips(trip.destination_id, trip.slug, 3),
  ]);

  const [blockedDates, publishedGuides] = await Promise.all([
    getTripBlockedDates(trip.id),
    getPublishedGuides(),
  ]);
  const tripGuide = trip.guide_id ? publishedGuides.find((item) => item.id === trip.guide_id) ?? null : null;
  const tripJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: text(trip.title_i18n, locale),
    description: text(trip.overview_i18n, locale).slice(0, 300),
    url: `${getSiteUrl()}/${locale}/trips/${trip.slug}`,
    image: (trip.images ?? []).map((image) => `${getSiteUrl()}${image}`).slice(0, 3),
    touristType: 'Small group',
    // No aggregateRating and no availability claim: neither is held in the data.
    ...(trip.price
      ? {
          offers: {
            '@type': 'Offer',
            price: trip.price,
            priceCurrency: trip.currency || 'EUR',
            url: `${getSiteUrl()}/${locale}/trips/${trip.slug}`,
          },
        }
      : {}),
  };

  const title = text(trip.title_i18n, locale);
  const itinerary = (trip.itinerary_i18n[locale] ?? trip.itinerary_i18n.en) ?? [];
  const included = list(trip.included_i18n, locale);
  const excluded = list(trip.excluded_i18n, locale);

  return (
    <div className="bg-paper pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(tripJsonLd) }} />
      <div className="border-b border-line bg-paper">
        <div className="container py-8">
          <Breadcrumbs
            locale={locale}
            items={[
              { label: common('breadcrumbHome'), href: `/${locale}` },
              { label: t('title'), href: `/${locale}/trips` },
              { label: title },
            ]}
          />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="rounded-chip bg-sand-100 px-3 py-1 text-overline font-semibold uppercase tracking-[0.14em] text-brand-700">
              {tripsT(trip.category)}
            </span>
            {destination && (
              <span className="inline-flex items-center gap-1.5 text-small text-stone">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {destination.name_i18n[locale] ?? destination.name_i18n.en}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-small text-stone">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {trip.duration_days} {common('days')}
            </span>
          </div>
          <h1 className="mt-3 max-w-[26ch] font-serif text-heading font-medium text-brand-900 text-balance md:text-display-l">{title}</h1>
          {trip.is_sample ? (
            <p className="mt-3 inline-flex rounded-control border border-sunset-700 bg-sunset-100 px-3 py-2 text-small text-brand-900">
              {t('sampleNote')}
            </p>
          ) : null}
        </div>
      </div>

      <div className="container py-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-10">
            <TripGallery
              images={trip.images ?? []}
              captions={captionsFor(trip.images_alt_i18n, trip.images_alt, locale)}
              title={title}
              labels={{
                open: t('galleryOpen', { count: trip.images?.length ?? 0 }),
                close: t('galleryClose'),
                next: t('galleryNext'),
                previous: t('galleryPrevious'),
                counterTemplate: t('galleryCounter', { index: '{index}', total: '{total}' }),
              }}
            />

            <TripTrust trip={trip} guide={tripGuide} locale={locale} />
            <TripTerms trip={trip} locale={locale} />

            <section>
              <h2 className="font-serif text-subheading font-medium text-brand-900">{t('overview')}</h2>
              <p className="mt-3 max-w-measure text-small leading-7 text-stone">{text(trip.overview_i18n, locale)}</p>
            </section>

            <section className="grid gap-6 sm:grid-cols-2">
              <div className="surface p-6">
                <h2 className="font-serif text-lg font-semibold text-brand-900">{t('included')}</h2>
                <ul className="mt-3 space-y-2 text-small text-stone">
                  {included.map((item) => (
                    <li key={item} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="surface p-6">
                <h2 className="font-serif text-lg font-semibold text-brand-900">{t('excluded')}</h2>
                <ul className="mt-3 space-y-2 text-small text-stone">
                  {excluded.map((item) => (
                    <li key={item} className="flex gap-2">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-stone/60" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-subheading font-medium text-brand-900">{t('itinerary')}</h2>
              <div className="mt-4">
                <FaqAccordion
                  items={itinerary.map((day) => ({
                    question: `${common('day')} ${day.day} — ${day.title}`,
                    answer: day.description,
                  }))}
                />
              </div>
            </section>

            <section className="surface-sand p-6">
              <h2 className="font-serif text-lg font-semibold text-brand-900">{t('departure')}</h2>
              <p className="mt-2 max-w-measure text-small leading-7 text-stone">{text(trip.departure_info_i18n, locale)}</p>
            </section>

            <section>
              <h2 className="font-serif text-subheading font-medium text-brand-900">{t('guestReviews')}</h2>
              {reviews.length === 0 ? (
                <p className="mt-3 text-small text-stone">{t('noReviews')}</p>
              ) : (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {reviews.map((review) => (
                    <figure key={review.id} className="surface p-5">
                      <Stars rating={review.rating} />
                      <blockquote className="mt-2 text-small leading-7 text-stone">{review.comment}</blockquote>
                      <figcaption className="mt-3 text-small font-medium text-stone">
                        {review.author_name} · {shortDate(review.created_at, locale)}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </section>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="surface p-6 shadow-sticky">
              <p className="text-overline uppercase tracking-[0.14em] text-stone">{common('startingFrom')}</p>
              <p className="font-serif text-3xl font-semibold text-brand-700">
                {money(trip.price, locale)}
                <span className="ms-1 text-small font-normal text-stone">{common('perPerson')}</span>
              </p>
              <p className="mt-1 text-small text-stone">{t('priceNote')}</p>
              {trip.is_sample ? (
                <div className="mt-5 rounded-card border border-sunset-700 bg-sunset-100 p-4 text-small text-brand-900">
                  {t('sampleNote')}
                </div>
              ) : (
                <div className="mt-5">
                  <h3 className="font-serif text-lg font-semibold text-brand-900">{t('bookingTitle')}</h3>
                  <p className="mb-4 mt-1 text-small text-stone">{t('bookingSubtitle')}</p>
                  <BookingForm
                    bookingType="trip"
                    itemId={trip.id}
                    itemTitle={title}
                    mode="trip"
                    operatingWeekdays={trip.operating_weekdays ?? null}
                    blockedDates={blockedDates}
                  />
                </div>
              )}
              <a
                href={whatsappLink(whatsappNumber, `${title} — ${trip.duration_days} ${common('days')} — ${money(trip.price, locale)}`)}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-whatsapp text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                {common('whatsappUs')}
              </a>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="font-serif text-subheading font-medium text-brand-900">{t('relatedTrips')}</h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <TripCardLite key={item.id} trip={item} locale={locale} categoryLabel={tripsT(item.category)} readMore={common('readMore')} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function TripCardLite({
  trip,
  locale,
  categoryLabel,
  readMore,
}: {
  trip: Awaited<ReturnType<typeof getTrip>> & object;
  locale: Locale;
  categoryLabel: string;
  readMore: string;
}) {
  const tripJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: text(trip.title_i18n, locale),
    description: text(trip.overview_i18n, locale).slice(0, 300),
    url: `${getSiteUrl()}/${locale}/trips/${trip.slug}`,
    image: (trip.images ?? []).map((image) => `${getSiteUrl()}${image}`).slice(0, 3),
    touristType: 'Small group',
    // No aggregateRating and no availability claim: neither is held in the data.
    ...(trip.price
      ? {
          offers: {
            '@type': 'Offer',
            price: trip.price,
            priceCurrency: trip.currency || 'EUR',
            url: `${getSiteUrl()}/${locale}/trips/${trip.slug}`,
          },
        }
      : {}),
  };

  const title = text(trip.title_i18n, locale);
  return (
    <a href={`/${locale}/trips/${trip.slug}`} className="group surface card-lift block overflow-hidden">
      <div className="relative aspect-[4/3]">
        <Image src={trip.images[0]} alt={title} fill sizes="33vw" className="object-cover transition duration-image ease-smooth group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none" />
      </div>
      <div className="p-5">
        <p className="text-[11px] uppercase tracking-wide text-brand-500">{categoryLabel}</p>
        <h3 className="mt-1 font-serif text-lg font-semibold text-brand-900 text-balance">{title}</h3>
        <p className="mt-2 text-sm font-semibold text-brand-700">{money(trip.price, locale)} · {readMore}</p>
      </div>
    </a>
  );
}
