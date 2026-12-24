'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { locales, type Locale } from '@/i18n/routing';
import { cn } from '@/lib/utils';

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className="relative flex items-center gap-1" aria-label={label}>
      <button
        ref={triggerRef}
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls="locale-options"
        onClick={() => setOpen((value) => !value)}
        className="h-8 rounded-chip px-2 text-overline font-semibold uppercase text-brand-700"
      >
        {locale}
      </button>
      {open && (
        <div id="locale-options" className="flex items-center gap-1">
          {locales.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => router.replace(pathname, { locale: item })}
              className={cn(
                'h-8 rounded-chip px-2 text-overline font-semibold uppercase',
                item === locale ? 'bg-brand-100 text-brand-700' : 'text-stone hover:bg-brand-50 hover:text-brand-700'
              )}
              aria-current={item === locale ? 'true' : undefined}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
