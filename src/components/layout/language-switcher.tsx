'use client';

import { useState, useRef, useEffect } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { localeNames, locales, type Locale } from '@/i18n/routing';
import { ChevronDown, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={label}
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-brand-800 transition hover:border-brand-300 hover:bg-brand-50"
      >
        <Globe className="h-4 w-4" aria-hidden />
        <span className="uppercase">{locale}</span>
        <ChevronDown className={cn('h-3.5 w-3.5 transition', open && 'rotate-180')} aria-hidden />
      </button>
      {open && (
        <ul className="absolute end-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lift">
          {locales.map((item) => (
            <li key={item}>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  router.replace(pathname, { locale: item });
                }}
                className={cn(
                  'flex w-full items-center justify-between px-4 py-2 text-sm transition hover:bg-brand-50',
                  item === locale ? 'font-semibold text-brand-700' : 'text-slate-600'
                )}
              >
                <span>{localeNames[item]}</span>
                <span className="text-[10px] uppercase text-slate-400">{item}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
