import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { ShieldCheck, BadgeCheck, CreditCard, Headphones } from 'lucide-react';
import { HeroCarousel } from '@/components/home/hero-carousel';
import { ReviewsCarousel } from '@/components/home/reviews-carousel';
import { FaqAccordion } from '@/components/faq-accordion';
import { Section, SectionHeading } from '@/components/section';
import { DestinationCard, TripCard } from '@/components/cards';
import { NewsletterForm } from '@/components/forms/newsletter-form';
import { getBestsellerTrips, getDestinations, getReviews, getTripCounts } from '@/lib/data';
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

  const [t, common, tripsT, whyUs, reviewsT, faq, newsletter] = await Promise.all([
    getTranslations(),
    getTranslations('common'),
    getTranslations('trips'),
    getTranslations('whyUs'),
    getTranslations('reviews'),
    getTranslations('faq'),
    getTranslations('newsletter'),
  ]);

  const [destinations, bestsellers, counts, reviews] = await Promise.all([
    getDestinations(),
    getBestsellerTrips(3),
    getTripCounts(),
    getReviews(),
  ]);

  const slides = [
    {
      title: t('hero.slide1Title'),
      text: t('hero.slide1Text'),
      image: images['hero-marsa-alam'],
      href: `/${locale}/destinations/marsa-alam`,
      cta: common('viewDetails'),
      whatsapp: t('hero.whatsapp'),
    },
    {
      title: t('hero.slide2Title'),
      text: t('hero.slide2Text'),
      image: images['hero-hurghada'],
      href: `/${locale}/destinations/hurghada`,
      cta: common('viewDetails'),
      whatsapp: t('hero.whatsapp'),
    },
    {
      title: t('hero.slide3Title'),
      text: t('hero.slide3Text'),
      image: images['hero-luxor'],
      href: `/${locale}/destinations/luxor`,
      cta: common('viewDetails'),
      whatsapp: t('hero.whatsapp'),
    },
  ];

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
      <HeroCarousel
        slides={slides}
        whatsappNumber={whatsappNumber}
        locale={locale}
        labels={{
          previous: t('hero.previous'),
          next: t('hero.next'),
          slide: t('hero.slideLabel'),
          whatsapp: t('hero.whatsapp'),
        }}
      />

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
            <div key={card.title} className="rounded-2xl border border-sand-200 bg-white p-6 shadow-card">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <card.icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 font-serif text-lg font-semibold text-brand-900">{card.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{card.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="canvas">
        <SectionHeading title={reviewsT('title')} subtitle={reviewsT('subtitle')} />
        <ReviewsCarousel
          reviews={reviews}
          locale={locale}
          labels={{ verified: reviewsT('verified'), previous: t('hero.previous'), next: t('hero.next') }}
        />
      </Section>

      <Section tone="white">
        <SectionHeading title={faq('title')} subtitle={faq('subtitle')} />
        <FaqAccordion items={faqs} />
      </Section>

      <section className="bg-brand-700 py-16">
        <div className="container flex flex-col items-center gap-6 text-center">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-white md:text-4xl">{newsletter('title')}</h2>
            <p className="mt-3 text-sm leading-6 text-white/90">{newsletter('subtitle')}</p>
          </div>
          <div className="w-full max-w-xl">
            <NewsletterForm />
            <p className="mt-2 text-xs text-white/80">{newsletter('consent')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
