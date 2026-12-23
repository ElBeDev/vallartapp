// Versión en inglés de lib/enlaces.ts. `url` solo cuando la página en inglés no sale de quitar el
// idioma a la URL en español (Civitatis usa otros slugs en inglés; se sacaron del hreflang de cada
// página y del catálogo de /en/puerto-vallarta/ el 6 dic 2026). Si Civitatis no tiene la actividad en
// inglés, se manda a la categoría más cercana.

export type OutLinkEn = { label: string; note?: string; kicker?: string; cta?: string; url?: string };

const CIV = 'https://www.civitatis.com/en';

export const LINKS_EN: Record<string, OutLinkEn> = {
  // ── Transporte propio ──
  'vc-transporte': { label: 'Rides in Puerto Vallarta', note: 'Tell us where you’re going and when, and we’ll give you a price and availability in the chat.', cta: 'Message on Messenger' },
  'vc-regreso': { label: 'Your ride back', note: 'Message us before you head out and ask for the price and availability at your time.', cta: 'Message on Messenger' },
  // ── Civitatis ──
  'civ-pv': { url: `${CIV}/puerto-vallarta/`, label: 'All tours in Puerto Vallarta', note: 'More than 50 activities, easy to book.', cta: 'See tours on Civitatis' },
  'civ-riviera-nayarit': { url: `${CIV}/riviera-nayarit/`, label: 'Tours from the Riviera Nayarit', note: 'Departures from Nuevo Vallarta, Bucerías and Punta de Mita.', cta: 'See tours on Civitatis' },
  'civ-traslados': { url: `${CIV}/puerto-vallarta/transfers/`, label: 'Private airport transfer', note: 'From the airport straight to your hotel.', cta: 'Book a transfer' },
  'civ-marietas-catamaran': { url: `${CIV}/puerto-vallarta/marietas-catamaran-tour/`, label: 'Marieta Islands by catamaran', note: 'From Puerto Vallarta, with snorkeling.' },
  'civ-playa-amor': { url: `${CIV}/puerto-vallarta/love-beach-day-trip/`, label: 'Hidden Beach day trip', note: 'Marieta Islands with access to Playa del Amor.' },
  'civ-marietas-lancha': { url: `${CIV}/riviera-nayarit/marietas-islands-speedboat-tour/`, label: 'Marieta Islands by boat', note: 'From the Riviera Nayarit: the shortest crossing.' },
  'civ-yelapa-majahuitas': { url: `${CIV}/puerto-vallarta/yelapa-majahuitas-tour/`, label: 'Yelapa and Majahuitas', note: 'A day by boat along the south coast.' },
  'civ-ballenas': { url: `${CIV}/puerto-vallarta/whale-watching/`, label: 'Whale watching', note: 'Season runs from December to March.' },
  'civ-san-sebastian': { url: `${CIV}/riviera-nayarit/san-sebastian-del-oeste-tour/`, label: 'San Sebastián del Oeste day trip', note: 'A Pueblo Mágico in the mountains, from Nuevo Vallarta.' },
  'civ-sayulita': { url: `${CIV}/puerto-vallarta/sayulita-san-pancho-day-trip/`, label: 'Sayulita and San Pancho', note: 'A day trip up the Riviera Nayarit.' },
  'civ-canopy-veranos': { url: `${CIV}/puerto-vallarta/jungle-zipline-adventure/`, label: 'Jungle ziplines', note: 'Los Veranos Canopy, in the mountains south of town.' },
  'civ-canopy-river': { url: `${CIV}/puerto-vallarta/canopy-river-adventure-tour/`, label: 'Canopy River', note: 'Ziplines and adventure on the river.' },
  'civ-tacos': { url: `${CIV}/puerto-vallarta/taco-tour/`, label: 'Evening taco tour', note: 'Neighborhood taquerías with a local guide.' },
  'civ-gastronomico': { url: `${CIV}/puerto-vallarta/food-tour/`, label: 'Food tour', note: 'Puerto Vallarta’s cooking, on foot.' },
  'civ-visita-guiada': { url: `${CIV}/puerto-vallarta/guided-walking-tour/`, label: 'Guided walking tour of downtown', note: 'The historic center and the Malecón with a guide.' },
  'civ-caletas': { url: `${CIV}/puerto-vallarta/caletas-trip/`, label: 'Las Caletas day trip', note: 'A private beach on the south coast, full day.' },
  'civ-snorkel-arcos': { url: "https://www.civitatis.com/en/puerto-vallarta/arcos-mismaloya-snorkeling-tour/", label: "Snorkeling at Los Arcos de Mismaloya", note: "Boat, gear and a guide in the marine park." },
  'civ-senderismo-colomitos': { url: "https://www.civitatis.com/en/puerto-vallarta/hideen-beaches-hiking-tour-snorkelling/", label: "Hike to Colomitos with snorkeling", note: "South-shore trail from Boca de Tomatlán with a guide." },
  'civ-paddle-arcos': { url: "https://www.civitatis.com/en/puerto-vallarta/arcos-mismaloya-paddle-board-snorkelling/", label: "Paddleboard and snorkel at Los Arcos", note: "Paddle out to the islets and swim with the fish." },
  'civ-buceo-caletas': { url: "https://www.civitatis.com/en/puerto-vallarta/caletas-scuba-diving-introduction/", label: "Intro scuba dive at Las Caletas", note: "Your first dive with an instructor, no certification needed." },
  'civ-jardin-botanico': { url: "https://www.civitatis.com/en/puerto-vallarta/botanical-garden-tour/", label: "Botanical Garden tour", note: "Hotel pickup and admission included." },
  'civ-degustacion-tequila': { url: "https://www.civitatis.com/en/puerto-vallarta/tequila-tasting/", label: "Tequila tasting", note: "Guided tasting of 4 tequilas downtown, 18+ only." },
  'civ-tour-tequila-mismaloya': { url: "https://www.civitatis.com/en/puerto-vallarta/guided-tour-puerto-vallarta/", label: "Puerto Vallarta & Mismaloya + tequila distillery", note: "Full-day tour with a distillery visit." },
  // Agregados el 23 dic 2026
  'civ-autobus': { url: `${CIV}/puerto-vallarta/hop-on-hop-off-bus/`, label: 'Hop-on hop-off bus', note: 'See the city at your own pace, with stops along the way.' },
  'civ-bicicleta': { url: `${CIV}/puerto-vallarta/bicycle-tour/`, label: 'Bike tour of the city', note: 'The best-known corners of town, on two wheels.' },
  'civ-bici-electrica': { url: `${CIV}/puerto-vallarta/sierra-madre-electric-bike-tour/`, label: 'E-bike tour of the city and the mountains', note: 'Puerto Vallarta and the Sierra Madre without the hard pedaling.' },
  'civ-palo-maria': { url: `${CIV}/puerto-vallarta/palo-maria-waterfall-hike/`, label: 'Palo María waterfall hike', note: 'Jungle, river and a natural pool at the end.' },
  'civ-aguas-termales': { url: `${CIV}/puerto-vallarta/nuevo-ixtlan-hot-springs-day-trip/`, label: 'Nuevo Ixtlán hot springs', note: 'Day trip with a massage and barbecue.' },
  'civ-jorullo': { url: `${CIV}/puerto-vallarta/jorullo-bridge-atv-tour-zip-line/`, label: 'Jorullo Bridge by ATV, plus ziplines', note: 'With a mule ride in the Sierra Madre.' },
  'civ-caballo-quimixto': { url: `${CIV}/puerto-vallarta/puerta-river-bank-horse-ride-kayaking/`, label: 'Horseback riding in Quimixto, plus kayaking', note: 'With a stop at the waterfall and snorkeling.' },
  'civ-surf-sayulita': { url: `${CIV}/puerto-vallarta/nayarit-sayulita-surf-trip/`, label: 'Surf class and Sayulita trip', note: 'A lesson on the Nayarit coast and time in town.' },
  'civ-ludo': { url: `${CIV}/riviera-nayarit/cirque-soleil-ludo-tickets/`, label: 'Cirque du Soleil LUDÕ', note: 'Tickets for the dinner show in the Riviera Nayarit.' },
  'civ-cerro-mono': { url: `${CIV}/riviera-nayarit/monkey-hill-hiking-trip/`, label: 'Monkey Hill hike', note: 'Banderas Bay seen from above.' },
  'civ-caballo-nayarit': { url: `${CIV}/riviera-nayarit/horseback-ride/`, label: 'Horseback ride in the Riviera Nayarit', note: 'A ride through the local countryside.' },
  'civ-quad-nayarit': { url: `${CIV}/riviera-nayarit/quad-tour/`, label: 'ATV tour of the Riviera Nayarit', note: 'Off-road adventure on back-country trails.' },
  'civ-panoramico': { url: `${CIV}/puerto-vallarta/culture-tour/`, label: 'Sightseeing tour of the city', note: 'Culture, local traditions and views of Puerto Vallarta.' },
  'civ-crucero-bahia': { url: `${CIV}/puerto-vallarta/snorkelling-cruise-beach-barbeque/`, label: 'Catamaran cruise on the bay', note: 'Sail Banderas Bay, with stops to snorkel.' },
  'civ-pitillal': { url: `${CIV}/puerto-vallarta/food-tour-pitillal-neighbourhood/`, label: 'El Pitillal food tour', note: 'Traditional cooking in a local neighborhood.' },
  'civ-bici-comida': { url: `${CIV}/puerto-vallarta/food-tour-bicycle/`, label: 'Food tour by bike', note: 'Local flavors, one stop at a time.' },
  'civ-mascota-talpa': { url: `${CIV}/puerto-vallarta/mascota-talpa-allende-excursion/`, label: 'Mascota and Talpa de Allende day trip', note: 'Two mountain towns in one day.' },
  'civ-cata-vinos': { url: `${CIV}/puerto-vallarta/wine-tasting/`, label: 'Mexican wine tasting', note: 'Five wines with an expert winemaker.' },
  'civ-bioluminiscencia': { url: `${CIV}/puerto-vallarta/arcos-mismaloya-sunset-boat-ride-bioluminescence/`, label: 'Bioluminescence at Los Arcos', note: 'A boat ride at sunset and after dark.' },
  // ── GetYourGuide ──
  'gyg-pv': { label: 'Tours in Puerto Vallarta', note: 'Full catalog with free cancellation on most tours.', cta: 'See on GetYourGuide' },
  'gyg-marietas': { label: 'Snorkeling at the Marieta Islands', note: 'From Puerto Vallarta.' },
  'gyg-yelapa': { label: 'Yelapa and Majahuitas tour' },
  'gyg-ballenas': { label: 'Whale-watching cruise' },
  'gyg-san-sebastian': { label: 'San Sebastián del Oeste with lunch' },
  'gyg-sayulita': { label: 'San Pancho and Sayulita' },
  'gyg-canopy': { label: 'Ziplining in Puerto Vallarta' },
  'gyg-tacos': { label: 'Tacos after dark' },
  'gyg-ritmos': { label: 'Rhythms of the Night', note: 'Dinner and show at Las Caletas.' },
  // ── Viator ──
  'via-pv': { label: 'Tours in Puerto Vallarta', note: 'Including Vallarta Adventures.', cta: 'See on Viator' },
  'via-marietas-va': { label: 'Marieta Islands with Vallarta Adventures', note: 'Cruise with kayaking and snorkeling at the islands.' },
  'via-yelapa-va': { label: 'Yelapa and Majahuitas with Vallarta Adventures' },
  'via-caletas-va': { label: 'Las Caletas with Vallarta Adventures' },
  'via-ritmos-va': { label: 'Sunset cruise and dinner show', note: 'Rhythms of the Night, by Vallarta Adventures.' },
  'via-san-sebastian-va': { label: 'San Sebastián with Vallarta Adventures' },
  'via-velero-va': { label: 'Sunset sailing with Vallarta Adventures', note: 'Adults only.' },
  'via-yate-va': { label: 'Luxury yacht and snorkeling with Vallarta Adventures', note: 'Lunch and drinks included.' },
  'via-pesca-mikes': { label: 'Private fishing and snorkeling charter', note: 'With Mike’s Fishing & Tours, from Marina Vallarta.' },
  'via-pesca': { label: 'Sport fishing in Puerto Vallarta' },
  'via-yate-privado': { label: 'Private luxury yacht', note: 'The whole boat for your group.' },
  'via-surf-mita': { label: 'Surf lessons in Punta de Mita', note: 'With Mita Aventuras.' },
  // ── Traslados y autos ──
  'sun-pvr': { url: 'https://www.suntransfers.com/puerto-vallarta-airport', label: 'Airport transfer', note: 'Private or shared, fixed price.', cta: 'Get a quote' },
  'booking-traslados': { label: 'Airport–hotel transfers', note: 'Handy if you booked your hotel on Booking.', cta: 'See transfers' },
  'dc-pvr': { label: 'Car rental at the airport', note: 'Compare every rental company at the airport.', cta: 'Compare cars' },
  'expedia-autos-pvr': { label: 'Cars at the airport', note: 'Another way to compare prices.', cta: 'See cars' },
  // ── Hoteles en Expedia ──
  'expedia-pv': { label: 'Hotels in Puerto Vallarta', cta: 'Compare on Expedia' },
  'expedia-nuevo-vallarta': { label: 'Hotels in Nuevo Vallarta', cta: 'Compare on Expedia' },
  'expedia-sayulita': { label: 'Hotels in Sayulita', cta: 'Compare on Expedia' },
};
