import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { contact } from '@/lib/site';
import type { Locale } from '@/i18n/routing';

export function Footer({ locale }: { locale: Locale }) {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');

  return (
    <footer className="mt-auto border-t border-slate-200 bg-sand-50">
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 font-serif text-xl font-bold text-white">
              E
            </span>
            <div className="leading-tight">
              <p className="font-serif text-lg font-semibold text-brand-800">Egypt Travel</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-brand-500">Experience</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">{t('about')}</p>
          <div className="mt-4 flex items-center gap-3">
            <a href={contact.facebook} target="_blank" rel="noreferrer noopener" aria-label="Facebook" className="rounded-full bg-white p-2 text-brand-700 shadow-sm hover:bg-brand-50">
              <Facebook className="h-4 w-4" />
            </a>
            <a href={contact.instagram} target="_blank" rel="noreferrer noopener" aria-label="Instagram" className="rounded-full bg-white p-2 text-brand-700 shadow-sm hover:bg-brand-50">
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-serif text-base font-semibold text-brand-800">{t('quickLinks')}</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li><Link className="hover:text-brand-700" href={`/${locale}`}>{nav('home')}</Link></li>
            <li><Link className="hover:text-brand-700" href={`/${locale}/trips`}>{nav('trips')}</Link></li>
            <li><Link className="hover:text-brand-700" href={`/${locale}/hotels`}>{nav('hotels')}</Link></li>
            <li><Link className="hover:text-brand-700" href={`/${locale}/blog`}>{nav('blog')}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-base font-semibold text-brand-800">{t('support')}</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li><Link className="hover:text-brand-700" href={`/${locale}/contact`}>{nav('contact')}</Link></li>
            <li><Link className="hover:text-brand-700" href={`/${locale}/faq`}>{t('faq')}</Link></li>
            <li><Link className="hover:text-brand-700" href={`/${locale}/privacy`}>{t('privacy')}</Link></li>
            <li><Link className="hover:text-brand-700" href={`/${locale}/transfers`}>{nav('transfers')}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-base font-semibold text-brand-800">{t('contact')}</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`} dir="ltr" className="hover:text-brand-700">{contact.phone}</a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
              <a href={`mailto:${contact.email}`} className="hover:text-brand-700">{contact.email}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
              <span>{t('address')}</span>
            </li>
          </ul>
          <p className="mt-4 text-xs text-brand-600">{t('hours')}</p>
        </div>
      </div>

      <div className="border-t border-sand-200">
        <div className="container flex flex-col items-center justify-between gap-2 py-5 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Egypt Travel Experience. {t('rights')}</p>
          <p>Capo Centro · Red Sea, Egypt</p>
        </div>
      </div>
    </footer>
  );
}
