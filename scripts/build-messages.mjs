/**
 * Builds src/messages/{en,it,pl,de}.json from the single multilingual source of
 * truth in scripts/i18n/. Keeping every string in one file makes it impossible for
 * one locale to drift out of sync: the build fails if a tuple is missing a language.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { messages } from './i18n/index.mjs';

const LOCALES = ['en', 'it', 'pl', 'de', 'ru', 'cs', 'ro'];
const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, '..', 'src', 'messages');

const isTuple = (value) =>
  value && typeof value === 'object' && !Array.isArray(value) &&
  Object.keys(value).length === LOCALES.length && LOCALES.every((l) => typeof value[l] === 'string');

function project(node, locale, path) {
  if (isTuple(node)) return node[locale];
  if (node && typeof node === 'object') {
    const out = {};
    for (const [key, value] of Object.entries(node)) {
      out[key] = project(value, locale, `${path}.${key}`);
    }
    return out;
  }
  throw new Error(`Message leaf at ${path} is not a 5-locale tuple`);
}

mkdirSync(outDir, { recursive: true });
for (const locale of LOCALES) {
  const tree = project(messages, locale, 'root');
  writeFileSync(join(outDir, `${locale}.json`), JSON.stringify(tree, null, 2) + '\n', 'utf8');
  console.log(`wrote src/messages/${locale}.json`);
}
