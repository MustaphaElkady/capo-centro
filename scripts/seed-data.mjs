/**
 * Single source of truth for the Supabase seed. `scripts/build-seed.mjs` turns it
 * into supabase/seed.sql and into the typed fallback used when Supabase env vars
 * are absent (local preview). Every *_i18n field carries en, it, ar, pl and de.
 */
import { L } from './t-l.mjs';

export const destinations = [
  {
    slug: 'marsa-alam',
    image: 'dest-marsa-alam',
    name: L('Marsa Alam', 'Marsa Alam', 'Marsa Alam', 'Marsa Alam'),
    description: L('A quiet stretch of the southern Red Sea where the reef starts at the shoreline. Fewer hotels than Hurghada, better coral, and the best chance in Egypt of swimming with a dugong.', 'Un tratto tranquillo del Mar Rosso meridionale dove la barriera inizia dalla riva. Meno hotel di Hurghada, coralli migliori e la migliore probabilità in Egitto di nuotare con un dugongo.', 'Spokojny odcinek południowego Morza Czerwonego, gdzie rafa zaczyna się przy brzegu. Mniej hoteli niż w Hurghadzie, lepsze koralowce i największa w Egipcie szansa na pływanie z diugoniem.', 'Ein ruhiger Abschnitt des südlichen Roten Meeres, wo das Riff direkt am Ufer beginnt. Weniger Hotels als in Hurghada, bessere Korallen und die beste Chance in Ägypten, mit einem Dugong zu schwimmen.'),
    highlights: L(['House reefs within swimming distance of the beach', 'Dolphin House and Sataya reef boat days', 'Sea turtles nesting at Ras Hankorab', 'Desert nights under the Wadi El Gemal sky'], ['Barriere coralline a pochi passi dalla spiaggia', 'Gite in barca a Dolphin House e Sataya', 'Tartarughe marine che nidificano a Ras Hankorab', 'Notti nel deserto sotto il cielo di Wadi El Gemal'], ['Rafy przy plaży w zasięgu pływania', 'Dni łodzią na Dolphin House i rafę Sataya', 'Żółwie morskie gniazdujące w Ras Hankorab', 'Noce na pustyni pod niebem Wadi El Gemal'], ['Hausriffe in Schwimmreichweite vom Strand', 'Bootstage am Dolphin House und Sataya-Riff', 'Meeresschildkröten, die in Ras Hankorab nisten', 'Wüstennächte unter dem Himmel des Wadi El Gemal']),
    quick_facts: L({ best_time: 'October to May', getting_there: 'Marsa Alam International Airport (RMF), 20–60 min by road', language: 'Arabic, English, Italian', currency: 'Egyptian pound (EGP)' }, { best_time: 'Da ottobre a maggio', getting_there: "Aeroporto di Marsa Alam (RMF), 20–60 min su strada", language: 'Arabo, inglese, italiano', currency: 'Sterlina egiziana (EGP)' }, { best_time: 'Od października do maja', getting_there: 'Lotnisko Marsa Alam (RMF), 20–60 min drogą', language: 'Arabski, angielski, włoski', currency: 'Funt egipski (EGP)' }, { best_time: 'Oktober bis Mai', getting_there: 'Flughafen Marsa Alam (RMF), 20–60 Min. mit dem Auto', language: 'Arabisch, Englisch, Italienisch', currency: 'Ägyptisches Pfund (EGP)' }),
  },
  {
    slug: 'hurghada',
    image: 'dest-hurghada',
    name: L('Hurghada', 'Hurghada', 'Hurghada', 'Hurghada'),
    description: L('Egypt’s dive capital: 60 km of coastline, 40 dive sites within an hour by boat, and a marina full of restaurants. Best for a first Red Sea trip or a diving week.', 'La capitale egiziana delle immersioni: 60 km di costa, 40 siti a un’ora di barca e un marina pieno di ristoranti. Ideale per il primo viaggio nel Mar Rosso o una settimana di diving.', 'Egipska stolica nurkowania: 60 km wybrzeża, 40 miejsc nurkowych w godzinę łodzią i marina pełna restauracji. Idealna na pierwszy wyjazd nad Morze Czerwone lub tydzień nurkowy.', 'Ägyptens Tauchhauptstadt: 60 km Küste, 40 Tauchplätze innerhalb einer Bootsstunde und eine Marina voller Restaurants. Ideal für die erste Rote-Meer-Reise oder eine Tauchwoche.'),
    highlights: L(['Giftun Islands and Orange Bay day boats', 'Wreck diving on the Thistlegorm', 'Kitesurfing at Mangroovy beach', 'Direct flights from most of Europe'], ['Gite alle isole Giftun e Orange Bay', 'Immersioni sul relitto Thistlegorm', 'Kitesurf a Mangroovy beach', 'Voli diretti dalla maggior parte d’Europa'], ['Wyspy Giftun i Orange Bay', 'Nurkowanie na wraku Thistlegorm', 'Kitesurfing na plaży Mangroovy', 'Bezpośrednie loty z większości Europy'], ['Tagesboote zu den Giftun-Inseln und Orange Bay', 'Wracktauchen an der Thistlegorm', 'Kitesurfen am Mangroovy Beach', 'Direktflüge aus weiten Teilen Europas']),
    quick_facts: L({ best_time: 'March to November', getting_there: 'Hurghada International Airport (HRG), 15 min to the marina', language: 'Arabic, English, German, Russian', currency: 'Egyptian pound (EGP)' }, { best_time: 'Da marzo a novembre', getting_there: 'Aeroporto di Hurghada (HRG), 15 min dal marina', language: 'Arabo, inglese, tedesco, russo', currency: 'Sterlina egiziana (EGP)' }, { best_time: 'Od marca do listopada', getting_there: 'Lotnisko Hurghada (HRG), 15 min do mariny', language: 'Arabski, angielski, niemiecki, rosyjski', currency: 'Funt egipski (EGP)' }, { best_time: 'März bis November', getting_there: 'Flughafen Hurghada (HRG), 15 Min. zur Marina', language: 'Arabisch, Englisch, Deutsch, Russisch', currency: 'Ägyptisches Pfund (EGP)' }),
  },
  {
    slug: 'luxor',
    image: 'dest-luxor',
    name: L('Luxor', 'Luxor', 'Luksor', 'Luxor'),
    description: L('The open-air museum on the Nile: Karnak, Luxor Temple, the Valley of the Kings and the tombs of the nobles, all within 40 minutes of each other.', 'Il museo a cielo aperto sul Nilo: Karnak, il Tempio di Luxor, la Valle dei Re e le tombe dei nobili, tutti entro 40 minuti.', 'Muzeum pod gołym niebem nad Nilem: Karnak, Świątynia Luksorska, Dolina Królów i grobowce możnych — wszystko w promieniu 40 minut.', 'Das Freilichtmuseum am Nil: Karnak, Luxor-Tempel, das Tal der Könige und die Gräber der Adligen — alles innerhalb von 40 Minuten.'),
    highlights: L(['Karnak’s hypostyle hall at opening time', 'Valley of the Kings with an Egyptologist', 'Sunset felucca on the Nile', 'Hot-air balloon flight over the west bank'], ['La sala ipostila di Karnak all’apertura', 'Valle dei Re con un egittologo', 'Felucca al tramonto sul Nilo', 'Volo in mongolfiera sulla riva ovest'], ['Hipostylowa sala Karnaku o otwarciu', 'Dolina Królów z egiptologiem', 'Felucca o zachodzie słońca na Nilu', 'Lot balonem nad zachodnim brzegiem'], ['Karnaks Hypostylenhalle zur Öffnung', 'Tal der Könige mit einem Ägyptologen', 'Felucca bei Sonnenuntergang auf dem Nil', 'Heißluftballonfahrt über dem Westufer']),
    quick_facts: L({ best_time: 'October to April', getting_there: 'Luxor International Airport (LXR), 15 min to the Corniche', language: 'Arabic, English, French', currency: 'Egyptian pound (EGP)' }, { best_time: 'Da ottobre ad aprile', getting_there: 'Aeroporto di Luxor (LXR), 15 min dalla Corniche', language: 'Arabo, inglese, francese', currency: 'Sterlina egiziana (EGP)' }, { best_time: 'Od października do kwietnia', getting_there: 'Lotnisko Luksor (LXR), 15 min do Corniche', language: 'Arabski, angielski, francuski', currency: 'Funt egipski (EGP)' }, { best_time: 'Oktober bis April', getting_there: 'Flughafen Luxor (LXR), 15 Min. zur Corniche', language: 'Arabisch, Englisch, Französisch', currency: 'Ägyptisches Pfund (EGP)' }),
  },
];

