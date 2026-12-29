import { defineRouting } from 'next-intl/routing';

export const locales = ['en', 'it', 'pl', 'de', 'ru', 'cs', 'ro'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
  en: 'English',
  it: 'Italiano',
  pl: 'Polski',
  de: 'Deutsch',
  ru: 'Русский',
  cs: 'Čeština',
  ro: 'Română',
};

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'always',
  localeDetection: true,
});

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}
