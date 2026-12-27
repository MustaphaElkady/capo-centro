'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

const ITEMS = ['bookings', 'trips', 'hotels', 'destinations', 'transfers', 'guides', 'reviews', 'blog', 'faq', 'messages', 'newsletter', 'settings', 'security'] as const;

export function AdminNav({ locale }: { locale: string }) {
  const t = useTranslations('admin.nav');
  const pathname = usePathname();

  return (
    <nav className="container no-scrollbar flex gap-1 overflow-x-auto pb-2">
      {ITEMS.map((item) => {
        const href = `/${locale}/admin/${item}`;
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={item}
            href={href}
            className={cn(
              'whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition',
              active ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            )}
          >
            {t(item)}
          </Link>
        );
      })}
    </nav>
  );
}
