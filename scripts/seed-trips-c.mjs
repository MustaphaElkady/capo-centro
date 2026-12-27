import { L } from './t-l.mjs';

export const tripsC = [
  {
    slug: 'hurghada-island-1', destination: 'hurghada', category: 'water-sports', price: 199, duration_days: 2, is_bestseller: false,
    images: ['trip-photo-beach-1', 'trip-photo-beach-2', 'trip-photo-loungers', 'trip-photo-shade', 'trip-photo-sandbar'],
    title: L('Hurghada Island Hopping', 'Island hopping a Hurghada', 'Wyspy Hurghady', 'Inselhopping in Hurghada'),
    overview: L('Two days on the Giftun islands: white sand, shallow snorkel bays and a seafood lunch on the boat. The easiest Red Sea trip for families.', 'Due giorni alle isole Giftun: sabbia bianca, baie basse per lo snorkeling e pranzo di pesce in barca. Il viaggio più facile per famiglie.', 'Dwa dni na wyspach Giftun: biały piasek, płytkie zatoki do snorkelingu i rybny lunch na łodzi. Najłatwiejsza wycieczka dla rodzin.', 'Zwei Tage auf den Giftun-Inseln: weißer Sand, flache Schnorchelbuchten und ein Fischmittagessen auf dem Boot. Die einfachste Reise für Familien.'),
    included: L(['2 boat days with snorkel stops', 'Seafood lunch and soft drinks on board', 'Hotel pick-up in Hurghada', 'Life jackets for children and adults'], ['2 giorni in barca con soste snorkeling', 'Pranzo di pesce e bibite a bordo', 'Pick-up in hotel a Hurghada', 'Giubbotti salvagente per adulti e bambini'], ['2 dni łodzią z przystankami snorkelowymi', 'Rybny lunch i napoje na pokładzie', 'Odbiór z hotelu w Hurghadzie', 'Kamizelki dla dzieci i dorosłych'], ['2 Bootstage mit Schnorchelstopps', 'Fischmittagessen und Getränke an Bord', 'Hotelabholung in Hurghada', 'Schwimmwesten für Kinder und Erwachsene']),
    excluded: L(['Marine park entrance (USD 5)', 'Underwater camera rental', 'Tips'], ['Ingresso parco marino (5 USD)', 'Noleggio fotocamera subacquea', 'Mance'], ['Wstęp do parku morskiego (5 USD)', 'Wynajem aparatu podwodnego', 'Napiwki'], ['Eintritt Marinepark (5 USD)', 'Unterwasserkamera-Verleih', 'Trinkgeld']),
    itinerary: L([{ day: 1, title: 'Giftun Kebir', description: 'Boat to Giftun Kebir, two snorkel stops and four hours on the beach.' },
       { day: 2, title: 'Orange Bay', description: 'Early boat to Orange Bay before the crowds, snorkel the reef, back by 4 pm.' }], [{ day: 1, title: 'Giftun Kebir', description: 'Barca per Giftun Kebir, due soste snorkeling e quattro ore in spiaggia.' },
       { day: 2, title: 'Orange Bay', description: 'Barca presto per Orange Bay prima della folla, snorkeling sulla barriera, rientro alle 16.' }], [{ day: 1, title: 'Giftun Kebir', description: 'Łódź na Giftun Kebir, dwa przystanki snorkelowe i cztery godziny na plaży.' },
       { day: 2, title: 'Orange Bay', description: 'Wczesna łódź na Orange Bay przed tłumem, snorkeling na rafie, powrót na 16:00.' }], [{ day: 1, title: 'Giftun Kebir', description: 'Boot nach Giftun Kebir, zwei Schnorchelstopps und vier Stunden Strand.' },
       { day: 2, title: 'Orange Bay', description: 'Frühes Boot nach Orange Bay vor den Menschenmengen, Schnorcheln am Riff, zurück um 16 Uhr.' }]),
    departure: L('Daily from Hurghada marina, 8:30 departure. Children under 6 travel free.', 'Ogni giorno dal marina di Hurghada, partenza alle 8:30. Bambini sotto i 6 anni gratis.', 'Codziennie z mariny w Hurghadzie, wyjazd 8:30. Dzieci do 6 lat bezpłatnie.', 'Täglich ab Hurghada Marina, Abfahrt 8:30. Kinder unter 6 Jahren frei.'),
  },
  {
    slug: 'luxor-valley-1', destination: 'luxor', category: 'history', price: 249, duration_days: 2, is_bestseller: false,
    images: ['trip-photo-corridor', 'trip-photo-corridor-empty', 'trip-photo-colonnade'],
    title: L('Valley of the Kings Exploration', 'Esplorazione della Valle dei Re', 'Wyprawa do Doliny Królów', 'Expedition ins Tal der Könige'),
    overview: L('Two days on the west bank with an Egyptologist: three royal tombs of your choice, Deir el-Medina and the workers’ village, plus the Valley at first light.', 'Due giorni sulla riva ovest con un egittologo: tre tombe reali a scelta, Deir el-Medina e il villaggio degli operai, più la Valle all’alba.', 'Dwa dni na zachodnim brzegu z egiptologiem: trzy grobowce królewskie do wyboru, Deir el-Medina i wioska rzemieślników, plus Dolina o świcie.', 'Zwei Tage am Westufer mit einem Ägyptologen: drei Königgräber deiner Wahl, Deir el-Medina und das Arbeiterviertel sowie das Tal im ersten Licht.'),
    included: L(['1 night in a west-bank boutique hotel', 'Egyptologist guide for two days', 'Valley of the Kings ticket (3 tombs)', 'Private transport and airport transfers'], ['1 notte in un boutique hotel sulla riva ovest', 'Guida egittologa per due giorni', 'Biglietto Valle dei Re (3 tombe)', 'Trasporto privato e transfer aeroportuali'], ['1 noc w butikowym hotelu na zachodnim brzegu', 'Przewodnik egiptolog na dwa dni', 'Bilet do Doliny Królów (3 grobowce)', 'Prywatny transport i transfery lotniskowe'], ['1 Nacht in einem Boutique-Hotel am Westufer', 'Ägyptologe als Guide für zwei Tage', 'Ticket für das Tal der Könige (3 Gräber)', 'Privater Transport und Flughafentransfers']),
    excluded: L(['Tomb of Tutankhamun supplement (USD 25)', 'Meals', 'Balloon flight'], ['Supplemento tomba di Tutankhamon (25 USD)', 'Pasti', 'Volo in mongolfiera'], ['Dopłata za grób Tutanchamona (25 USD)', 'Posiłki', 'Lot balonem'], ['Zuschlag Grab des Tutanchamun (25 USD)', 'Mahlzeiten', 'Ballonfahrt']),
    itinerary: L([{ day: 1, title: 'West bank at dawn', description: 'Valley of the Kings at 7 am, Hatshepsut’s temple, and the Colossi of Memnon at sunset.' },
       { day: 2, title: 'Workers’ village and departure', description: 'Deir el-Medina and the tombs of the artisans, then transfer to the airport.' }], [{ day: 1, title: 'Riva ovest all’alba', description: 'Valle dei Re alle 7, tempio di Hatshepsut e Colossi di Memnone al tramonto.' },
       { day: 2, title: 'Villaggio degli operai e partenza', description: 'Deir el-Medina e le tombe degli artigiani, poi transfer in aeroporto.' }], [{ day: 1, title: 'Zachodni brzeg o świcie', description: 'Dolina Królów o 7:00, świątynia Hatszepsut i Kolosy Memnona o zachodzie słońca.' },
       { day: 2, title: 'Wioska rzemieślników i wyjazd', description: 'Deir el-Medina i grobowce artystów, potem transfer na lotnisko.' }], [{ day: 1, title: 'Westufer im Morgengrauen', description: 'Tal der Könige um 7 Uhr, Hatschepsut-Tempel und Memnonkolosse bei Sonnenuntergang.' },
       { day: 2, title: 'Arbeiterviertel und Abreise', description: 'Deir el-Medina und die Gräber der Handwerker, dann Transfer zum Flughafen.' }]),
    departure: L('Daily departures, maximum 8 guests. Starts at 6:30 to reach the Valley before the heat.', 'Partenze giornaliere, massimo 8 ospiti. Si parte alle 6:30 per arrivare nella Valle prima del caldo.', 'Codzienne wyjazdy, maksymalnie 8 osób. Start 6:30, by dotrzeć do Doliny przed upałem.', 'Täglich, maximal 8 Gäste. Start um 6:30, um vor der Hitze im Tal zu sein.'),
  },
];

export const reviews = [
  { trip: 'marsa-snorkel-1', author: 'Maria Rossi', rating: 5, locale: 'it', comment: 'Un’esperienza indimenticabile. La guida conosceva ogni angolo della barriera e i nostri bambini si sono sentiti al sicuro tutto il tempo.' },
  { trip: 'marsa-snorkel-1', author: 'Daniel Weber', rating: 5, locale: 'de', comment: 'Drei perfekt organisierte Tage. Abholung pünktlich, Boot sauber, und wir haben tatsächlich Delfine gesehen.' },
  { trip: 'luxor-cultural-1', author: 'Anna Kowalska', rating: 5, locale: 'pl', comment: 'Przewodnik egiptolog opowiadał tak, że dzieci słuchały z otwartymi ustami. Program idealnie dopasowany.' },
  { trip: 'luxor-cultural-1', author: 'James Carter', rating: 4, locale: 'en', comment: 'Excellent guide and a sensible pace. Only note: the felucca was shorter than we expected, but the sunset made up for it.' },
];
