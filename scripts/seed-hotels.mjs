import { L } from './t-l.mjs';

export const hotels = [
  {
    slug: 'marsa-resort-1', destination: 'marsa-alam', stars: 5, price_per_night: 189, room_types: ['double', 'suite'], image: 'hotel-resort',
    images: ['hotel-resort', 'dest-marsa-alam', 'hotel-dive'],
    name: L('Marsa Alam Beach Resort', 'Marsa Alam Beach Resort', 'Marsa Alam Beach Resort', 'Marsa Alam Beach Resort'),
    description: L('A low-rise beachfront resort with a house reef 40 metres from the sunbeds, three restaurants and a dive centre on site.', 'Un resort basso sul mare con barriera domestica a 40 metri dagli ombrelloni, tre ristoranti e centro immersioni interno.', 'Niski resort przy plaży z rafą 40 metrów od leżaków, trzema restauracjami i centrum nurkowym na miejscu.', 'Ein flaches Strandresort mit Hausriff 40 Meter von den Liegen, drei Restaurants und einem Tauchzentrum im Haus.'),
    amenities: L(['beachfront', 'pool', 'spa', 'diving', 'restaurant', 'breakfast'], ['beachfront', 'pool', 'spa', 'diving', 'restaurant', 'breakfast'], ['beachfront', 'pool', 'spa', 'diving', 'restaurant', 'breakfast'], ['beachfront', 'pool', 'spa', 'diving', 'restaurant', 'breakfast']),
  },
  {
    slug: 'marsa-diving-hotel', destination: 'marsa-alam', stars: 4, price_per_night: 129, room_types: ['single', 'double'], image: 'hotel-dive',
    images: ['hotel-dive', 'blog-redsea', 'hotel-resort'],
    name: L('Marsa Diving Centre Hotel', 'Marsa Diving Centre Hotel', 'Marsa Diving Centre Hotel', 'Marsa Diving Centre Hotel'),
    description: L('Built around a dive centre: rinse tanks, gear storage and a 7 am breakfast before the boats leave. Simple rooms, serious diving.', 'Costruito attorno a un centro immersioni: vasche di risciacquo, deposito attrezzatura e colazione alle 7 prima delle barche.', 'Zbudowany wokół centrum nurkowego: baseny do płukania sprzętu, przechowalnia i śniadanie o 7:00 przed wyjściem łodzi.', 'Rund um ein Tauchzentrum gebaut: Spülbecken, Ausrüstungslager und Frühstück um 7 Uhr, bevor die Boote fahren.'),
    amenities: L(['diving', 'pool', 'restaurant', 'wifi'], ['diving', 'pool', 'restaurant', 'wifi'], ['diving', 'pool', 'restaurant', 'wifi'], ['diving', 'pool', 'restaurant', 'wifi']),
  },
  {
    slug: 'hurghada-grand-palace', destination: 'hurghada', stars: 5, price_per_night: 249, room_types: ['double', 'suite'], image: 'hotel-grand',
    images: ['hotel-grand', 'hero-hurghada', 'hotel-resort'],
    name: L('Hurghada Grand Palace', 'Hurghada Grand Palace', 'Hurghada Grand Palace', 'Hurghada Grand Palace'),
    description: L('The big all-inclusive on the north coast: four pools, a private beach and a kids club that actually keeps children busy.', 'Il grande all-inclusive della costa nord: quattro piscine, spiaggia privata e un mini club che intrattiene davvero i bambini.', 'Duży all-inclusive na północnym wybrzeżu: cztery baseny, prywatna plaża i klub dzieci, który naprawdę zajmuje maluchy.', 'Das große All-inclusive an der Nordküste: vier Pools, Privatstrand und ein Kids Club, der Kinder wirklich beschäftigt.'),
    amenities: L(['beachfront', 'pool', 'spa', 'kids', 'restaurant', 'gym', 'airport'], ['beachfront', 'pool', 'spa', 'kids', 'restaurant', 'gym', 'airport'], ['beachfront', 'pool', 'spa', 'kids', 'restaurant', 'gym', 'airport'], ['beachfront', 'pool', 'spa', 'kids', 'restaurant', 'gym', 'airport']),
  },
  {
    slug: 'hurghada-city-center', destination: 'hurghada', stars: 4, price_per_night: 99, room_types: ['single', 'double'], image: 'hotel-city',
    images: ['hotel-city', 'blog-hurghada', 'hotel-grand'],
    name: L('Hurghada City Center Hotel', 'Hurghada City Center Hotel', 'Hurghada City Center Hotel', 'Hurghada City Center Hotel'),
    description: L('A practical city hotel five minutes from the marina and the fish market, with a rooftop pool and fast Wi-Fi.', 'Un hotel pratico in città, a cinque minuti dal marina e dal mercato del pesce, con piscina sul tetto e Wi-Fi veloce.', 'Praktyczny hotel miejski pięć minut od mariny i targu rybnego, z basenem na dachu i szybkim Wi-Fi.', 'Ein praktisches Stadthotel fünf Minuten von der Marina und dem Fischmarkt, mit Dachpool und schnellem WLAN.'),
    amenities: L(['wifi', 'pool', 'restaurant', 'gym'], ['wifi', 'pool', 'restaurant', 'gym'], ['wifi', 'pool', 'restaurant', 'gym'], ['wifi', 'pool', 'restaurant', 'gym']),
  },
  {
    slug: 'luxor-temple-view', destination: 'luxor', stars: 5, price_per_night: 159, room_types: ['double', 'suite'], image: 'hotel-nile',
    images: ['hotel-nile', 'dest-luxor', 'blog-nile'],
    name: L('Luxor Temple View Hotel', 'Luxor Temple View Hotel', 'Luxor Temple View Hotel', 'Luxor Temple View Hotel'),
    description: L('Rooms that look straight at Luxor Temple and the Nile, a garden breakfast and the ferry to the west bank two minutes away.', 'Camere che guardano il Tempio di Luxor e il Nilo, colazione in giardino e ferry per la riva ovest a due minuti.', 'Pokoje z widokiem wprost na Świątynię Luksorską i Nil, śniadanie w ogrodzie i prom na zachodni brzeg dwie minuty dalej.', 'Zimmer mit direktem Blick auf den Luxor-Tempel und den Nil, Frühstück im Garten und die Fähre zum Westufer zwei Minuten entfernt.'),
    amenities: L(['pool', 'restaurant', 'wifi', 'breakfast', 'airport'], ['pool', 'restaurant', 'wifi', 'breakfast', 'airport'], ['pool', 'restaurant', 'wifi', 'breakfast', 'airport'], ['pool', 'restaurant', 'wifi', 'breakfast', 'airport']),
  },
  {
    slug: 'luxor-budget-inn', destination: 'luxor', stars: 3, price_per_night: 59, room_types: ['single', 'double'], image: 'hotel-budget',
    images: ['hotel-budget', 'blog-luxor', 'hotel-city'],
    name: L('Luxor Budget Inn', 'Luxor Budget Inn', 'Luxor Budget Inn', 'Luxor Budget Inn'),
    description: L('Clean, quiet and cheap, ten minutes from the station. The owner will draw you a west-bank map over tea.', 'Pulito, tranquillo ed economico, a dieci minuti dalla stazione. Il proprietario ti disegna una mappa della riva ovest davanti a un tè.', 'Czysto, spokojnie i tanio, dziesięć minut od dworca. Właściciel narysuje Ci mapę zachodniego brzegu przy herbacie.', 'Sauber, ruhig und günstig, zehn Minuten vom Bahnhof. Der Besitzer zeichnet dir bei Tee eine Karte des Westufers.'),
    amenities: L(['wifi', 'breakfast'], ['wifi', 'breakfast'], ['wifi', 'breakfast'], ['wifi', 'breakfast']),
  },
];
