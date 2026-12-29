import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { Locale } from '@/i18n/routing';
import { breadcrumbSchema } from '@/lib/schema';
import { getSiteUrl } from '@/lib/site';

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { locale?: Locale; items: Crumb[] }) {
  const Chevron = ChevronRight;
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(getSiteUrl(), items)) }}
      />
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-1.5">
          {index > 0 && <Chevron className="h-3.5 w-3.5 text-slate-300" aria-hidden />}
          {item.href ? (
            <Link href={item.href} className="hover:text-brand-700">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-slate-700">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
