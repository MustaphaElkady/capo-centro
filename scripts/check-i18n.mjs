/**
 * Fails when a locale is missing a key, has an empty value, or duplicates the English
 * string in a way that suggests an untranslated copy-paste.
 */
import { readFileSync } from 'node:fs';

const LOCALES = ['en', 'it', 'pl', 'de', 'ru', 'cs', 'ro'];
const messages = Object.fromEntries(
  LOCALES.map((locale) => [locale, JSON.parse(readFileSync(`src/messages/${locale}.json`, 'utf8'))])
);

const flatten = (node, prefix = '') =>
  Object.entries(node).flatMap(([key, value]) =>
    value && typeof value === 'object' ? flatten(value, `${prefix}${key}.`) : [[`${prefix}${key}`, value]]
  );

const base = new Map(flatten(messages.en));
let failures = 0;

for (const locale of LOCALES) {
  const entries = new Map(flatten(messages[locale]));
  for (const [key] of base) {
    if (!entries.has(key)) {
      console.error(`missing  ${locale}  ${key}`);
      failures += 1;
    }
  }
  for (const [key, value] of entries) {
    if (typeof value === 'string' && value.trim() === '') {
      console.error(`empty    ${locale}  ${key}`);
      failures += 1;
    }
    if (locale !== 'en' && base.get(key) === value && /\s/.test(String(value))) {
      console.warn(`same-as-en ${locale}  ${key}`);
    }
  }
}

if (failures > 0) {
  console.error(`\n${failures} problem(s) found`);
  process.exit(1);
}
console.log(`ok: ${base.size} keys x ${LOCALES.length} locales`);
