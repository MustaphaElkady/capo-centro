import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Mic, Video, MapPinned } from 'lucide-react';
import { AgentCall } from '@/components/agent/agent-call';
import type { AgentCatalog } from '@/lib/agent/planner';
import { getDestinations, getTrips } from '@/lib/data';
import { isLocale, type Locale } from '@/i18n/routing';
import { localizedAlternates } from '@/lib/seo';

/**
 * The call page.
 *
 * The catalogue is read here, on the server, and handed to the agent as plain
 * data: the conversation then runs in the browser, so a chat costs nothing and no
 * key sits in the page. The route itself is not built here. `/[locale]/plan`
 * owns that, and the call hands off to it with the days the visitor said.
 */

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const active: Locale = isLocale(locale) ? locale : 'en';
  const t = await getTranslations({ locale: active, namespace: 'planner' });
  return {
    title: t('title'),
    description: t('lead'),
    alternates: localizedAlternates(active, '/planner'),
  };
}

export default async function PlannerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);

  const [t, trips, destinations] = await Promise.all([getTranslations('planner'), getTrips(), getDestinations()]);

  const catalog: AgentCatalog = {
    cities: [
      ...destinations.map((destination) => ({
        id: destination.slug,
        name: destination.name_i18n[locale] ?? destination.name_i18n.en,
        trips: trips
          .filter((trip) => trip.destination_id === destination.id)
          .map((trip) => ({
            slug: trip.slug,
            title: trip.title_i18n[locale] ?? trip.title_i18n.en,
            price: trip.price,
            durationDays: trip.duration_days,
          })),
      })),
    ],
  };

  const steps = [
    { icon: Mic, text: t('howVoice') },
    { icon: Video, text: t('howVideo') },
    { icon: MapPinned, text: t('howPlan') },
  ];

  return (
    <div className="bg-paper">
      <section className="border-b border-line bg-sand-50">
        <div className="mx-auto max-w-container px-6 py-12 lg:px-8 lg:py-16">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h1 className="mt-3 max-w-3xl font-serif text-display-l font-medium text-brand-900">{t('title')}</h1>
          <p className="mt-4 max-w-2xl text-lead text-stone">{t('lead')}</p>
        </div>
      </section>

      <section className="mx-auto max-w-container px-6 py-8 lg:px-8 lg:py-10">
        <AgentCall locale={locale} catalog={catalog} />
      </section>

      <section className="border-t border-line bg-sand-50">
        <div className="mx-auto max-w-container px-6 py-10 lg:px-8">
          <p className="text-overline uppercase tracking-[0.18em] text-brand-600">{t('howTitle')}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {steps.map((step) => (
              <div key={step.text} className="flex items-start gap-3 rounded-card border border-line bg-paper p-4">
                <step.icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                <p className="text-small text-stone">{step.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-label text-stone">{t('voiceNote')}</p>
        </div>
      </section>
    </div>
  );
}
