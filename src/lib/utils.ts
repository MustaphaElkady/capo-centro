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

/**
 * Minutes between two "HH:MM" clock times, for trips that publish a pickup and a
 * return time but no explicit total. A return earlier than the pickup means the
 * trip runs past midnight, so a full day is added instead of a negative number.
 * Returns null when either time is missing or not a valid clock time.
 */
export function durationMinutesFromTimes(
  pickup?: string | null,
  back?: string | null
): number | null {
  const parse = (value?: string | null) => {
    const match = /^(\d{1,2})[:.](\d{2})$/.exec((value ?? '').trim());
    if (!match) return null;
    const hours = Number(match[1]);
    const minutes = Number(match[2]);
    if (hours > 23 || minutes > 59) return null;
    return hours * 60 + minutes;
  };
  const start = parse(pickup);
  const end = parse(back);
  if (start === null || end === null) return null;
  const diff = end - start;
  return diff > 0 ? diff : diff + 24 * 60;
}
