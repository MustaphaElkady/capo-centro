import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { ShieldCheck, BadgeCheck, CreditCard, Headphones } from 'lucide-react';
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

  const [t, common, tripsT, whyUs, reviewsT, faq, newsletter, hotelsT, showcaseT] = await Promise.all([
    getTranslations(),
    getTranslations('common'),
    getTranslations('trips'),
    getTranslations('whyUs'),
    getTranslations('reviews'),
    getTranslations('faq'),
    getTranslations('newsletter'),
    getTranslations('hotels'),
    getTranslations('showcase'),
  ]);

  const [destinations, bestsellers, counts, reviews, properties, allTrips] = await Promise.all([
    getDestinations(),
    getBestsellerTrips(3),
    getTripCounts(),
    getReviews(),
    getHotels(),
    getTrips(),
  ]);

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

      <Section tone="canvas">
        <SectionHeading index="01" title={t('bestSellers.title')} subtitle={t('bestSellers.subtitle')} />
        {bestsellers[0] && (
          <div className="mb-12">
            <TripCard
              trip={bestsellers[0]}
              locale={locale}
              categoryLabel={tripsT(`categories.${bestsellers[0].category}`)}
              labels={{ days: common('days'), from: common('startingFrom'), view: common('readMore') }}
              featured
            />
          </div>
        )}
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
          {bestsellers.slice(1).map((trip) => (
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
        <SectionHeading index="02" title={t('propertiesSection.title')} subtitle={t('propertiesSection.subtitle')} />
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {properties.slice(0, 3).map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
              locale={locale}
              cityLabel={cityName(hotel.destination_id)}
              labels={{ perNight: hotelsT('perNightShort'), view: common('viewDetails'), starClass: hotelsT('starClass') }}
            />
          ))}
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading index="03" title={t('destinationsSection.title')} subtitle={t('destinationsSection.subtitle')} />
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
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
        <SectionHeading index="04" title={whyUs('title')} subtitle={whyUs('subtitle')} />
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {cards.map((card, position) => (
            <div key={card.title} className="flex gap-5 border-t border-sand-300 pt-5">
              <span className="section-index shrink-0 pt-1">{String(position + 1).padStart(2, '0')}</span>
              <div>
                <span className="flex h-9 w-9 items-center justify-center border border-brand-800/20 text-brand-700">
                  <card.icon className="h-4 w-4" aria-hidden />
                </span>
                <h3 className="mt-3 font-serif text-lg font-medium text-brand-900 text-balance">{card.title}</h3>
                <p className="mt-2 max-w-measure text-small text-stone">{card.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {reviews.length > 0 && (
        <Section tone="canvas">
          <SectionHeading index="05" title={reviewsT('title')} subtitle={reviewsT('subtitle')} />
          <ReviewsCarousel
            reviews={reviews}
            locale={locale}
            labels={{ previous: t('hero.previous'), next: t('hero.next') }}
          />
        </Section>
      )}

      <Section tone="white">
        <SectionHeading index="06" title={faq('title')} subtitle={faq('subtitle')} />
        <FaqAccordion items={faqs} />
      </Section>

      <section className="bg-brand-700 py-16 md:py-24">
        <div className="mx-auto flex max-w-container flex-col gap-8 px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div className="max-w-xl">
            <span aria-hidden className="mb-5 block h-px w-14 bg-sunset-500" />
            <h2 className="font-serif text-heading font-medium text-cream text-balance">{newsletter('title')}</h2>
            <p className="mt-3 max-w-measure text-small text-cream/85">{newsletter('subtitle')}</p>
          </div>
          <div className="w-full max-w-xl">
            <NewsletterForm />
            <p className="mt-2 text-xs text-cream/70">{newsletter('consent')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
