/**
 * Reads what a traveller said.
 *
 * Deliberately small and explainable: the demo has to work by voice in four
 * languages without a model behind it, so the vocabulary is the vocabulary of
 * this conversation (days, month, pace, cheaper hotels, send it to the team).
 * Anything outside it returns 'unknown' and the agent offers the choices again
 * instead of guessing.
 */

export type Intent =
  | { kind: 'days'; days: number }
  | { kind: 'month'; month: number | null }
  | { kind: 'cheaper' }
  | { kind: 'comfort' }
  | { kind: 'variant'; variant: 'all' | 'red-sea' }
  | { kind: 'price' }
  | { kind: 'why' }
  | { kind: 'book' }
  | { kind: 'reset' }
  | { kind: 'unknown' };

const NUMBER_WORDS: Record<string, number> = {
  // English
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17,
  eighteen: 18, nineteen: 19, twenty: 20, thirty: 30,
  // German
  eins: 1, ein: 1, zwei: 2, drei: 3, vier: 4, fünf: 5, funf: 5, sechs: 6, sieben: 7, acht: 8,
  neun: 9, zehn: 10, elf: 11, zwölf: 12, zwolf: 12, dreizehn: 13, vierzehn: 14, fünfzehn: 15,
  sechzehn: 16, siebzehn: 17, achtzehn: 18, neunzehn: 19, zwanzig: 20, dreißig: 30, dreissig: 30,
  // Italian
  uno: 1, due: 2, tre: 3, quattro: 4, cinque: 5, sei: 6, sette: 7, otto: 8, nove: 9, dieci: 10,
  undici: 11, dodici: 12, tredici: 13, quattordici: 14, quindici: 15, sedici: 16, diciassette: 17,
  diciotto: 18, diciannove: 19, venti: 20, trenta: 30,
  // Polish
  jeden: 1, jedna: 1, dwa: 2, dwie: 2, trzy: 3, cztery: 4, pięć: 5, piec: 5, sześć: 6, szesc: 6,
  siedem: 7, osiem: 8, dziewięć: 9, dziewiec: 9, dziesięć: 10, dziesiec: 10, jedenaście: 11,
  dwanaście: 12, trzynaście: 13, czternaście: 14, piętnaście: 15, szesnaście: 16,
  siedemnaście: 17, osiemnaście: 18, dziewiętnaście: 19, dwadzieścia: 20, trzydzieści: 30,
};

const MONTHS = [
  ['january', 'januar', 'gennaio', 'styczeń', 'stycznia', 'styczen'],
  ['february', 'februar', 'febbraio', 'luty', 'lutego'],
  ['march', 'märz', 'marz', 'marzo', 'marzec', 'marca'],
  ['april', 'aprile', 'kwiecień', 'kwietnia', 'kwiecien'],
  ['may', 'mai', 'maggio', 'maj', 'maja'],
  ['june', 'juni', 'giugno', 'czerwiec', 'czerwca'],
  ['july', 'juli', 'luglio', 'lipiec', 'lipca'],
  ['august', 'agosto', 'sierpień', 'sierpnia', 'sierpien'],
  ['september', 'settembre', 'wrzesień', 'wrzesnia', 'wrzesien'],
  ['october', 'oktober', 'ottobre', 'październik', 'pazdziernik', 'pazdziernika'],
  ['november', 'novembre', 'listopad', 'listopada'],
  ['december', 'dezember', 'dicembre', 'grudzień', 'grudzien', 'grudnia'],
];

const UNSET_MONTH = ['not sure', 'no idea', 'unsure', 'egal', 'nicht sicher', 'non so', 'non ancora', 'nie wiem', 'jeszcze nie', 'any month', 'irgendein'];

const CHEAPER = ['cheap', 'cheaper', 'budget', 'günstig', 'gunstig', 'billig', 'econom', 'tanie', 'tanio', 'tańsz', 'tansz'];
const COMFORT = ['nicer', 'better hotel', 'upgrade', 'besser', 'migliore', 'lepsze', 'lepszy', 'comfort'];
const RED_SEA = ['red sea', 'rotes meer', 'mar rosso', 'morze czerwone', 'morza czerwonego', 'two stops', 'zwei stationen', 'due tappe', 'dwa przystanki'];
const ALL_FOUR = ['all four', 'alle vier', 'tutte e quattro', 'wszystkie cztery', 'four stops', 'vier stationen'];
const WHY = ['why', 'warum', 'perché', 'perche', 'dlaczego'];
const BOOK = ['whatsapp', 'book', 'send', 'team', 'buchen', 'senden', 'prenot', 'mandare', 'invia', 'rezerw', 'wyślij', 'wyslij', 'contact', 'human', 'agent'];
const PRICE = ['price', 'cost', 'how much', 'total', 'preis', 'kosten', 'prezzo', 'costo', 'cena', 'ile', 'koszt'];
const RESET = ['start again', 'restart', 'reset', 'neu starten', 'von vorne', 'ricomincia', 'da capo', 'od nowa', 'jeszcze raz'];

const normalise = (value: string) =>
  ` ${value
    .toLowerCase()
    .replace(/[’']/g, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()} `;

const has = (text: string, words: string[]) => words.some((word) => text.includes(` ${word}`) || text.includes(`${word} `));

function parseDays(text: string): number | null {
  const weeks = text.match(/(\d{1,2})\s*(week|weeks|woche|wochen|settiman|tygodni|tydzien|tydzień)/);
  if (weeks) return Math.min(45, Number(weeks[1]) * 7);
  if (has(text, ['week', 'woche', 'una settimana', 'settimana', 'tydzień', 'tydzien'])) return 7;
  if (has(text, ['two weeks', 'zwei wochen', 'due settimane', 'dwa tygodnie'])) return 14;

  const digits = text.match(/(\d{1,2})/);
  if (digits) {
    const value = Number(digits[1]);
    if (value >= 1 && value <= 45) return value;
  }
  for (const [word, value] of Object.entries(NUMBER_WORDS)) {
    if (text.includes(` ${word} `)) return value;
  }
  return null;
}

export function readIntent(raw: string): Intent {
  const text = normalise(raw);
  if (!text.trim()) return { kind: 'unknown' };

  if (has(text, RESET)) return { kind: 'reset' };
  if (has(text, ALL_FOUR)) return { kind: 'variant', variant: 'all' };
  if (has(text, RED_SEA)) return { kind: 'variant', variant: 'red-sea' };

  const days = parseDays(text);
  if (days !== null) return { kind: 'days', days };

  if (has(text, CHEAPER)) return { kind: 'cheaper' };
  if (has(text, COMFORT)) return { kind: 'comfort' };

  for (let index = 0; index < MONTHS.length; index += 1) {
    if (has(text, MONTHS[index])) return { kind: 'month', month: index + 1 };
  }
  if (has(text, UNSET_MONTH)) return { kind: 'month', month: null };

  if (has(text, PRICE)) return { kind: 'price' };
  if (has(text, WHY)) return { kind: 'why' };
  if (has(text, BOOK)) return { kind: 'book' };
  return { kind: 'unknown' };
}
