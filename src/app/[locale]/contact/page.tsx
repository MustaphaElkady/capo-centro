import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { ContactForm } from '@/components/forms/contact-form';
import { contact as details, inquiryMessage, whatsappNumber } from '@/lib/site';
import { getSiteSettings } from '@/lib/settings';
import { whatsappLink } from '@/lib/utils';
import { isLocale, type Locale } from '@/i18n/routing';
import { localizedAlternates } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: isLocale(locale) ? locale : 'en', namespace: 'contact' });
  const active: Locale = isLocale(locale) ? locale : 'en';
  return { title: t('metaTitle'), description: t('metaDescription'), alternates: localizedAlternates(active, '/contact') };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  setRequestLocale(locale);

  const settings = await getSiteSettings();
  const callNumber = settings.phone || details.phone;

  const [t, common, footer] = await Promise.all([
    getTranslations('contact'),
    getTranslations('common'),
    getTranslations('footer'),
  ]);

  const cards = [
    {
      icon: Phone,
      title: t('phone'),
      lines: details.emergencyPhone ? [callNumber, details.emergencyPhone] : [callNumber],
      href: `tel:${callNumber.replace(/\s/g, '')}`,
      dir: 'ltr' as const,
    },
    {
      icon: Mail,
      title: t('email'),
      lines: [details.email],
      href: `mailto:${details.email}`,
    },
    {
      icon: MessageCircle,
      title: t('whatsapp'),
      lines: [whatsappNumber],
      href: whatsappLink(whatsappNumber, inquiryMessage()),
      dir: 'ltr' as const,
    },
    ...(settings?.address ? [{ icon: MapPin, title: t('address'), lines: [settings.address] }] : []),
    { icon: Clock, title: t('hours'), lines: [t('hoursValue')] },
  ];

  return (
    <div className="bg-canvas pb-16">
      <div className="border-b border-slate-200 bg-white">
        <div className="container py-8">
          <Breadcrumbs locale={locale} items={[{ label: common('breadcrumbHome'), href: `/${locale}` }, { label: t('title') }]} />
          <h1 className="mt-4 font-serif text-3xl font-semibold text-brand-900 md:text-4xl">{t('title')}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{t('subtitle')}</p>
        </div>
      </div>

      <div className="container py-10">
        <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
          <div className="space-y-4">
            {cards.map((card) => (
              <div key={card.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <card.icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-slate-400">{card.title}</p>
                  {card.lines.map((line) =>
                    card.href ? (
                      <a key={line} href={card.href} dir={card.dir} className="mt-0.5 block text-sm font-medium text-brand-800 hover:text-brand-600">
                        {line}
                      </a>
                    ) : (
                      <p key={line} className="mt-0.5 text-sm text-slate-700">{line}</p>
                    )
                  )}
                </div>
              </div>
            ))}
            <p className="rounded-2xl bg-brand-700 p-5 text-sm text-white">{t('responseTime')}</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-brand-900">{t('formTitle')}</h2>
            <p className="mb-6 mt-1 text-sm text-slate-600">{t('formSubtitle')}</p>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
