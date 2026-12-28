import type { Locale } from '@/i18n/routing';
import { de } from './copy.de';
import { it } from './copy.it';
import { pl } from './copy.pl';

/**
 * Everything the agent says.
 *
 * Kept in one typed shape per locale rather than in the message bundles: the
 * agent's lines are conversational and interdependent (a warning is followed by
 * a question), so they are easier to keep honest side by side. The type below
 * makes a missing line a build error in every language.
 */
export interface AgentCopy {
  role: string;
  greet: string;
  greetChips: string[];
  askMonth: string;
  monthChips: string[];
  askPace: string;
  paceChips: string[];
  planIntro: string;
  then: string;
  routeCta: string;
  tripsFromLine: string;
  tooShort: string;
  express: string;
  luxorHeat: string;
  sharmOnRequest: string;
  hint: string;
  unknown: string;
  cheaper: string;
  comfort: string;
  daysChanged: string;
  paceChanged: string;
  why: string;
  book: string;
  whatsappCta: string;
  micUnsupported: string;
  micDenied: string;
  cameraDenied: string;
  listening: string;
  speaking: string;
  thinking: string;
  idle: string;
  modeVoice: string;
  modeVideo: string;
  modeText: string;
  reset: string;
  freeDay: string;
  sharmName: string;
  sharmDays: string[];
  chips: {
    moreDays: string;
    slower: string;
    cheaper: string;
    nicer: string;
    redSea: string;
    allFour: string;
    days: string;
  };
  priceHotels: string;
  priceExperiences: string;
  priceNone: string;
  labels: {
    plan: string;
    day: string;
    night: string;
    nights: string;
    arrival: string;
    stay: string;
    transfer: string;
    departure: string;
    transferDetail: string;
    road: string;
    flight: string;
    hotel: string;
    experience: string;
    from: string;
    perNight: string;
    perRoom: string;
    perPerson: string;
    onRequest: string;
    hotelsFrom: string;
    experiencesFrom: string;
    openTrip: string;
    stops: string;
    notPriced: string;
    tripsFrom: string;
  };
}

/** Fills {placeholders} without pulling in a formatter for four short lines. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match
  );
}

export const en: AgentCopy = {
  role: 'Trip planner',
  greet: "Hi, I'm Nour, the trip planner at Desert Soul. How many days are you staying in Egypt?",
  greetChips: ['7 days', '10 days', '14 days'],
  askMonth: 'Which month are you travelling? The season changes what I would suggest.',
  monthChips: ['March', 'July', 'October', 'Not sure yet'],
  askPace: 'Last thing: how do you like to travel? Relaxed, balanced, or packed?',
  paceChips: ['Relaxed', 'Balanced', 'Packed'],
  planIntro: '{days} days in Egypt: {stops}.',
  then: 'then',
  routeCta: 'Open the full route',
  tripsFromLine: 'Trips from {amount} per person.',
  tooShort:
    '{days} days is short for this route: it reaches {stops} stops, one night each. Give me a bigger number and I will lay it out again.',
  express:
    '{days} days is quick: some stops get a single night. It works if you do not mind moving most mornings.',
  luxorHeat:
    'Luxor runs above 40°C in {month}. Start early there and keep the afternoons free.',
  sharmOnRequest: 'Sharm is arranged on request: we do not publish a price for it yet.',
  hint: 'Say a different number of days and I will lay it out again, or open the full route.',
  unknown: 'I can change the days, the pace, or the hotels. Or I can send this plan to the team.',
  cheaper: 'Done, every stop is on the cheapest hotel now.',
  comfort: 'Back to the better hotels.',
  daysChanged: '{days} days it is.',
  paceChanged: 'Pace set to {pace}.',
  why: 'They are the four stops you asked for: the reef at Marsa Alam, the wrecks off Hurghada, the temples at Luxor, and Sinai at Sharm.',
  book: 'I can send this plan to the team on WhatsApp and they will come back with dates and availability.',
  whatsappCta: 'Send this plan on WhatsApp',
  micUnsupported: 'This browser cannot listen. Type below, or open the page in Chrome.',
  micDenied: 'I cannot reach your microphone. You can type instead.',
  cameraDenied: 'The camera is blocked, so we will do this by voice. That is fine.',
  listening: 'Listening…',
  speaking: 'Speaking…',
  thinking: 'Thinking…',
  idle: 'Tap to speak',
  modeVoice: 'Voice',
  modeVideo: 'Video',
  modeText: 'Type',
  reset: 'Start again',
  freeDay: 'Beach and reef at your own pace',
  sharmName: 'Sharm El-Sheikh',
  sharmDays: ['Ras Mohammed reef day', 'Tiran Strait snorkelling', 'Naama Bay evening'],
  chips: {
    moreDays: 'Add 2 days',
    slower: 'Slower',
    cheaper: 'Cheaper hotels',
    nicer: 'Better hotels',
    redSea: 'Red Sea only',
    allFour: 'Keep all four',
    days: '{n} days',
  },
  priceHotels: 'Hotels from {amount} per room for {nights} nights.',
  priceExperiences: 'Experiences from {amount} per person.',
  priceNone: 'Nothing on this route is priced yet, so the team quotes it directly.',
  labels: {
    plan: 'Your plan',
    day: 'Day {n}',
    night: '1 night',
    nights: '{n} nights',
    arrival: 'Arrive in {city}',
    stay: 'Full day in {city}',
    transfer: 'Transfer to {city}',
    departure: 'Fly home from {city}',
    transferDetail: '{from} to {to}, {duration} by {mode}',
    road: 'road',
    flight: 'flight',
    hotel: 'Hotel',
    experience: 'Experience',
    from: 'from',
    perNight: 'per night',
    perRoom: 'per room',
    perPerson: 'per person',
    onRequest: 'On request',
    hotelsFrom: 'Hotels from',
    experiencesFrom: 'Experiences from',
    openTrip: 'Open trip',
    stops: 'Stops',
    notPriced: 'Not priced yet',
    tripsFrom: 'Trips from',
  },
};

export const agentCopy: Record<Locale, AgentCopy> = {
  en,
  de,
  it,
  pl,
};
