// English version of lib/articles.ts, keyed by the Spanish slug. `slug` is the English URL slug.
import type { Block, Stop } from '../articles';

export type ArticleEn = {
  slug: string; // English URL slug, unique within its section
  kicker: string;
  title: string;
  description: string; // meta description, under ~160 characters
  blocks: Block[]; // same blocks, order and fields as the Spanish article
  stops?: Stop[]; // same count and order; `destination` copied unchanged
  relatedTitle?: string; // translation of related.title
  links?: string[]; // labels only, same order as the Spanish `links` (hrefs stay there)
};

export const ARTICLES_EN: Record<string, ArticleEn> = {
  // ───────────────────────── Guides: articles ─────────────────────────
  'tour-islas-marietas': {
    slug: 'marieta-islands-tour',
    kicker: 'The bay’s best-selling tour',
    title: 'Marieta Islands tour: which one to choose and what to know first',
    description: 'How Marieta Islands tours work, where to leave from, what getting into Hidden Beach involves and how to choose an operator.',
    blocks: [
      {
        p: [
          'The Marieta Islands are the most requested boat trip in Puerto Vallarta and the Riviera Nayarit. They are a national park and a biosphere reserve, so you can only visit them with licensed operators, and the famous Hidden Beach (Playa Escondida) has a limited number of spots each day.',
          'Before you pay for a tour, it helps to know three things: where it leaves from, whether it includes going into Hidden Beach or only snorkeling around the islands, and how many people will be on the boat.',
        ],
      },
      {
        h: 'Where to leave from',
        list: [
          'Punta de Mita: the shortest ride (about 15–20 minutes). Ideal if you’re staying in the Riviera Nayarit or if you get seasick.',
          'Nuevo Vallarta and La Cruz de Huanacaxtle: around 45 minutes to an hour.',
          'Marina Vallarta: around an hour; these are usually full-day catamaran tours with food and drinks.',
        ],
      },
      {
        h: 'Types of tours',
        list: [
          'Snorkeling at the islands: the most common. You swim over the reefs and watch the birds from the boat, without going ashore.',
          'With entry to Hidden Beach: you swim through the tunnel to the beach inside the crater. Spots are limited and it costs more; make sure the operator has that day’s permit.',
          'Private boat: pricier but at your own pace, a good option for groups or families.',
          'Full-day catamaran: with food, drinks and stops at other beaches.',
        ],
      },
      {
        h: 'What to bring',
        list: ['Biodegradable sunscreen (required in the park)', 'Your swimsuit on and a towel', 'A motion sickness pill if you’re prone to it', 'Cash for tips'],
        tip: 'December to March is humpback whale season: many Marietas tours spot them on the way at no extra cost.',
      },
    ],
    relatedTitle: 'Tours and boats to the Marietas',
    links: ['Marieta Islands', 'Punta de Mita', 'Whale season'],
  },
  'donde-hospedarse-en-puerto-vallarta': {
    slug: 'where-to-stay-in-puerto-vallarta',
    kicker: 'By area',
    title: 'Where to stay in Puerto Vallarta: the right area for your trip',
    description: 'Downtown, Zona Romántica, Hotel Zone, Marina, Nuevo Vallarta or Sayulita: which area suits you, based on who you travel with and what you want to do.',
    blocks: [
      {
        p: [
          'The bay stretches more than 40 kilometers from end to end, and each area makes for a different trip. Choosing the right area matters more than choosing the hotel: it decides whether you’ll walk to dinner, how much you’ll spend on taxis and how quiet your trip will be.',
        ],
      },
      {
        h: 'Based on your trip',
        list: [
          'First time and no car: Downtown (Centro) or the Zona Romántica. Everything is walkable, with the best choice of restaurants and boats to the southern beaches.',
          'As a couple: Zona Romántica, Yelapa or San Pancho.',
          'With kids: Nuevo Vallarta or the Hotel Zone, with open beaches and all-inclusive hotels.',
          'Surf and a young crowd: Sayulita.',
          'Luxury and privacy: Punta de Mita.',
          'On a tight budget: Downtown, Bucerías, Lo de Marcos or Guayabitos.',
        ],
      },
      {
        h: 'What few people tell you',
        list: [
          'Nuevo Vallarta and the Riviera Nayarit are in the state of Nayarit: taxis from the Jalisco side charge different fares when they cross over.',
          'The Zona Romántica is the liveliest area at night: if you want quiet, pick a hotel up the hill or on the streets toward Amapas beach.',
          'In high season (Christmas, New Year’s, Holy Week) book ahead: boutique hotels fill up first.',
        ],
      },
    ],
    relatedTitle: 'Hotels around the bay',
    links: ['Downtown and the Malecón', 'Zona Romántica', 'Nuevo Vallarta', 'Sayulita'],
  },
  'hoteles-todo-incluido': {
    slug: 'all-inclusive-resorts',
    kicker: 'Puerto Vallarta and Nuevo Vallarta',
    title: 'All-inclusive resorts in Puerto Vallarta and Nuevo Vallarta',
    description: 'Where the bay’s all-inclusive resorts are, which area to choose and how to compare prices before you book.',
    blocks: [
      {
        p: [
          'The bay’s all-inclusive hotels are concentrated in three areas: Puerto Vallarta’s Hotel Zone, Marina Vallarta and Nuevo Vallarta. Farther north, in Punta de Mita and the Riviera Nayarit, you’ll find more exclusive resorts.',
        ],
      },
      {
        h: 'How to choose an area',
        list: [
          'Nuevo Vallarta: long, flat beaches, ideal for kids, and the biggest resorts.',
          'Hotel Zone: closer to the Malecón, a good middle ground if you also want to go out downtown.',
          'Marina Vallarta: the closest to the airport and to the boat tours.',
          'Riviera Nayarit (Punta de Mita, Litibú): quieter and upscale.',
        ],
      },
      {
        h: 'Before you book',
        list: [
          'Compare the price on two or three platforms: it varies quite a bit from one to another and by date.',
          'Check whether the plan includes premium drinks, specialty restaurants and tips.',
          'Ask whether the hotel charges a sanitation tax or a resort fee at check-in.',
        ],
      },
    ],
    relatedTitle: 'All-inclusive hotels',
  },
  'como-llegar-a-yelapa': {
    slug: 'how-to-get-to-yelapa',
    kicker: 'By boat only',
    title: 'How to get to Yelapa from Puerto Vallarta',
    description: 'The two ways to reach Yelapa by boat, how long the ride takes, what to bring and whether it’s worth staying the night.',
    blocks: [
      {
        p: ['Yelapa has no road: you get there by sea. There are two ways to do it on your own, besides the day tours that also stop at other beaches.'],
      },
      {
        h: 'Shared panga from Boca de Tomatlán',
        p: [
          'It’s the most common and cheapest way. Take the “Boca” bus from the Zona Romántica, or a taxi, to Boca de Tomatlán (about 30 minutes). From there, shared pangas (small open boats) leave throughout the day; the ride takes about 30–45 minutes, with stops at Las Ánimas and Quimixto.',
        ],
      },
      {
        h: 'Panga from the Los Muertos pier',
        p: ['Direct pangas to Yelapa leave from the Playa Los Muertos pier in the Zona Romántica. The ride takes about 45–60 minutes and you don’t need any transportation on land.'],
        tip: 'Always ask what time the last panga back leaves: there are none later in the afternoon, and if you miss it, you’re spending the night.',
      },
      {
        h: 'What to do when you get there',
        list: [
          'Walk to the village waterfall (about 20 minutes)',
          'Try the coconut or pecan pie sold on the beach',
          'Eat fish at the palapas (thatched-roof beach restaurants)',
          'If you can, stay a night: after dark the village is a different place',
        ],
      },
    ],
    relatedTitle: 'Tours to the south shore',
    links: ['Yelapa', 'Boca de Tomatlán', 'Hidden beaches route'],
  },
  'temporada-de-ballenas': {
    slug: 'whale-watching-season',
    kicker: 'December to March',
    title: 'Whale watching season in Puerto Vallarta: dates and tours',
    description: 'When humpback whales arrive in Banderas Bay, where to see them and how to choose a responsible tour.',
    blocks: [
      {
        p: [
          'Every winter, humpback whales travel down from the cold waters of the North Pacific to Banderas Bay to mate and give birth. The whale watching season runs roughly from December to March, and January and February are usually the best months.',
          'It’s one of the most impressive natural spectacles in Mexico: breaches, tail slaps and the song of the males, which you can sometimes hear from the boat through a hydrophone.',
        ],
      },
      {
        h: 'How to see them',
        list: [
          'Whale watching tour: they leave from Marina Vallarta, Nuevo Vallarta, La Cruz and Punta de Mita, and last about 3–4 hours.',
          'Marieta Islands tours: in season you almost always see whales on the way.',
          'From land: with luck, from the Malecón, Punta de Mita or the lookout points along the road south.',
        ],
      },
      {
        h: 'Choose a responsible tour',
        list: [
          'The operator should have a whale watching permit from SEMARNAT, Mexico’s environmental agency (the permit flag flies on the boat).',
          'It should respect the required distance and the maximum time near each group of whales.',
          'There should be a guide who explains what you’re seeing: you learn a lot more.',
        ],
      },
    ],
    relatedTitle: 'Whale watching tours',
    links: ['Marieta Islands tour', 'Weather by month'],
  },
  'mejores-playas-riviera-nayarit': {
    slug: 'best-beaches-riviera-nayarit',
    kicker: 'From Nuevo Vallarta to Guayabitos',
    title: 'The best beaches in the Riviera Nayarit',
    description: 'Which Riviera Nayarit beach to choose for what you’re after: kids, surf, calm or partying.',
    blocks: [
      {
        p: [
          'The Riviera Nayarit begins once you cross the Ameca River and runs north for more than 300 kilometers of coastline. These are the beaches most worth the trip from Puerto Vallarta, from south to north.',
        ],
      },
      {
        h: 'For every kind of trip',
        list: [
          'Nuevo Vallarta: long, flat and with gentle waves. For kids and for walking.',
          'Bucerías: a small-town beach with seafood and kitesurfing in the afternoon.',
          'Playa El Anclote, Punta de Mita: long waves for learning to surf and beachfront restaurants.',
          'Sayulita: the liveliest, with beginner-friendly surf.',
          'Playa de los Muertos in Sayulita: small and quiet, a 10-minute walk from the center of town.',
          'San Pancho: wide and wild, for sunset (watch out for the surf).',
          'Rincón de Guayabitos: calm, warm water, the favorite of families.',
        ],
      },
    ],
    relatedTitle: 'Beaches and places in the Riviera Nayarit',
    links: ['Sayulita', 'San Pancho', 'Guayabitos'],
  },
  // ───────────────────────── Guides: by traveler ─────────────────────────
  'vallarta-con-ninos': {
    slug: 'puerto-vallarta-with-kids',
    kicker: 'With kids',
    title: 'Puerto Vallarta with kids',
    description: 'Calm beaches, sea turtles, boat trips and kid-friendly hotels around Banderas Bay.',
    blocks: [
      {
        list: [
          'Choose beaches with gentle waves: Nuevo Vallarta, Bucerías, Guayabitos and Playa Las Ánimas.',
          'From July to December there are sea turtle releases at several turtle camps around the bay.',
          'A boat trip with snorkeling to Los Arcos or the Marietas is the favorite activity of older kids.',
          'For the midday heat: the hotel pool, a water park or a zip-line park in the mountains.',
          'The Malecón at night, with its sculptures, street performers and ice cream, is a plan for the whole family.',
        ],
        tip: 'On the coast the sun is strong even when it’s cloudy: biodegradable sunscreen, a hat and plenty of water.',
      },
    ],
    relatedTitle: 'For traveling with kids',
  },
  'vallarta-en-pareja': {
    slug: 'puerto-vallarta-for-couples',
    kicker: 'For couples',
    title: 'Puerto Vallarta for couples',
    description: 'Sunsets, beachfront dinners, beaches you can only reach by boat and boutique hotels for a trip for two.',
    blocks: [
      {
        list: [
          'Stay at a boutique hotel in the Zona Romántica or in a cabin in Yelapa.',
          'Watch the sunset from the Los Muertos pier or from a sailboat on the bay.',
          'Spend a day at a beach you can only reach by boat: Las Ánimas, Majahuitas or Yelapa.',
          'Book dinner on a terrace overlooking the bay.',
          'Slip away for a day to San Sebastián del Oeste for coffee and mountain air.',
        ],
      },
    ],
    relatedTitle: 'For couples',
  },
  'pet-friendly': {
    slug: 'pet-friendly',
    kicker: 'Pet friendly',
    title: 'Pet-friendly Puerto Vallarta: hotels, beaches and restaurants with your dog',
    description: 'How to travel to Banderas Bay with your pet: where to stay, which beaches allow dogs and what to keep in mind.',
    blocks: [
      {
        list: [
          'Check with the hotel before booking: many accept small dogs for an extra fee.',
          'Small-town beaches (Sayulita, San Pancho, Bucerías) tend to be more relaxed about dogs than hotel beaches.',
          'Avoid the hottest hours of the day and bring water: the sand gets scorching.',
          'On boats and tours, always ask whether pets are allowed.',
        ],
      },
    ],
    relatedTitle: 'Pet-friendly places',
  },
  'vallarta-lgbt': {
    slug: 'gay-puerto-vallarta',
    kicker: 'LGBT+',
    title: 'LGBT+ Puerto Vallarta',
    description: 'The Zona Romántica, beaches, bars and hotels of Mexico’s most important LGBT+ destination.',
    blocks: [
      {
        p: [
          'For decades Puerto Vallarta has been one of the most open LGBT+ destinations in Latin America. Life centers on the Zona Romántica: hotels, bars, cabarets and the stretch of Playa Los Muertos in front of Olas Altas street.',
          'Vallarta Pride takes place in May, with a parade and parties all over the neighborhood.',
        ],
      },
    ],
    relatedTitle: 'LGBT+ friendly places',
    links: ['Zona Romántica'],
  },
  'vallarta-con-poco-presupuesto': {
    slug: 'puerto-vallarta-on-a-budget',
    kicker: 'On a budget',
    title: 'Puerto Vallarta on a budget',
    description: 'How to enjoy the bay while spending little: where to sleep, eat and get around.',
    blocks: [
      {
        list: [
          'Get around by bus: there are routes all over the city and up to Nayarit for just a few pesos.',
          'Eat at taquerías, fondas (small family-run eateries) and markets: the best tacos in the bay aren’t in the tourist zone.',
          'All beaches in Mexico are public: you can use any of them, even if it’s in front of a hotel.',
          'To sleep cheap: Downtown, Bucerías, Lo de Marcos and Guayabitos.',
          'Avoid high season (Christmas, Holy Week) and travel midweek.',
        ],
      },
    ],
    relatedTitle: 'For spending less',
  },
  'luna-de-miel': {
    slug: 'puerto-vallarta-honeymoon',
    kicker: 'Honeymoon',
    title: 'Honeymoon in Puerto Vallarta and the Riviera Nayarit',
    description: 'Hotels for newlyweds, experiences for two and how to combine city, beach and jungle.',
    blocks: [
      {
        list: [
          'Combine two bases: a few days in the Zona Romántica to go out for dinner and a few more in Punta de Mita or at a beachfront hotel on the south shore.',
          'Rent a sailboat or a private yacht for sunset.',
          'Book a couples spa treatment or a temazcal (a traditional sweat lodge).',
          'Tell the hotel it’s your honeymoon: many have special touches for newlyweds.',
        ],
      },
    ],
    relatedTitle: 'For your honeymoon',
  },
  // ───────────────────────── Routes ─────────────────────────
  'puerto-vallarta-en-3-dias': {
    slug: 'puerto-vallarta-in-3-days',
    kicker: '3 days',
    title: 'What to do in Puerto Vallarta in 3 days',
    description: 'A three-day itinerary to see downtown, a beach you can only reach by boat and the Riviera Nayarit.',
    blocks: [{ p: ['Three days is enough to see the best of the bay without rushing: one day in the city, one on the water and one in the towns of Nayarit.'] }],
    stops: [
      { time: 'Day 1 · Morning', name: 'Downtown and the Guadalupe Church', text: 'Walk up the cobblestone streets to the church and the Cerro de La Cruz lookout. Have breakfast downtown.', destination: 'centro' },
      { time: 'Day 1 · Afternoon', name: 'Río Cuale and the Zona Romántica', text: 'Cross the Isla del Río Cuale, shop for handicrafts at the market and continue on to the Zona Romántica.', destination: 'zona-romantica' },
      { time: 'Day 1 · Sunset', name: 'Malecón', text: 'Walk the Malecón at sunset, from Los Arcos to the sculptures, and have dinner overlooking the bay.', destination: 'centro' },
      { time: 'Day 2', name: 'The south shore by boat', text: 'Take the panga (small open boat) from Boca de Tomatlán to Las Ánimas or Yelapa. Head back before the last boat.', destination: 'yelapa' },
      { time: 'Day 3 · Morning', name: 'Bucerías or La Cruz', text: 'Have breakfast in Bucerías or, if it’s Sunday, go to the market at the La Cruz marina.', destination: 'bucerias' },
      { time: 'Day 3 · Afternoon', name: 'Sayulita', text: 'Take a surf lesson or walk to Playa de los Muertos. Stay for dinner on the plaza.', destination: 'sayulita' },
    ],
    relatedTitle: 'To plan your itinerary',
  },
  'playas-escondidas': {
    slug: 'hidden-beaches',
    kicker: 'South shore',
    title: 'Hidden beaches route',
    description: 'From Conchas Chinas to Yelapa: the beaches on the south side of the bay that you reach on foot or by boat.',
    blocks: [{ p: ['The south shore of the bay is jungle running down to the sea. You can visit these beaches from north to south by combining bus, trail and panga (small open boat).'] }],
    stops: [
      { name: 'Conchas Chinas', text: 'Tide pools among the rocks, a few minutes from the Zona Romántica. Go at low tide.', destination: 'zona-romantica' },
      { name: 'Mismaloya and Los Arcos', text: 'Snorkeling or kayaking around Los Arcos.', destination: 'mismaloya' },
      { name: 'Boca de Tomatlán', text: 'This is where the road ends and the trail begins.', destination: 'boca-de-tomatlan' },
      { name: 'Playa Colomitos', text: 'A small cove with green water, about a 40-minute walk from Boca.', destination: 'boca-de-tomatlan' },
      { name: 'Las Ánimas', text: 'Keep going along the trail or take the panga. Eat at a palapa (thatched-roof beach restaurant).', destination: 'las-animas' },
      { name: 'Quimixto', text: 'Go up to the waterfall on foot or on horseback.', destination: 'quimixto' },
      { name: 'Majahuitas', text: 'Turquoise water for snorkeling.', destination: 'majahuitas' },
      { name: 'Yelapa', text: 'End the day with coconut pie and, if you can, stay the night.', destination: 'yelapa' },
    ],
    relatedTitle: 'Tours and boats to the south shore',
  },
  'pueblos-magicos-de-la-sierra': {
    slug: 'sierra-magic-towns',
    kicker: 'Mountains',
    title: 'The mountain Pueblos Mágicos (Magic Towns) route',
    description: 'San Sebastián del Oeste, Mascota and Talpa: three Pueblos Mágicos (Magic Towns) just a few hours from the beach.',
    blocks: [
      {
        p: [
          'Behind the bay, the Sierra Madre is home to three Pueblos Mágicos with cool weather, high-altitude coffee and centuries of history. You can see them in one long day, but they’re much more enjoyable over two.',
        ],
      },
      { tip: 'It’s a mountain road: drive in daylight and bring a sweater, since it gets cold in the mountains at night.' },
    ],
    stops: [
      { name: 'San Sebastián del Oeste', text: 'A mining town with cobblestone streets, haciendas and coffee farms.', destination: 'san-sebastian-del-oeste' },
      { name: 'Mascota', text: 'The ruins of the Templo de la Preciosa Sangre and the green valley.', destination: 'mascota' },
      { name: 'Talpa de Allende', text: 'The basilica of the Virgen del Rosario and the candies made from chicle (tree sap).', destination: 'talpa-de-allende' },
    ],
    relatedTitle: 'Tours and car rentals for the mountains',
  },
  'ruta-del-taco': {
    slug: 'taco-trail',
    kicker: 'Food',
    title: 'The taco trail and the bay’s cuisine',
    description: 'What you have to try in Puerto Vallarta: from marlin tacos to pescado zarandeado and raicilla.',
    blocks: [{ p: ['The bay’s cooking brings together the Pacific, the traditions of Jalisco and those of Nayarit. This is the list for eating like a local.'] }],
    stops: [
      { name: 'Smoked marlin tacos', text: 'The taste of the Pacific coast, in tacos or quesadillas.' },
      { name: 'Pescado zarandeado', text: 'Whole fish butterflied, marinated and grilled over a wood fire, typical of Nayarit. It’s eaten on the beach with tortillas.' },
      { name: 'Aguachile and ceviche', text: 'Raw shrimp cured in lime juice and chile, best with an ice-cold beer.' },
      { name: 'Birria', text: 'Jalisco’s Sunday breakfast, a spiced meat stew served as a broth (consomé) or in tacos.' },
      { name: 'Late-night tacos al pastor', text: 'Spit-roasted marinated pork from the late-night stands downtown and in the Zona Romántica.' },
      { name: 'Tuba', text: 'A refreshing drink made from coconut palm sap, with nuts and diced apple, sold on the street.' },
      { name: 'Raicilla', text: 'The agave spirit from the Jalisco mountains, a cousin of mezcal.', destination: 'el-tuito' },
    ],
    relatedTitle: 'Where to eat',
  },
  // ───────────────────────── Plan your trip ─────────────────────────
  'como-llegar': {
    slug: 'how-to-get-to-puerto-vallarta',
    kicker: 'Plan your trip',
    title: 'How to get to Puerto Vallarta',
    description: 'By plane, car or bus: how to get to Puerto Vallarta and the Riviera Nayarit from Guadalajara, Mexico City and the Bajío region.',
    blocks: [
      {
        h: 'By plane',
        p: [
          'Puerto Vallarta International Airport (PVR) has direct flights from major cities in Mexico, the United States and Canada. From Mexico City the flight takes about an hour and a half.',
          'The airport sits right on the border between Jalisco and Nayarit: 20 minutes from downtown Puerto Vallarta and 15 from Nuevo Vallarta.',
        ],
        tip: 'Taxis inside the airport charge fixed, higher fares. Cross the pedestrian bridge to the avenue and you’ll find city taxis and buses, and you can call an Uber.',
      },
      {
        h: 'By car',
        p: [
          'From Guadalajara it’s about 4 to 5 hours on the highway toward Tepic and then down to the coast. From the Bajío and Mexico City, you come via Guadalajara.',
          'A car is worth it if you’re heading to the northern Riviera Nayarit or the mountains; parking in downtown Puerto Vallarta is hard.',
        ],
      },
      {
        h: 'By bus',
        p: ['There are direct luxury buses from Guadalajara, Mexico City and other cities to the Puerto Vallarta bus station, which is near the airport.'],
      },
    ],
    links: ['Getting around the bay', 'Where to stay'],
    relatedTitle: 'Car rentals',
  },
  'cuando-ir': {
    slug: 'best-time-to-visit-puerto-vallarta',
    kicker: 'Plan your trip',
    title: 'When to go to Puerto Vallarta: weather month by month',
    description: 'Dry season, rainy season, whale season and turtle season: what to expect in each month of the year.',
    blocks: [
      {
        p: [
          'Puerto Vallarta has two seasons: the dry season, from November to May, with sunny days and cool nights; and the rainy season, from June to October, with humid heat and storms that almost always come in the afternoon or at night.',
          'High season coincides with winter and the holidays (December through Holy Week). September is the quietest and cheapest month, but also the rainiest, and it falls within hurricane season.',
        ],
      },
    ],
    links: ['Whale season'],
  },
  traslados: {
    slug: 'airport-transfers',
    kicker: 'Plan your trip',
    title: 'From Puerto Vallarta airport to your hotel',
    description: 'Taxi, Uber, private transfer or rental car: how to get from Puerto Vallarta airport (PVR) to downtown, Nuevo Vallarta, Sayulita or Punta de Mita.',
    blocks: [
      {
        p: [
          'Puerto Vallarta International Airport (PVR) sits on the border between Jalisco and Nayarit, about 20 minutes from downtown and 15 from Nuevo Vallarta. Once you leave the arrivals hall, there are four ways to get to your hotel.',
        ],
      },
      {
        h: 'Pre-booked transfer',
        p: [
          'It’s the most stress-free option, especially if you arrive at night, travel with kids or are heading to the Riviera Nayarit: the driver waits for you with your name on a sign and the price is locked in ahead of time. It makes sense for Punta de Mita, Sayulita or San Pancho, where an airport taxi gets expensive.',
        ],
      },
      {
        h: 'Airport taxi',
        p: ['Authorized taxis are paid for at booths inside the airport, with a fixed fare by zone. They’re safe but more expensive than city taxis.'],
        tip: 'If you’re traveling light, cross the pedestrian bridge to the avenue: city taxis and buses go by there, and you can call an Uber.',
      },
      {
        h: 'Uber and city bus',
        p: ['Uber works in Puerto Vallarta and in much of the Riviera Nayarit, but it picks up on the other side of the pedestrian bridge. City buses to downtown and the Hotel Zone run along the same avenue.'],
      },
      {
        h: 'Rental car',
        p: ['If you plan to explore the Riviera Nayarit or the mountains, renting at the airport is the most practical option. Compare prices first: rates and insurance vary a lot between the airport rental agencies.'],
      },
    ],
    links: ['How to get to Puerto Vallarta', 'How to get around the bay', 'Where to stay'],
  },
  moverse: {
    slug: 'getting-around',
    kicker: 'Plan your trip',
    title: 'How to get around Banderas Bay',
    description: 'Buses, taxis, Uber, pangas and cars: how to get around Puerto Vallarta, the Riviera Nayarit and the southern beaches.',
    blocks: [
      {
        list: [
          'City bus: cheap and frequent between the Marina, the Hotel Zone, downtown and the Zona Romántica. Heading south, there are routes to Mismaloya and Boca de Tomatlán.',
          'Bus to Nayarit: buses leave for Bucerías, Punta de Mita, Sayulita and San Pancho from the airport area and the bus station.',
          'Taxi: ask the fare before you get in. Fares change when you cross into Nayarit.',
          'Uber and other apps: they work in Puerto Vallarta and in much of the Riviera Nayarit.',
          'Panga (small open boat): the only way to reach Yelapa, Quimixto, Majahuitas and Las Ánimas (besides the trail).',
          'Rental car: the best choice for the mountains and the northern Riviera Nayarit.',
        ],
      },
    ],
    relatedTitle: 'Car and motorcycle rentals',
  },
  consejos: {
    slug: 'travel-tips',
    kicker: 'Plan your trip',
    title: 'Tips for your trip to Puerto Vallarta',
    description: 'The practical stuff: money, safety, the ocean, the sun and local customs.',
    blocks: [
      {
        list: [
          'Carry cash for buses, taxis, pangas (water taxis) and street stalls; restaurants and hotels take cards.',
          'Use biodegradable sunscreen: it’s required at the Marieta Islands and Los Arcos.',
          'Respect the beach flags: red means you shouldn’t go in the water.',
          'All beaches in Mexico are public, even if they’re in front of a hotel.',
          'The usual tip in restaurants is 10 to 15%.',
          'Drink bottled or filtered water.',
        ],
      },
    ],
  },
};

export const CLIMATE_EN: { month: string; note?: string }[] = [
  { month: 'January', note: 'Whales' },
  { month: 'February', note: 'Whales' },
  { month: 'March', note: 'Whales' },
  { month: 'April', note: 'Holy Week' },
  { month: 'May', note: 'Pride' },
  { month: 'June' },
  { month: 'July', note: 'Turtles' },
  { month: 'August', note: 'Turtles' },
  { month: 'September', note: 'Hurricanes' },
  { month: 'October', note: 'Turtles' },
  { month: 'November' },
  { month: 'December', note: 'Guadalupe festivities and whales' },
];
