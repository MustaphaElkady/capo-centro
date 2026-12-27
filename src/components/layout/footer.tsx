import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { contact, inquiryMessage, whatsappNumber } from '@/lib/site';
import { whatsappLink } from '@/lib/utils';
import type { Locale } from '@/i18n/routing';
import type { ResolvedSettings } from '@/lib/settings';
import { Logo } from './logo';

export function Footer({ locale, settings }: { locale: Locale; settings?: ResolvedSettings }) {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');

  return (
    <footer className="mt-auto border-t border-cream/15 bg-brand-700 text-cream">
      <div className="mx-auto grid max-w-container gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo locale={locale} tone="gold" />
          <p className="mt-4 text-small font-medium text-sunset-500">{t('tagline')}</p>
          <p className="mt-3 text-small leading-6 text-cream/85">{settings?.licenseNumber ? t('aboutLicensed') : t('about')}</p>
          <div className="mt-4 flex items-center gap-3">
            <a href={contact.facebook} target="_blank" rel="noreferrer noopener" aria-label="Facebook" className="rounded-pill bg-cream p-2 text-brand-700 hover:bg-brand-100">
              <Facebook className="h-4 w-4" />
            </a>
            <a href={contact.instagram} target="_blank" rel="noreferrer noopener" aria-label="Instagram" className="rounded-pill bg-cream p-2 text-brand-700 hover:bg-brand-100">
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-serif text-subheading font-medium text-brand-200">{t('quickLinks')}</h3>
          <ul className="mt-4 space-y-2 text-small text-cream/85">
            <li><Link className="hover:text-cream" href={`/${locale}`}>{nav('home')}</Link></li>
            <li><Link className="hover:text-cream" href={`/${locale}/trips`}>{nav('trips')}</Link></li>
            <li><Link className="hover:text-cream" href={`/${locale}/hotels`}>{nav('properties')}</Link></li>
            <li><Link className="hover:text-cream" href={`/${locale}/blog`}>{nav('blog')}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-subheading font-medium text-brand-200">{t('support')}</h3>
          <ul className="mt-4 space-y-2 text-small text-cream/85">
            <li><Link className="hover:text-cream" href={`/${locale}/contact`}>{nav('contact')}</Link></li>
            <li><Link className="hover:text-cream" href={`/${locale}/faq`}>{t('faq')}</Link></li>
            <li><Link className="hover:text-cream" href={`/${locale}/privacy`}>{t('privacy')}</Link></li>
            <li><Link className="hover:text-cream" href={`/${locale}/transfers`}>{nav('transfers')}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-subheading font-medium text-brand-200">{t('contact')}</h3>
          <ul className="mt-4 space-y-3 text-small text-cream/85">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
              <a href={`tel:${(settings?.phone ?? contact.phone).replace(/\s/g, '')}`} dir="ltr" className="hover:text-brand-700">{settings?.phone ?? contact.phone}</a>
            </li>
            <li className="flex items-start gap-2">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
              <a href={whatsappLink(whatsappNumber, inquiryMessage())} target="_blank" rel="noreferrer noopener" dir="ltr" className="hover:text-brand-700">{whatsappNumber}</a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
              <a href={`mailto:${contact.email}`} className="hover:text-brand-700">{contact.email}</a>
            </li>
            {settings?.address ? (
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                <span>{settings.address}</span>
              </li>
            ) : null}
            {settings?.emergencyPhone ? (
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                <a href={`tel:${settings.emergencyPhone.replace(/\s/g, '')}`} dir="ltr" className="hover:text-brand-700">
                  {settings.emergencyPhone}
                  {settings.emergency247 ? ` · ${t('emergency247')}` : ''}
                </a>
              </li>
            ) : null}
          </ul>
          <p className="mt-4 text-small text-brand-200">{t('hours')}</p>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="mx-auto flex max-w-container flex-col items-center justify-between gap-2 px-6 py-5 text-small text-brand-200 sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} Desert Soul. {t('rights')}</p>
          <p>
            Desert Soul Tours &amp; Properties · Red Sea, Egypt
            {settings?.licenseNumber ? ` · ${t('license')} ${settings.licenseNumber}` : ''}
          </p>
        </div>
      </div>
    </footer>
  );
}