export const vehicles = [
  {
    slug: 'private-car',
    image: 'vehicle-car',
    max_passengers: 3,
    price: 45,
    airports: ['hurghada', 'marsa-alam', 'luxor'],
    name: L('Private Car', 'Auto privata', 'Samochód prywatny', 'Privatwagen'),
    description: L('A comfortable air-conditioned sedan for one to three passengers, with luggage space and a driver who meets you inside arrivals.', 'Una berlina confortevole con aria condizionata per uno a tre passeggeri, spazio bagagli e autista all’uscita degli arrivi.', 'Komfortowa, klimatyzowana limuzyna dla 1–3 pasażerów, z miejscem na bagaż i kierowcą czekającym w hali przylotów.', 'Eine komfortable, klimatisierte Limousine für ein bis drei Personen, mit Gepäckraum und einem Fahrer, der dich in der Ankunftshalle abholt.'),
  },
  {
    slug: 'minivan',
    image: 'vehicle-van',
    max_passengers: 6,
    price: 65,
    airports: ['hurghada', 'marsa-alam', 'luxor'],
    name: L('Minivan', 'Minivan', 'Minivan', 'Minivan'),
    description: L('A spacious van for families and small groups up to six, with extra luggage room and Wi-Fi on request.', 'Un van spazioso per famiglie e piccoli gruppi fino a sei persone, con spazio extra per i bagagli e Wi-Fi su richiesta.', 'Przestronny van dla rodzin i małych grup do sześciu osób, z dodatkowym miejscem na bagaż i Wi-Fi na życzenie.', 'Ein geräumiger Van für Familien und Kleingruppen bis sechs Personen, mit extra Gepäckraum und WLAN auf Wunsch.'),
  },
  {
    slug: 'minibus',
    image: 'vehicle-bus',
    max_passengers: 14,
    price: 120,
    airports: ['hurghada', 'marsa-alam', 'luxor'],
    name: L('Minibus', 'Minibus', 'Minibus', 'Kleinbus'),
    description: L('A 14-seat minibus for tour parties, dive groups and big families, with a trailer for dive bags.', 'Un minibus da 14 posti per gruppi, subacquei e famiglie numerose, con rimorchio per le sacche da sub.', '14-osobowy minibus dla grup, nurków i dużych rodzin, z przyczepką na torby nurkowe.', 'Ein Kleinbus mit 14 Sitzen für Reisegruppen, Tauchgruppen und große Familien, mit Anhänger für Tauchtaschen.'),
  },
];
