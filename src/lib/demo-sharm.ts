import type { Destination, Trip } from '@/lib/types';

/**
 * Sample product for Sharm El-Sheikh.
 *
 * The owner asked for Sharm in the planner but the catalogue has nothing there
 * yet. These three trips exist so the demo can show the stop end to end. They are
 * sample data, not inventory: every row carries `is_sample`, the trip page says so
 * in a banner and hides the booking form, and nothing here is written to Supabase.
 * Delete this module (and its two merge points in data.ts) when real Sharm
 * product arrives.
 */

const sampleNote = 'Sample itinerary for the demo';

export const demoSharmDestination: Destination = {
  id: 'demo-sharm-destination',
  slug: 'sharm-el-sheikh',
  name_i18n: {
    en: 'Sharm El-Sheikh',
    de: 'Sharm El-Sheikh',
    it: 'Sharm El-Sheikh',
    pl: 'Szarm el-Szejk',
  },
  description_i18n: {
    en: `${sampleNote}. Sinai diving and desert, from the reef at Ras Mohammed to the canyons behind Dahab.`,
    de: `${sampleNote}. Tauchen und Wüste im Sinai, vom Riff am Ras Mohammed bis zu den Canyons hinter Dahab.`,
    it: `${sampleNote}. Immersioni e deserto nel Sinai, dalla barriera di Ras Mohammed ai canyon dietro Dahab.`,
    pl: `${sampleNote}. Nurkowanie i pustynia na Synaju, od rafy Ras Mohammed po kaniony za Dahab.`,
  },
  highlights_i18n: {
    en: ['Ras Mohammed reef', 'Tiran Strait', 'Coloured Canyon and Dahab'],
    de: ['Riff Ras Mohammed', 'Tiran-Straße', 'Coloured Canyon und Dahab'],
    it: ['Barriera di Ras Mohammed', 'Stretto di Tiran', 'Coloured Canyon e Dahab'],
    pl: ['Rafa Ras Mohammed', 'Cieśnina Tirańska', 'Coloured Canyon i Dahab'],
  },
  quick_facts_i18n: {
    en: { best_time: 'March to May, September to November', getting_there: 'Flights into Sharm El-Sheikh (SSH)', language: 'Arabic, English', currency: 'Egyptian pound (EGP)' },
    de: { best_time: 'März bis Mai, September bis November', getting_there: 'Flüge nach Sharm El-Sheikh (SSH)', language: 'Arabisch, Englisch', currency: 'Ägyptisches Pfund (EGP)' },
    it: { best_time: 'Da marzo a maggio, da settembre a novembre', getting_there: 'Voli per Sharm El-Sheikh (SSH)', language: 'Arabo, inglese', currency: 'Sterlina egiziana (EGP)' },
    pl: { best_time: 'Od marca do maja, od września do listopada', getting_there: 'Loty do Szarm el-Szejk (SSH)', language: 'Arabski, angielski', currency: 'Funt egipski (EGP)' },
  },
  image_url: '/photos/trips/beach-umbrellas-06.webp',
  image_alt_i18n: null,
  created_at: '2026-12-28T00:00:00.000Z',
};

const shared = {
  destination_id: demoSharmDestination.id,
  is_bestseller: false,
  is_sample: true,
  currency: 'EUR',
  guide_name: null,
  guide_photo_url: null,
  guide_video_url: null,
  guide_languages: null,
  guide_note: null,
  meeting_point_name: null,
  meeting_point_photo_url: null,
  meeting_map_url: null,
  meeting_point_note: null,
  late_arrival_note: null,
  guarantee_text: null,
  created_at: '2026-12-28T00:00:00.000Z',
} as const;

