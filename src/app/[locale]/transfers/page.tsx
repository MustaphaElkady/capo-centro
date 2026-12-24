import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Clock, Plane, ShieldCheck, Wallet } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { BookingForm } from '@/components/forms/booking-form';
import { VehicleCard } from '@/components/cards';
import { Section, SectionHeading } from '@/components/section';
import { getVehicles } from '@/lib/data';
import { isLocale, type Locale } from '@/i18n/routing';
import { text } from '@/lib/utils';
import { localizedAlternates } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: isLocale(locale) ? locale : 'en', namespace: 'transfers' });
  const active: Locale = isLocale(locale) ? locale : 'en';
  return { title: t('metaTitle'), description: t('metaDescription'), alternates: localizedAlternates(active, '/transfers') };
}

export default async function TransfersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);

  const [t, common, vehicles] = await Promise.all([
    getTranslations('transfers'),
    getTranslations('common'),
    getVehicles(),
  ]);

  const airports = [
    { value: 'hurghada', label: t('airports.hurghada') },
    { value: 'marsa-alam', label: t('airports.marsa-alam') },
    { value: 'luxor', label: t('airports.luxor') },
  ];

  const reasons = [
    { icon: Plane, title: t('reliable'), text: t('reliableText') },
    { icon: Wallet, title: t('pricing'), text: t('pricingText') },
    { icon: Clock, title: t('availability'), text: t('availabilityText') },
  ];

  return (
    <div className="bg-canvas">
      <div className="border-b border-slate-200 bg-white">
        <div className="container py-8">
          <Breadcrumbs locale={locale} items={[{ label: common('breadcrumbHome'), href: `/${locale}` }, { label: t('title') }]} />
          <h1 className="mt-4 font-serif text-3xl font-semibold text-brand-900 md:text-4xl">{t('title')}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{t('subtitle')}</p>
        </div>
      </div>

      <Section tone="canvas">
        <SectionHeading title={t('airportsTitle')} subtitle={t('airportNote')} />
        <div className="grid gap-4 sm:grid-cols-3">
          {airports.map((airport) => (
            <div key={airport.value} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <Plane className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="font-semibold text-brand-900">{airport.label}</p>
                <p className="text-xs text-slate-500">{t('airportNote')}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading title={t('fleet')} />
        <div className="grid gap-6 md:grid-cols-3">
          {vehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              name={text(vehicle.name_i18n, locale)}
              description={text(vehicle.description_i18n, locale)}
              image={vehicle.image_url}
              price={vehicle.price}
              passengers={vehicle.max_passengers}
              locale={locale}
              labels={{ upTo: t('upTo', { count: vehicle.max_passengers }), oneWay: t('oneWay') }}
            />
          ))}
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
          <div>
            <SectionHeading align="start" title={t('whyTitle')} />
            <div className="space-y-4">
              {reasons.map((reason) => (
                <div key={reason.title} className="flex gap-4 rounded-2xl border border-sand-200 bg-white p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                    <reason.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="font-semibold text-brand-900">{reason.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{reason.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-brand-700 p-5 text-white">
              <ShieldCheck className="h-6 w-6" aria-hidden />
              <p className="text-sm">{t('pricingText')}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="font-serif text-xl font-semibold text-brand-900">{t('bookTransfer')}</h2>
            <p className="mb-4 mt-1 text-xs text-slate-500">{t('bookTransferSubtitle')}</p>
            <BookingForm
              bookingType="transfer"
              itemTitle={t('title')}
              mode="transfer"
              airports={airports}
              vehicles={vehicles.map((vehicle) => ({
                value: vehicle.slug,
                label: `${text(vehicle.name_i18n, locale)} · $${vehicle.price}`,
                price: vehicle.price,
              }))}
            />
          </div>
        </div>
      </Section>
    </div>
  );
}
