import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, BadgeCheck, CreditCard, Headphones } from 'lucide-react';
import { Hero } from '@/components/home/hero';
import { ShowcaseStrip } from '@/components/home/showcase-strip';
import { ReviewsCarousel } from '@/components/home/reviews-carousel';
import { FaqAccordion } from '@/components/faq-accordion';
import { Section, SectionHeading } from '@/components/section';
import { DestinationCard, HotelCard, TripCard } from '@/components/cards';
import { NewsletterForm } from '@/components/forms/newsletter-form';
import { getBestsellerTrips, getDestinations, getHotels, getReviews, getTripCounts, getTrips } from '@/lib/data';
import { tripShowcaseTiles } from '@/lib/showcase';
import { images } from '@/lib/images';
import { whatsappNumber } from '@/lib/site';
import { isLocale, type Locale } from '@/i18n/routing';
import { localizedAlternates } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const active: Locale = isLocale(locale) ? locale : 'en';
  const t = await getTranslations({ locale: active, namespace: 'meta' });
  return {
    title: t('title'),
    description: t('description'),
    alternates: localizedAlternates(active, '/'),
  };
}

export const dynamic = 'force-dynamic';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);

  const [t, common, tripsT, whyUs, reviewsT, faq, newsletter, hotelsT, showcaseT, planT] = await Promise.all([
    getTranslations(),
    getTranslations('common'),
    getTranslations('trips'),
    getTranslations('whyUs'),
    getTranslations('reviews'),
    getTranslations('faq'),
    getTranslations('newsletter'),
    getTranslations('hotels'),
    getTranslations('showcase'),
    getTranslations('planPage'),
  ]);

  const [destinations, bestsellers, counts, reviews, properties, allTrips] = await Promise.all([
    getDestinations(),
    getBestsellerTrips(3),
    getTripCounts(),
    getReviews(),
    getHotels(),
    getTrips(),
  ]);
  // Amenity keys are stored untranslated; the card prints these labels instead.
  const amenityLabels = hotelsT.raw('amenitiesList') as Record<string, string>;

  /* Showcase: only trips with a photograph of their own, so a tile never opens
     someone else's trip. Properties join once the owner supplies their photos. */
  const showcaseTiles = tripShowcaseTiles(allTrips, locale, { day: common('day'), days: common('days') });

  const cityName = (destinationId: string | null) => {
    const found = destinations.find((item) => item.id === destinationId);
    return found ? found.name_i18n[locale] ?? found.name_i18n.en : '';
  };

  const cards = [
    { icon: ShieldCheck, title: whyUs('safety'), text: whyUs('safetyText') },
    { icon: BadgeCheck, title: whyUs('guides'), text: whyUs('guidesText') },
    { icon: CreditCard, title: whyUs('payment'), text: whyUs('paymentText') },
    { icon: Headphones, title: whyUs('support'), text: whyUs('supportText') },
  ];

  const faqs = [
    { question: faq('q1'), answer: faq('a1') },
    { question: faq('q2'), answer: faq('a2') },
    { question: faq('q3'), answer: faq('a3') },
    { question: faq('q4'), answer: faq('a4') },
  ];

  return (
    <>
      <Hero
        kicker={t('hero.eyebrow')}
        title={t('hero.title')}
        tripsLabel={t('hero.tripsCta')}
        propertiesLabel={t('hero.propertiesCta')}
        tripsHref={`/${locale}/trips`}
        propertiesHref={`/${locale}/hotels`}
        image="/photos/trips/beach-umbrellas-07.webp"
        imageAlt={t('hero.imageAlt')}
      />

      <ShowcaseStrip title={showcaseT('title')} tiles={showcaseTiles} />

      <Section tone="sand">
        <div className="flex flex-col gap-6 border-t border-sand-300 pt-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-serif text-heading font-medium text-brand-900 text-balance">{planT('homeTitle')}</h2>
            <p className="mt-3 max-w-measure text-small text-stone">{planT('homeSubtitle')}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[3, 7, 10].map((length) => (
              <Link
                key={length}
                href={`/${locale}/plan?days=${length}`}
                className="inline-flex h-11 items-center rounded-chip border border-brand-800/25 px-4 text-small font-medium text-brand-800 transition-colors duration-hover ease-smooth hover:border-brand-700 hover:bg-paper"
              >
                {length} {common('days')}
              </Link>
            ))}
            <Link
              href={`/${locale}/plan`}
              className="inline-flex h-11 items-center gap-2 rounded-chip bg-brand-700 px-4 text-small font-medium text-cream transition-colors duration-hover ease-smooth hover:bg-brand-500"
            >
              {planT('metaTitle')}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
            </Link>
          </div>
        </div>
      </Section>

      <Section tone="canvas">
        <SectionHeading title={t('bestSellers.title')} subtitle={t('bestSellers.subtitle')} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {bestsellers.map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              locale={locale}
              categoryLabel={tripsT(`categories.${trip.category}`)}
              labels={{ days: common('days'), from: common('startingFrom'), view: common('readMore') }}
            />
          ))}
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading title={t('propertiesSection.title')} subtitle={t('propertiesSection.subtitle')} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {properties.slice(0, 3).map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
              locale={locale}
              cityLabel={cityName(hotel.destination_id)}
              labels={{ perNight: hotelsT('perNightShort'), view: common('viewDetails'), starClass: hotelsT('starClass') }}
              amenityLabels={amenityLabels}
              />
          ))}
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading title={t('destinationsSection.title')} subtitle={t('destinationsSection.subtitle')} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              locale={locale}
              tripCount={counts[destination.slug] ?? 0}
              label={common('tripsCount', { count: counts[destination.slug] ?? 0 })}
            />
          ))}
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeading title={whyUs('title')} subtitle={whyUs('subtitle')} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div key={card.title} className="surface card-lift p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <card.icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 font-serif text-lg font-semibold text-brand-900 text-balance">{card.title}</h3>
              <p className="mt-2 text-small text-stone">{card.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {reviews.length > 0 && (
        <Section tone="canvas">
          <SectionHeading title={reviewsT('title')} subtitle={reviewsT('subtitle')} />
          <ReviewsCarousel
            reviews={reviews}
            locale={locale}
            labels={{ previous: t('hero.previous'), next: t('hero.next') }}
          />
        </Section>
      )}

      <Section tone="white">
        <SectionHeading title={faq('title')} subtitle={faq('subtitle')} />
        <FaqAccordion items={faqs} />
      </Section>

      <section className="bg-brand-700 py-16 md:py-20">
        <div className="container flex flex-col items-center gap-6 text-center">
          <div className="max-w-2xl">
            <span aria-hidden className="mx-auto mb-4 block h-px w-10 bg-sunset-500/80" />
            <h2 className="font-serif text-heading font-medium text-cream text-balance">{newsletter('title')}</h2>
            <p className="mx-auto mt-3 max-w-measure text-small text-cream/90">{newsletter('subtitle')}</p>
          </div>
          <div className="w-full max-w-xl">
            <NewsletterForm />
            <p className="mt-2 text-xs text-cream/75">{newsletter('consent')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
