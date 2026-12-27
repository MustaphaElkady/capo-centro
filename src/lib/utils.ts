import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Locale } from '@/i18n/routing';
import type { I18nFacts, I18nItinerary, I18nList, I18nText } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function text(value: I18nText | null | undefined, locale: Locale): string {
  if (!value) return '';
  return value[locale] ?? value.en ?? '';
}

export function list(value: I18nList | null | undefined, locale: Locale): string[] {
  if (!value) return [];
  return value[locale] ?? value.en ?? [];
}

export function facts(value: I18nFacts | null | undefined, locale: Locale) {
  if (!value) return null;
  return value[locale] ?? value.en ?? null;
}

export function itinerary(value: I18nItinerary | null | undefined, locale: Locale) {
  if (!value) return [];
  return value[locale] ?? value.en ?? [];
}

/**
 * Formats an amount in the currency the listing actually stores. The default is
 * EUR because that is what the catalogue is priced in; pass the row's currency
 * when it differs.
 */
export function money(amount: number, locale: Locale, currency: string = 'EUR'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency || 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function shortDate(value: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value));
}

export function whatsappLink(number: string, message: string): string {
  const digits = number.replace(/[^\d]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function readingTime(content: string): number {
  return Math.max(1, Math.round(content.split(/\s+/).length / 200));
}
