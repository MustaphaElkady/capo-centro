import { describe, expect, it } from 'vitest';
import { captionsFor, durationMinutesFromTimes, facts, list, text } from '@/lib/utils';
import type { I18nFacts, I18nList, I18nText } from '@/lib/types';

/**
 * The site types require every locale, which is the point of the fallback tests:
 * real rows arrive with keys missing or blank, so the fixtures say so explicitly.
 */
const partialText = (value: Record<string, string>) => value as unknown as I18nText;
const partialList = (value: Record<string, string[]>) => value as unknown as I18nList;
const partialFacts = (value: Record<string, Record<string, string>>) => value as unknown as I18nFacts;

describe('durationMinutesFromTimes', () => {
  it('measures a same-day trip', () => {
    expect(durationMinutesFromTimes('08:00', '16:30')).toBe(510);
  });

  it('treats a return before the pickup as after midnight', () => {
    expect(durationMinutesFromTimes('22:00', '02:00')).toBe(240);
  });

  it('returns null when a time is missing or malformed', () => {
    expect(durationMinutesFromTimes(null, '16:30')).toBeNull();
    expect(durationMinutesFromTimes('08:00', '')).toBeNull();
    // A single-digit hour with a dot separator is accepted, the way people write it.
    expect(durationMinutesFromTimes('8.30', '16:30')).toBe(480);
    expect(durationMinutesFromTimes('25:00', '16:30')).toBeNull();
  });
});

describe('i18n fallback', () => {
  it('uses the visitor language when it is there', () => {
    expect(text(partialText({ en: 'Hello', de: 'Hallo' }), 'de')).toBe('Hallo');
  });

  it('falls back to English when the language is missing', () => {
    expect(text(partialText({ en: 'Hello' }), 'de')).toBe('Hello');
  });

  it('falls back to English when the language is blank', () => {
    expect(text(partialText({ en: 'Hello', de: '   ' }), 'de')).toBe('Hello');
  });

  it('returns an empty string when nothing is set', () => {
    expect(text(partialText({}), 'de')).toBe('');
    expect(text(null, 'de')).toBe('');
  });

  it('treats an empty list as missing', () => {
    expect(list(partialList({ en: ['one'], pl: [] }), 'pl')).toEqual(['one']);
    expect(list(partialList({ en: ['one'], pl: ['jeden'] }), 'pl')).toEqual(['jeden']);
  });

  it('treats empty facts as missing', () => {
    expect(facts(partialFacts({ en: { a: '1' }, it: {} }), 'it')).toEqual({ a: '1' });
  });
});

describe('captionsFor', () => {
  it('prefers the localized captions', () => {
    expect(captionsFor(partialList({ de: ['Bild'] }), ['Photo'], 'de')).toEqual(['Bild']);
  });

  it('falls back to the single-language list', () => {
    expect(captionsFor(null, ['Photo'], 'de')).toEqual(['Photo']);
    expect(captionsFor(partialList({ de: [] }), ['Photo'], 'de')).toEqual(['Photo']);
  });

  it('returns null so the gallery can build its own alt', () => {
    expect(captionsFor(null, null, 'de')).toBeNull();
    expect(captionsFor(partialList({}), [], 'de')).toBeNull();
  });
});
