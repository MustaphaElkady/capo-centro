/**
 * Copy guard.
 *
 * The site must not promise a licence, an insurance cover, a 24/7 line, a hold
 * period or a response time that no setting backs. This scans the shipped message
 * files for the phrases that used to make those promises, so the copy cannot drift
 * back without someone noticing.
 *
 * Run: node scripts/check-copy.mjs
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const MESSAGES = 'src/messages';

// Phrases that may never appear in shipped copy. Keep them lowercase: matching is
// case-insensitive.
const BANNED = [
  'licensed',
  'licensed boat',
  'licensed guide',
  'insured transport',
  'we hold the room',
  'hold the room for',
  'average reply time',
  'replies within',
  'answer within',
  'verified booking',
  'support available 24/7',
  'covered daily, 24 hours',
  'price you see is the price you pay',
  'drivers track your flight',
  'thousands of travellers',
  'thousands of guests',
  'chosen by thousands',
  'most popular tours',
  'best-selling',
  'best selling',
  'bestselling',
  'best seller',
  'top rated',
  'trusted by',
];

// Keys whose whole purpose is the settings-driven 24/7 label. They are allowed to
// contain "24/7" because the label only renders when the owner ticks the box.
// Keys whose whole purpose is a settings-driven claim: they render only when the owner
// has filled the setting behind them.
const ALLOWED_KEYS = new Set([
  'emergency247',
  'emergencyHint',
  'emergency247Hint',
  'bestseller',
  // Rendered only when site_settings.license_number holds a value.
  'aboutLicensed',
]);

const files = readdirSync(MESSAGES).filter((name) => name.endsWith('.json'));
let failures = 0;

for (const file of files) {
  const messages = JSON.parse(readFileSync(join(MESSAGES, file), 'utf8'));

  const walk = (node, path) => {
    if (node && typeof node === 'object') {
      for (const [key, value] of Object.entries(node)) walk(value, [...path, key]);
      return;
    }
    if (typeof node !== 'string') return;
    const key = path[path.length - 1];
    if (ALLOWED_KEYS.has(key)) return;
    const lower = node.toLowerCase();
    for (const phrase of BANNED) {
      if (lower.includes(phrase)) {
        failures += 1;
        console.error(`${file} ${path.join('.')}: "${phrase}" in "${node.slice(0, 90)}"`);
      }
    }
  };

  walk(messages, []);
}

if (failures > 0) {
  console.error(`\ncopy check failed: ${failures} unbacked claim(s)`);
  process.exit(1);
}
console.log(`ok: no unbacked claim in ${files.length} message files`);
