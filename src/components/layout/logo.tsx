import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ locale, className, compact }: { locale: string; className?: string; compact?: boolean }) {
  return (
    <Link href={`/${locale}`} className={cn('group flex items-center gap-3', className)} aria-label="Capo Centro">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-600 font-serif text-xl font-bold text-white shadow-sm ring-2 ring-brand-100 transition group-hover:bg-brand-700">
        E
      </span>
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className="font-serif text-lg font-semibold text-brand-800">Capo Centro</span>
          <span className="text-[11px] uppercase tracking-[0.16em] text-brand-500">Egypt Travel</span>
        </span>
      )}
    </Link>
  );
}
