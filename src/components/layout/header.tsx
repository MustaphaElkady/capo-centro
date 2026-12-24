'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from '@/i18n/navigation';
import { Menu, X, Phone } from 'lucide-react';
import { Logo } from './logo';
import { LanguageSwitcher } from './language-switcher';
import { cn } from '@/lib/utils';
import { contact } from '@/lib/site';
import type { Locale } from '@/i18n/routing';

const links = [
  { href: '/', key: 'home' },
  { href: '/trips', key: 'trips' },
  { href: '/hotels', key: 'hotels' },
  { href: '/transfers', key: 'transfers' },
  { href: '/blog', key: 'blog' },
  { href: '/contact', key: 'contact' },
] as const;

export function Header({ locale }: { locale: Locale }) {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="container flex h-[4.5rem] items-center justify-between gap-4">
        <Logo locale={locale} />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className={cn(
                'rounded-full px-3 py-2 text-sm font-medium transition',
                isActive(link.href) ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:text-brand-700'
              )}
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${contact.phone.replace(/\s/g, '')}`}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-brand-700 hover:bg-brand-50 xl:flex"
          >
            <Phone className="h-4 w-4" aria-hidden />
            <span dir="ltr">{contact.phone}</span>
          </a>
          <LanguageSwitcher locale={locale} label={t('language')} />
          <Link
            href="/trips"
            className="hidden rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 sm:inline-flex"
          >
            {t('bookNow')}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-brand-800 lg:hidden"
            aria-label={open ? t('close') : t('menu')}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav className="container flex flex-col py-2" aria-label="Mobile">
            {links.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'rounded-lg px-3 py-3 text-sm font-medium',
                  isActive(link.href) ? 'bg-brand-50 text-brand-700' : 'text-slate-700'
                )}
              >
                {t(link.key)}
              </Link>
            ))}
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="px-3 py-3 text-sm font-medium text-brand-700" dir="ltr">
              {contact.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