export const demoSharmTrips: Trip[] = [
  {
    ...shared,
    id: 'demo-sharm-ras-mohammed',
    slug: 'sharm-ras-mohammed-sample',
    category: 'water-sports',
    price: 189,
    duration_days: 2,
    title_i18n: {
      en: 'Ras Mohammed by boat (sample)',
      de: 'Ras Mohammed per Boot (Beispiel)',
      it: 'Ras Mohammed in barca (esempio)',
      pl: 'Ras Mohammed łodzią (przykład)',
    },
    overview_i18n: {
      en: `${sampleNote}. Two snorkel stops inside the Ras Mohammed marine park, lunch on board, back in Sharm by late afternoon.`,
      de: `${sampleNote}. Zwei Schnorchelstopps im Meerespark Ras Mohammed, Mittagessen an Bord, am späten Nachmittag zurück in Sharm.`,
      it: `${sampleNote}. Due soste snorkeling nel parco marino di Ras Mohammed, pranzo a bordo, rientro a Sharm nel tardo pomeriggio.`,
      pl: `${sampleNote}. Dwa przystanki snorkelingowe w parku morskim Ras Mohammed, obiad na pokładzie, powrót do Szarm późnym popołudniem.`,
    },
    included_i18n: {
      en: ['Boat and crew', 'Snorkelling gear', 'Lunch on board', 'Park fees'],
      de: ['Boot und Crew', 'Schnorchelausrüstung', 'Mittagessen an Bord', 'Parkgebühren'],
      it: ['Barca ed equipaggio', 'Attrezzatura da snorkeling', 'Pranzo a bordo', 'Ingressi al parco'],
      pl: ['Łódź i załoga', 'Sprzęt do snorkelingu', 'Obiad na pokładzie', 'Opłaty parkowe'],
    },
    excluded_i18n: {
      en: ['Transfers from your hotel', 'Drinks'],
      de: ['Transfers vom Hotel', 'Getränke'],
      it: ['Transfer dall’hotel', 'Bevande'],
      pl: ['Transfer z hotelu', 'Napoje'],
    },
    itinerary_i18n: {
      en: [
        { day: 1, title: 'Yolanda reef and Shark reef', description: 'Two snorkel stops in the marine park, lunch on board.' },
        { day: 2, title: 'Ras Mohammed beach and departure', description: 'Morning on the beach, back in Sharm after lunch.' },
      ],
      de: [
        { day: 1, title: 'Yolanda-Riff und Shark-Riff', description: 'Zwei Schnorchelstopps im Meerespark, Mittagessen an Bord.' },
        { day: 2, title: 'Strand Ras Mohammed und Abreise', description: 'Vormittag am Strand, nach dem Mittagessen zurück in Sharm.' },
      ],
      it: [
        { day: 1, title: 'Yolanda Reef e Shark Reef', description: 'Due soste snorkeling nel parco marino, pranzo a bordo.' },
        { day: 2, title: 'Spiaggia di Ras Mohammed e partenza', description: 'Mattina in spiaggia, rientro a Sharm dopo pranzo.' },
      ],
      pl: [
        { day: 1, title: 'Rafa Yolanda i Shark Reef', description: 'Dwa przystanki snorkelingowe w parku morskim, obiad na pokładzie.' },
        { day: 2, title: 'Plaża Ras Mohammed i wyjazd', description: 'Przedpołudnie na plaży, powrót do Szarm po obiedzie.' },
      ],
    },
    departure_info_i18n: {
      en: 'Pickup from Sharm hotels around 08:00.',
      de: 'Abholung von den Hotels in Sharm gegen 08:00.',
      it: 'Partenza dagli hotel di Sharm verso le 08:00.',
      pl: 'Odbiór z hoteli w Szarm około 08:00.',
    },
    images: ['/photos/trips/beach-umbrellas-06.webp', '/photos/trips/cove-lagoon-04.webp'],
    images_alt: null,
    images_alt_i18n: null,
  },
  {
    ...shared,
    id: 'demo-sharm-tiran',
    slug: 'sharm-tiran-straits-sample',
    category: 'adventure',
    price: 249,
    duration_days: 3,
    title_i18n: {
      en: 'Tiran Strait and Naama Bay (sample)',
      de: 'Tiran-Straße und Naama Bay (Beispiel)',
      it: 'Stretto di Tiran e Naama Bay (esempio)',
      pl: 'Cieśnina Tirańska i Naama Bay (przykład)',
    },
    overview_i18n: {
      en: `${sampleNote}. Three days of reef and town: the Tiran Strait by boat, an afternoon in Naama Bay, and a free morning on the beach.`,
      de: `${sampleNote}. Drei Tage Riff und Stadt: die Tiran-Straße per Boot, ein Nachmittag in der Naama Bay und ein freier Vormittag am Strand.`,
      it: `${sampleNote}. Tre giorni tra barriera e città: lo Stretto di Tiran in barca, un pomeriggio a Naama Bay e una mattina libera in spiaggia.`,
      pl: `${sampleNote}. Trzy dni rafy i miasta: Cieśnina Tirańska łodzią, popołudnie w Naama Bay i wolny poranek na plaży.`,
    },
    included_i18n: {
      en: ['Two boat days', 'Snorkelling gear', 'Lunch on the boat', 'Airport-style hotel pickup'],
      de: ['Zwei Bootstage', 'Schnorchelausrüstung', 'Mittagessen auf dem Boot', 'Hotelabholung'],
      it: ['Due giornate in barca', 'Attrezzatura da snorkeling', 'Pranzo in barca', 'Prelievo in hotel'],
      pl: ['Dwa dni na łodzi', 'Sprzęt do snorkelingu', 'Obiad na łodzi', 'Odbiór z hotelu'],
    },
    excluded_i18n: {
      en: ['Dinner', 'Diving courses'],
      de: ['Abendessen', 'Tauchkurse'],
      it: ['Cena', 'Corsi sub'],
      pl: ['Kolacja', 'Kursy nurkowe'],
    },
    itinerary_i18n: {
      en: [
        { day: 1, title: 'Tiran Strait by boat', description: 'Four reefs, two snorkel stops, lunch on board.' },
        { day: 2, title: 'Naama Bay afternoon', description: 'Free morning, then the bay in the afternoon.' },
        { day: 3, title: 'Beach and departure', description: 'Morning swim, transfer after breakfast.' },
      ],
      de: [
        { day: 1, title: 'Tiran-Straße per Boot', description: 'Vier Riffe, zwei Schnorchelstopps, Mittagessen an Bord.' },
        { day: 2, title: 'Nachmittag in der Naama Bay', description: 'Freier Vormittag, nachmittags in der Bucht.' },
        { day: 3, title: 'Strand und Abreise', description: 'Morgens schwimmen, Transfer nach dem Frühstück.' },
      ],
      it: [
        { day: 1, title: 'Stretto di Tiran in barca', description: 'Quattro barriere, due soste snorkeling, pranzo a bordo.' },
        { day: 2, title: 'Pomeriggio a Naama Bay', description: 'Mattina libera, pomeriggio nella baia.' },
        { day: 3, title: 'Spiaggia e partenza', description: 'Bagno al mattino, transfer dopo colazione.' },
      ],
      pl: [
        { day: 1, title: 'Cieśnina Tirańska łodzią', description: 'Cztery rafy, dwa przystanki snorkelingowe, obiad na pokładzie.' },
        { day: 2, title: 'Popołudnie w Naama Bay', description: 'Wolny poranek, po południu w zatoce.' },
        { day: 3, title: 'Plaża i wyjazd', description: 'Poranne pływanie, transfer po śniadaniu.' },
      ],
    },
    departure_info_i18n: {
      en: 'Pickup from Sharm hotels around 08:00 on boat days.',
      de: 'Abholung von den Hotels in Sharm an Bootstagen gegen 08:00.',
      it: 'Prelievo dagli hotel di Sharm verso le 08:00 nei giorni in barca.',
      pl: 'Odbiór z hoteli w Szarm około 08:00 w dni na łodzi.',
    },
    images: ['/photos/trips/snorkeler-surface-02.webp', '/photos/trips/beach-loungers-08.webp'],
    images_alt: null,
    images_alt_i18n: null,
  },
  {
    ...shared,
    id: 'demo-sharm-sinai',
    slug: 'sharm-sinai-dahab-sample',
    category: 'adventure',
    price: 399,
    duration_days: 4,
    title_i18n: {
      en: 'Sinai desert and Dahab (sample)',
      de: 'Sinai-Wüste und Dahab (Beispiel)',
      it: 'Deserto del Sinai e Dahab (esempio)',
      pl: 'Pustynia Synaj i Dahab (przykład)',
    },
    overview_i18n: {
      en: `${sampleNote}. Four days inland: the Coloured Canyon, a night in the desert, Saint Catherine at sunrise, and the afternoon in Dahab.`,
      de: `${sampleNote}. Vier Tage im Landesinneren: der Coloured Canyon, eine Nacht in der Wüste, Sankt Katharina bei Sonnenaufgang und der Nachmittag in Dahab.`,
      it: `${sampleNote}. Quattro giorni nell’entroterra: il Coloured Canyon, una notte nel deserto, Santa Caterina all’alba e il pomeriggio a Dahab.`,
      pl: `${sampleNote}. Cztery dni w głębi lądu: Coloured Canyon, noc na pustyni, święta Katarzyna o wschodzie słońca i popołudnie w Dahab.`,
    },
    included_i18n: {
      en: ['4x4 and driver', 'Desert camp night', 'Guide', 'Breakfast and dinner'],
      de: ['4x4 und Fahrer', 'Nacht im Wüstencamp', 'Reiseleitung', 'Frühstück und Abendessen'],
      it: ['4x4 e autista', 'Notte nel campo nel deserto', 'Guida', 'Colazione e cena'],
      pl: ['4x4 i kierowca', 'Noc w obozie na pustyni', 'Przewodnik', 'Śniadanie i kolacja'],
    },
    excluded_i18n: {
      en: ['Lunch', 'Entrance fees at Saint Catherine'],
      de: ['Mittagessen', 'Eintritt Sankt Katharina'],
      it: ['Pranzo', 'Ingresso a Santa Caterina'],
      pl: ['Obiad', 'Wstęp do świętej Katarzyny'],
    },
    itinerary_i18n: {
      en: [
        { day: 1, title: 'Coloured Canyon', description: 'Inland by 4x4, walk through the canyon in the afternoon.' },
        { day: 2, title: 'Desert camp', description: 'Dunes and rock formations, dinner and a night under the stars.' },
        { day: 3, title: 'Saint Catherine at sunrise', description: 'Early start for the monastery and the mountain path.' },
        { day: 4, title: 'Dahab and back to Sharm', description: 'Afternoon on the bay, then the road back.' },
      ],
      de: [
        { day: 1, title: 'Coloured Canyon', description: 'Mit dem 4x4 ins Landesinnere, nachmittags durch den Canyon.' },
        { day: 2, title: 'Wüstencamp', description: 'Dünen und Felsformationen, Abendessen und eine Nacht unter Sternen.' },
        { day: 3, title: 'Sankt Katharina bei Sonnenaufgang', description: 'Früher Start zum Kloster und zum Bergpfad.' },
        { day: 4, title: 'Dahab und zurück nach Sharm', description: 'Nachmittag an der Bucht, dann die Straße zurück.' },
      ],
      it: [
        { day: 1, title: 'Coloured Canyon', description: 'Nell’entroterra in 4x4, nel pomeriggio a piedi nel canyon.' },
        { day: 2, title: 'Campo nel deserto', description: 'Dune e rocce, cena e una notte sotto le stelle.' },
        { day: 3, title: 'Santa Caterina all’alba', description: 'Partenza presto per il monastero e il sentiero del monte.' },
        { day: 4, title: 'Dahab e ritorno a Sharm', description: 'Pomeriggio in baia, poi la strada del ritorno.' },
      ],
      pl: [
        { day: 1, title: 'Coloured Canyon', description: 'W głąb lądu 4x4, po południu spacer w kanionie.' },
        { day: 2, title: 'Obóz na pustyni', description: 'Wydmy i skały, kolacja i noc pod gwiazdami.' },
        { day: 3, title: 'Święta Katarzyna o wschodzie', description: 'Wczesny wyjazd do klasztoru i na szlak górski.' },
        { day: 4, title: 'Dahab i powrót do Szarm', description: 'Popołudnie w zatoce, potem droga powrotna.' },
      ],
    },
    departure_info_i18n: {
      en: 'Pickup from Sharm hotels at 07:30 on day one.',
      de: 'Abholung von den Hotels in Sharm am ersten Tag um 07:30.',
      it: 'Prelievo dagli hotel di Sharm alle 07:30 il primo giorno.',
      pl: 'Odbiór z hoteli w Szarm o 07:30 pierwszego dnia.',
    },
    images: ['/photos/trips/desert-plain-13.webp', '/photos/trips/camel-sunset-12.webp'],
    images_alt: null,
    images_alt_i18n: null,
  },
];
