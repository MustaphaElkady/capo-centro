'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { localeNames, locales, type Locale } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import { LocaleFlag } from './locale-flag';

/**
 * The trigger is a small chip on the dark header, so its edge has to be visible:
 * it used to be brand-700 on a brand-700 bar, which made the only language
 * control invisible at every width. The options open in a panel under the chip
 * rather than inline, because seven inline chips do not fit a 390px header.
 *
 * Each language is shown as its flag and nothing else; the name stays in the
 * accessible label, so a screen reader still says "Русский" rather than "RU".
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
      aria-label={localeNames[item]}
      title={localeNames[item]}
      aria-current={item === locale ? 'true' : undefined}
      className={cn(
        'grid h-8 w-8 place-items-center rounded-chip transition',
        item === locale
          ? 'bg-brand-100 ring-2 ring-brand-600'
          : 'hover:bg-brand-50 hover:ring-1 hover:ring-brand-600/40'
      )}
    >
      <LocaleFlag locale={item} className="h-4 w-6" />
    </button>
  ));

  if (expanded) {
    return (
      <div className="flex flex-nowrap items-center gap-1" role="group" aria-label={label}>
        {options}
      </div>
    );
  }

  return (
    <div className="relative flex items-center">
      <button
        ref={triggerRef}
        type="button"
        aria-label={`${label}: ${localeNames[locale]}`}
        title={localeNames[locale]}
        aria-expanded={open}
        aria-controls="locale-options"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          'grid h-8 w-9 place-items-center rounded-chip border transition',
          open ? 'border-sunset-500 bg-brand-800' : 'border-brand-600 hover:bg-brand-800'
        )}
      >
        <LocaleFlag locale={locale} className="h-4 w-6" />
      </button>
      {open && (
        <div
          id="locale-options"
          className="fixed inset-x-4 top-16 z-50 mt-2 flex flex-nowrap justify-center gap-1 rounded-card border border-line bg-paper p-2 shadow-lg sm:absolute sm:inset-x-auto sm:end-0 sm:top-full sm:w-max sm:justify-start"
        >
          {options}
        </div>
      )}
    </div>
  );
}
