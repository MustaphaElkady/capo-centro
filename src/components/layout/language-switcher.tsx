'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { locales, type Locale } from '@/i18n/routing';
import { cn } from '@/lib/utils';

/**
 * The trigger is a small chip on the dark header, so its text has to be cream:
 * it used to be brand-700 on a brand-700 bar, which made the only language
 * control invisible at every width. The options open in a panel under the chip
 * rather than inline, because seven inline chips do not fit a 390px header.
 *
 * `expanded` renders the options straight, for the mobile drawer, where there is
 * room and the visitor should not have to open two things to find a language.
 */
export function LanguageSwitcher({
  locale,
  label,
  expanded = false,
  onSelect,
}: {
  locale: Locale;
  label: string;
  expanded?: boolean;
  onSelect?: () => void;
}) {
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

  const choose = (item: Locale) => {
    setOpen(false);
    onSelect?.();
    router.replace(pathname, { locale: item });
  };

  const options = locales.map((item) => (
    <button
      key={item}
      type="button"
      onClick={() => choose(item)}
      aria-current={item === locale ? 'true' : undefined}
      className={cn(
        'h-8 rounded-chip px-2.5 text-overline font-semibold uppercase transition',
        item === locale
          ? 'bg-brand-100 text-brand-700'
          : 'text-stone hover:bg-brand-50 hover:text-brand-700'
      )}
    >
      {item}
    </button>
  ));

  if (expanded) {
    return (
      <div className="flex flex-wrap items-center gap-1" role="group" aria-label={label}>
        {options}
      </div>
    );
  }

  return (
    <div className="relative flex items-center">
      <button
        ref={triggerRef}
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls="locale-options"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          'h-8 rounded-chip border px-2 text-overline font-semibold uppercase transition',
          open
            ? 'border-brand-600 bg-brand-800 text-cream'
            : 'border-brand-600 text-cream hover:bg-brand-800'
        )}
      >
        {locale}
      </button>
      {open && (
        <div
          id="locale-options"
          className="fixed inset-x-4 top-16 z-50 mt-2 flex flex-wrap justify-center gap-1 rounded-card border border-line bg-paper p-2 shadow-lg sm:absolute sm:inset-x-auto sm:end-0 sm:top-full sm:w-max sm:justify-start"
        >
          {options}
        </div>
      )}
    </div>
  );
}
