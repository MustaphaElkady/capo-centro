import { describe, expect, it } from 'vitest';
import { captionsFor, durationMinutesFromTimes, facts, list, text } from '@/lib/utils';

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
    expect(text({ en: 'Hello', de: 'Hallo' }, 'de')).toBe('Hallo');
  });

  it('falls back to English when the language is missing', () => {
    expect(text({ en: 'Hello' }, 'de')).toBe('Hello');
  });

  it('falls back to English when the language is blank', () => {
    expect(text({ en: 'Hello', de: '   ' }, 'de')).toBe('Hello');
  });

  it('returns an empty string when nothing is set', () => {
    expect(text({}, 'de')).toBe('');
    expect(text(null, 'de')).toBe('');
  });

  it('treats an empty list as missing', () => {
    expect(list({ en: ['one'], pl: [] }, 'pl')).toEqual(['one']);
    expect(list({ en: ['one'], pl: ['jeden'] }, 'pl')).toEqual(['jeden']);
  });

  it('treats empty facts as missing', () => {
    expect(facts({ en: { a: '1' }, it: {} } as never, 'it')).toEqual({ a: '1' });
  });
});

describe('captionsFor', () => {
  it('prefers the localized captions', () => {
    expect(captionsFor({ de: ['Bild'] }, ['Photo'], 'de')).toEqual(['Bild']);
  });

  it('falls back to the single-language list', () => {
    expect(captionsFor(null, ['Photo'], 'de')).toEqual(['Photo']);
    expect(captionsFor({ de: [] }, ['Photo'], 'de')).toEqual(['Photo']);
  });

  it('returns null so the gallery can build its own alt', () => {
    expect(captionsFor(null, null, 'de')).toBeNull();
    expect(captionsFor({}, [], 'de')).toBeNull();
  });
});
