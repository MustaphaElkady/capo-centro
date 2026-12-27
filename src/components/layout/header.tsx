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
  { href: '/hotels', key: 'properties' },
  { href: '/transfers', key: 'transfers' },
  { href: '/blog', key: 'blog' },
  { href: '/contact', key: 'contact' },
] as const;

export function Header({ locale, phone }: { locale: Locale; phone?: string }) {
  const callNumber = phone?.trim() || contact.phone;
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 h-header border-b border-line bg-paper/94 backdrop-blur">
      <div className="mx-auto flex h-header max-w-container items-center justify-between gap-4 px-6 lg:px-8">
        <Logo locale={locale} />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className={cn(
                'rounded-control px-3 py-2 text-small font-medium transition',
                isActive(link.href) ? 'bg-lagoon-100 text-lagoon-600' : 'text-ink hover:text-lagoon-600'
              )}
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${callNumber.replace(/\s/g, '')}`}
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-brand-700 hover:bg-brand-50 xl:flex"
          >
            <Phone className="h-4 w-4" aria-hidden />
            <span dir="ltr">{callNumber}</span>
          </a>
          <LanguageSwitcher locale={locale} label={t('language')} />
          <Link
            href="/trips"
            className="hidden h-12 items-center rounded-control bg-brand-700 px-6 text-label font-medium tracking-[0.02em] text-cream transition hover:bg-brand-500 sm:inline-flex"
          >
            {t('bookNow')}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-line text-brand-800 lg:hidden"
            aria-label={open ? t('close') : t('menu')}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-paper lg:hidden">
          <nav className="mx-auto flex max-w-container flex-col px-6 py-2" aria-label="Mobile">
            {links.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'rounded-control border-b border-line px-3 py-3 text-lead font-medium',
                  isActive(link.href) ? 'bg-brand-50 text-brand-700' : 'text-ink'
                )}
              >
                {t(link.key)}
              </Link>
            ))}
            <a href={`tel:${callNumber.replace(/\s/g, '')}`} className="px-3 py-3 text-sm font-medium text-brand-700" dir="ltr">
              {callNumber}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
