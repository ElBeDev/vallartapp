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
  faqs?: { q: string; a: string }[]; // same count and order as the Spanish `faqs`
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
    links: ['Valentine’s Day 2027'],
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
    links: ['Zona Romántica', 'Vallarta Pride 2027'],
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
  'donde-comer-en-puerto-vallarta': {
    "slug": "where-to-eat-in-puerto-vallarta",
    "kicker": "Tacos, seafood and chef-driven cooking",
    "title": "Where to eat in Puerto Vallarta: from taco stands to a special dinner",
    "description": "Where to eat in Puerto Vallarta and the Riviera Nayarit: al pastor tacos, beachfront seafood, classic breakfasts and chef-driven dinners, every place checked.",
    "blocks": [
      {
        "p": [
          "You can eat well in Puerto Vallarta at any budget. Most restaurants are in the Zona Romántica and downtown, a few blocks from the Malecón and Playa Los Muertos, but the Riviera Nayarit has its own: seafood in Bucerías, the marina in La Cruz and chef-driven cooking in San Pancho and Punta de Mita.",
          "This list comes from our listings: every place was checked on its own website or social media. Hours and prices change, so check the listing before you go."
        ]
      },
      {
        "h": "Tacos and cheap eats",
        "places": [
          {
            "slug": "pancho-s-takos",
            "name": "Pancho's Takos",
            "text": "Charcoal-grilled al pastor on Basilio Badillo since 1989, with a line on the sidewalk and cash only."
          },
          {
            "slug": "pepe-s-tacos",
            "name": "Pepe's Tacos",
            "text": "Corner taco stand in the 5 de Diciembre neighborhood, one of the few still open into the early hours."
          },
          {
            "slug": "sonorita-olas-altas",
            "name": "Sonorita Olas Altas",
            "text": "Al pastor, alambres and huaraches in the Zona Romántica, with mushroom al pastor for non-meat eaters."
          },
          {
            "slug": "mariscos-cisneros",
            "name": "Mariscos Cisneros",
            "text": "Neighborhood seafood spot in the upper Zona Romántica, where locals go for mariscos."
          },
          {
            "slug": "marys-sayulita",
            "name": "Mary's (Sayulita)",
            "text": "Fonda with fish and shrimp tacos on handmade tortillas, in the middle of town."
          }
        ],
        "tip": "Tacos are a night thing: most taquerías open in the late afternoon. Bring cash, since many don't take cards."
      },
      {
        "h": "Seafood with your feet in the sand",
        "places": [
          {
            "slug": "el-barracuda",
            "name": "El Barracuda",
            "text": "Market-style tacos, ceviche and aguachile right on Playa Camarones, facing the sunset."
          },
          {
            "slug": "tuna-azul",
            "name": "Tuna Azul",
            "text": "Fresh tuna tostadas, ceviche and aguachile on a terrace above Olas Altas."
          },
          {
            "slug": "joe-jacks-fish-shack",
            "name": "Joe Jack's Fish Shack",
            "text": "Fish and seafood with a rooftop terrace, on Basilio Badillo since 2005."
          },
          {
            "slug": "mar-y-sol-bucerias",
            "name": "Mar y Sol (Bucerías)",
            "text": "Pescado zarandeado, lobster and grilled octopus under a beachfront palapa, run by the same family since 1993."
          },
          {
            "slug": "la-peska",
            "name": "La Peska (La Cruz)",
            "text": "Seafood overlooking the boats, inside the yacht club at the La Cruz de Huanacaxtle marina."
          },
          {
            "slug": "barracuda-san-pancho",
            "name": "Barracuda Cocina del Mar (San Pancho)",
            "text": "Tuna tostadas, green ceviche and fish tacos on the town's main street."
          }
        ]
      },
      {
        "h": "Breakfast",
        "places": [
          {
            "slug": "the-pancake-house",
            "name": "The Pancake House",
            "text": "Pancakes and waffles on Basilio Badillo since 1987; expect a line on weekends."
          },
          {
            "slug": "fredy-s-tucan",
            "name": "Fredy's Tucán",
            "text": "Mexican and American breakfasts with house-baked bread, a Zona Romántica classic."
          },
          {
            "slug": "la-palapa",
            "name": "La Palapa",
            "text": "Breakfast by the water on Playa Los Muertos, under the palapa that opened in 1959."
          }
        ]
      },
      {
        "h": "For a special dinner",
        "places": [
          {
            "slug": "cafe-des-artistes",
            "name": "Café des Artistes",
            "text": "Chef Thierry Blouet's downtown house since 1990: French technique with Mexican ingredients."
          },
          {
            "slug": "tintoque",
            "name": "Tintoque",
            "text": "Chef Joel Ornelas's tasting menu of \"bay cooking\", in an old house in the Zona Romántica."
          },
          {
            "slug": "la-leche",
            "name": "La Leche",
            "text": "Chef-driven cooking in an all-white dining room in the Hotel Zone, with a menu that follows local produce."
          },
          {
            "slug": "le-kliff",
            "name": "Le Kliff",
            "text": "Dinner under a palapa on a cliff south of town, made for anniversaries and proposals."
          },
          {
            "slug": "tuna-blanca",
            "name": "Tuna Blanca (Punta de Mita)",
            "text": "Chef-driven seafood facing El Anclote beach, also by Thierry Blouet."
          },
          {
            "slug": "ikan-cocina-marina",
            "name": "Ikan Cocina Marina (San Pancho)",
            "text": "Hook-caught fish and vegetables from nearby farms in a small room: book ahead."
          }
        ]
      },
      {
        "h": "For a change",
        "places": [
          {
            "slug": "planeta-vegetariano",
            "name": "Planeta Vegetariano",
            "text": "Vegetarian, mostly vegan buffet a few blocks from the Guadalupe church."
          },
          {
            "slug": "barcelona-tapas",
            "name": "Barcelona Tapas",
            "text": "Tapas and paella on a terrace with a bay view, with flamenco some nights."
          },
          {
            "slug": "canto-modern-cantonese-bistro",
            "name": "Canto",
            "text": "Cantonese cooking in the Zona Romántica, for a break after a few days of Mexican food."
          }
        ]
      }
    ],
    "relatedTitle": "More restaurants around the bay",
    "links": [
      "Taco trail",
      "All restaurants",
      "Zona Romántica", "Restaurant Week 2027"
    ]
  },
  'vida-nocturna-en-puerto-vallarta': {
    "slug": "puerto-vallarta-nightlife",
    "kicker": "Clubs, rooftops and cabaret",
    "title": "Puerto Vallarta nightlife: where to go out at night",
    "description": "Where to go out in Puerto Vallarta: Malecón nightclubs, rooftop bars, cocktails, craft beer, live rock, cabaret, gay bars and Sayulita after dark.",
    "blocks": [
      {
        "p": [
          "Puerto Vallarta's nightlife splits into two areas a ten-minute walk apart: the downtown Malecón, with the big clubs facing the ocean, and the Zona Romántica, with rooftops, brewpubs, cabarets and Lázaro Cárdenas street, where most of the city's gay bars are. On the Riviera Nayarit, Sayulita is the liveliest town after dark.",
          "Every place on this list was checked on its own website or social media. Party nights, shows and dress codes change: check the listing before you go."
        ]
      },
      {
        "h": "Dancing on the Malecón",
        "places": [
          {
            "slug": "mandala-nightclub",
            "name": "Mandala",
            "text": "The club with its front open to the bay: DJs, bottle-service tables and smart-casual dress."
          },
          {
            "slug": "la-vaquita",
            "name": "La Vaquita",
            "text": "A no-frills party with reggaeton, hip hop and people dancing on the tables."
          },
          {
            "slug": "zoo-bar-y-nightclub",
            "name": "Zoo",
            "text": "Safari décor and a casual crowd, on the same block as the other two."
          },
          {
            "slug": "la-santa-vallarta",
            "name": "La Santa",
            "text": "In the Hotel Zone and the dressiest of the group: open Friday and Saturday, busy after midnight."
          }
        ],
        "tip": "Nights start late: the clubs fill up after midnight. To get back, take a taxi or Uber rather than walking down empty streets."
      },
      {
        "h": "Cocktails and mezcal",
        "places": [
          {
            "slug": "el-colibri-cocktail-bar",
            "name": "El Colibrí",
            "text": "A speakeasy-style patio with plants and candles, and signature cocktails with mezcal and raicilla."
          },
          {
            "slug": "bar-morelos",
            "name": "Bar Morelos",
            "text": "A two-story downtown mezcal bar that stays open after the Malecón has emptied out."
          }
        ]
      },
      {
        "h": "Rooftops with a view",
        "places": [
          {
            "slug": "the-top-sky-bar",
            "name": "The Top Sky Bar",
            "text": "On the 13th floor of the Almar, with a bay view and drag shows."
          },
          {
            "slug": "ik-mixology-bar-y-cuisine",
            "name": "iK Mixology Bar",
            "text": "Signature cocktails on the rooftop of the Playa Los Arcos hotel, above Playa Los Muertos."
          },
          {
            "slug": "twisted-palms-lounge",
            "name": "Twisted Palms",
            "text": "Martinis made your way on a quiet rooftop near the Cuale River, before dinner."
          }
        ]
      },
      {
        "h": "Craft beer and live music",
        "places": [
          {
            "slug": "los-muertos-brewing",
            "name": "Los Muertos Brewing",
            "text": "Puerto Vallarta's first craft brewery, from 2012, with wood-fired pizza."
          },
          {
            "slug": "monzon-brewing-co",
            "name": "Monzón Brewing",
            "text": "All its beer brewed in-house since 2017, with tasting flights."
          },
          {
            "slug": "roxy-rock-house",
            "name": "Roxy Rock House",
            "text": "Over 20 years of rock: a live band every night."
          },
          {
            "slug": "garbo-piano-bar",
            "name": "Garbo Piano Bar",
            "text": "Live piano, martinis and low light, more for talking than dancing."
          }
        ]
      },
      {
        "h": "Cabaret and gay bars",
        "places": [
          {
            "slug": "the-palm-cabaret-and-bar",
            "name": "The Palm Cabaret",
            "text": "Live-sung drag, musicals and comedy since 2000, in a room of about 150 seats."
          },
          {
            "slug": "la-noche-bar",
            "name": "La Noche",
            "text": "Three floors on Lázaro Cárdenas, with drag and a rooftop garden: a good place to start."
          },
          {
            "slug": "cc-slaughters",
            "name": "CC Slaughters",
            "text": "The street's big dance floor, with a show most nights; it fills up late."
          },
          {
            "slug": "mantamar-beach-club",
            "name": "Mantamar Beach Club",
            "text": "Adults-only beach club with weekend DJs and pool parties in season."
          },
          {
            "slug": "blue-chairs-beach-club",
            "name": "Blue Chairs",
            "text": "The community's stretch of beach since the nineties; at sunset the party moves up to the rooftop."
          }
        ]
      },
      {
        "h": "Sayulita at night",
        "places": [
          {
            "slug": "bar-don-pato",
            "name": "Bar Don Pato",
            "text": "Where the town's night ends: cumbia, rock and DJs steps from the plaza."
          },
          {
            "slug": "latitude-20-sayulita",
            "name": "Latitude 20",
            "text": "Sunset sessions, karaoke and live bands a block from the beach."
          },
          {
            "slug": "bar-miramar-sayulita",
            "name": "Bar Miramar",
            "text": "Fresh-fruit margaritas on the sand at Playa Norte for the sunset."
          }
        ]
      }
    ],
    "relatedTitle": "More bars around the bay",
    "links": [
      "Gay Puerto Vallarta",
      "All bars",
      "Zona Romántica"
    ]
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
    links: ['Whale season', 'Valentine’s Day 2027', 'Easter 2027'],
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
  'supermercados-farmacias-y-emergencias': {
    "slug": "groceries-pharmacies-and-emergencies",
    "kicker": "Plan your trip",
    "title": "Groceries, pharmacies and emergencies in Puerto Vallarta",
    "description": "Where to shop for groceries, 24-hour pharmacies, hospitals with ERs, emergency numbers, SIM cards, water and tipping in Puerto Vallarta and the Riviera Nayarit.",
    "blocks": [
      {
        "p": [
          "The practical side for anyone staying in a condo or a rental: where to shop, what to do if someone gets sick, and what to know about money, phones and water. Branches and services come from each chain's and hospital's own website (checked in December 2026); hours change, so check before you go."
        ]
      },
      {
        "h": "Supermarkets",
        "p": [
          "The Zona Romántica has no big supermarket: people shop at the Emiliano Zapata neighborhood market, fruit stands and corner stores. Puerto Vallarta's large stores are along Francisco Villa and Francisco Medina Ascencio avenues, between Fluvial and the North Hotel Zone, 15 to 20 minutes by taxi from downtown."
        ],
        "list": [
          "Fluvial and the Hotel Zone: La Comer Vallarta Fluvial (Av. Francisco Villa 1285), Costco (Fluvial 134), Walmart Supercenter (Av. Francisco Villa 1526 and Blvd. Francisco Medina Ascencio 2900), Sam's Club (Medina Ascencio 2880, members only) and Soriana Híper (Plaza Caracol and Pitillal).",
          "Marina Vallarta: Soriana Híper Vallarta Marina, on Medina Ascencio.",
          "Nuevo Vallarta and Bahía de Banderas: Walmart Supercenter (Av. Tepic 430) and Sam's Club (Federal Highway 200).",
          "Bucerías (Flamingos): La Comer Nuevo Vallarta and Soriana Híper, facing each other on Highway 200 just south of town.",
          "La Cruz, Punta de Mita, Sayulita and San Pancho have no chain supermarkets: there are mini-markets, fruit stands and the weekly farmers markets. For a big shop, the closest stores are in Bucerías."
        ],
        "tip": "The Saturday market in Olas Altas, the Friday one in Sayulita and the Sunday one in La Cruz have bread, fruit, vegetables and prepared food. They're in the events calendar."
      },
      {
        "h": "24-hour pharmacies",
        "p": [
          "Farmacias Guadalajara lists which of its branches are open 24 hours. In the tourist areas:"
        ],
        "list": [
          "Zona Romántica: Insurgentes 261.",
          "Downtown: Benito Juárez 569.",
          "Hotel Zone: Blvd. Francisco Medina Ascencio 1951 and 2940 (the latter near the Marina).",
          "Fluvial: Av. Fluvial 213 and Francisco Villa 1300.",
          "Nuevo Vallarta: Blvd. Nayarit 31.",
          "Bucerías (Flamingos): Compostela–Puerto Vallarta Federal Highway 598.",
          "Sayulita, San Pancho, La Cruz and Punta de Mita have no Farmacias Guadalajara; local pharmacies keep shorter hours. At night, the closest one is in Bucerías."
        ]
      },
      {
        "h": "Hospitals with emergency rooms",
        "list": [
          "Hospital CMQ City Center, in the Zona Romántica: ER open 24 hours.",
          "Hospital CMQ Premiere, Av. Francisco Villa 1749: ER open 24 hours.",
          "Hospital CMQ Riviera Nayarit: ER open 24 hours.",
          "Hospiten Puerto Vallarta (formerly Amerimed), Blvd. Francisco Medina Ascencio 3970, in the Marina: private hospital with an emergency department.",
          "Public: the IMSS General Hospital 42 (Medina Ascencio and Melchor Ocampo) and the Puerto Vallarta Regional Hospital, run by the Jalisco health department. Both have emergency rooms."
        ],
        "tip": "Private hospitals ask for payment or a card guarantee on admission. If you have travel insurance, call your insurer first: many have agreements with local hospitals."
      },
      {
        "h": "Emergency numbers",
        "list": [
          "911: police, ambulance and fire anywhere in Mexico. It works even if your line isn't registered.",
          "078: the Tourism Ministry's Green Angels, free roadside help and guidance for travelers.",
          "089: anonymous tip line, free and 24 hours.",
          "Profeco (consumer complaints): 800 468 8722."
        ]
      },
      {
        "h": "SIM cards",
        "p": [
          "Since January 9, 2026, every new phone line in Mexico has to be registered with an ID; foreigners register with a valid passport. Unregistered lines can only call emergency numbers. If you use your carrier's roaming or a foreign eSIM, you don't need to register anything.",
          "Telcel has two customer service centers in Puerto Vallarta: at the Galerías Vallarta mall and at Blvd. Francisco Medina Ascencio 1720. Bring your passport."
        ]
      },
      {
        "h": "Water",
        "p": [
          "Puerto Vallarta's water utility (SEAPAL) has its network's water certified as safe, but water passes through each building's rooftop tanks and cisterns before it reaches the tap. For drinking, use bottled, jug (garrafón) or filtered water: ask your hotel or host. The 20-liter jugs are sold at supermarkets and water purifiers, and many will deliver."
        ]
      },
      {
        "h": "ATMs and money",
        "list": [
          "Use ATMs inside banks or shopping centers, in well-lit places.",
          "The ATM has to show its fee on screen before you confirm.",
          "Don't accept help from strangers at the ATM, even if they offer to \"clean\" your card.",
          "If a card terminal or ATM offers to charge you in your home currency, choose pesos.",
          "Exchange money at banks or established exchange houses, never on the street."
        ]
      },
      {
        "h": "Tipping",
        "p": [
          "In Mexico tips are voluntary: Profeco, the consumer protection agency, reminds businesses that they can't demand a tip, set the amount or add it without your consent. The custom in restaurants and bars is 10 to 15% for good service. Check that the bill doesn't already include a service charge."
        ]
      }
    ]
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
  'mejores-playas-de-puerto-vallarta': {
    "slug": "best-beaches-puerto-vallarta",
    "kicker": "From the Malecón to the south shore",
    "title": "The best beaches in Puerto Vallarta and how to choose",
    "description": "Puerto Vallarta's beaches, from Los Muertos to Colomitos and Las Ánimas: which are best for kids, swimming, snorkeling or sunset, and how to get there.",
    "blocks": [
      {
        "p": [
          "Puerto Vallarta doesn't have just one beach: it has a whole coastline. Downtown and in the Zona Romántica you get sand with restaurants, loungers and a lively scene; heading south, Highway 200 hugs the sea and small coves appear between rocks and jungle; and where the road ends, in Boca de Tomatlán, the beaches you can only reach on foot or by panga begin.",
          "Here are the ones most worth your time, north to south, and what each one is good for. The Riviera Nayarit beaches, like Nuevo Vallarta or Sayulita, have their own guide."
        ]
      },
      {
        "h": "In-town beaches",
        "list": [
          "Playa Los Muertos (Zona Romántica): the most famous and the liveliest. Wide sand, restaurants with tables on the beach, vendors, and the pier with its sail-shaped structure, where the pangas to the south shore leave from. Great for spending the day, strolling and watching the sunset.",
          "Playa Camarones: north of the Malecón, between downtown and the Hotel Zone. More laid-back than Los Muertos and usually with gentle waves, a good pick for families staying downtown. Heads-up: in some spots it gets deep suddenly.",
          "Hotel Zone: a long strip of sand in front of the hotels, nice for an early walk. All beaches in Mexico are public, even if sometimes the way in is an alley between buildings."
        ]
      },
      {
        "h": "Heading south on the highway",
        "list": [
          "Conchas Chinas: just south of Los Muertos. Rocks, tide pools and clear water; at low tide it's one of the best spots for snorkeling from shore and for spotting fish and crabs in the pools. At high tide there's little sand left.",
          "Palmares and Las Gemelas: small coves right off the highway, with public stairs down (some of them steep). On good days the water is turquoise and calm; on weekends they fill up. Las Gemelas has no facilities, so bring water and whatever you'll need.",
          "Mismaloya: the cove where John Huston filmed The Night of the Iguana in 1963. It has beach restaurants and is the closest place to catch a boat to Los Arcos, the marine park where people go snorkeling."
        ]
      },
      {
        "h": "Where the road ends: Boca, Colomitos and Las Ánimas",
        "p": [
          "Boca de Tomatlán is a fishing village where the river meets the sea. It's less a beach for laying out your towel than a launch point: pangas leave from here for Las Ánimas, Quimixto, Majahuitas and Yelapa, and the coastal trail starts here too.",
          "On the trail you reach Playa Colomitos in about 30–40 minutes, a tiny cove of green water between rocks and jungle, good for an easy swim and for snorkeling when the sea is calm. Keep walking and you pass other coves, like Playa Madagascar and La Troza, before reaching Las Ánimas: about 1.5 to 2 hours in total, depending on your pace and stops.",
          "Las Ánimas is a long beach of light sand with palapa restaurants, reachable only by sea or on foot. It's ideal for families: you arrive by panga, eat fish by the water and head back in the afternoon. Lots of people hike out and take a panga back."
        ]
      },
      {
        "h": "Which one to pick",
        "list": [
          "With kids: Camarones if you're staying in town; Las Ánimas for a day trip by panga.",
          "For swimming: Palmares, Las Gemelas and Colomitos, on calm-sea days.",
          "For sunset: Los Muertos, or anywhere along the Malecón and the Zona Romántica.",
          "For snorkeling from shore: Conchas Chinas at low tide, and Colomitos. To see more marine life, take a boat to Los Arcos from Mismaloya.",
          "For peace and quiet: Colomitos early on a weekday, or Las Gemelas outside the weekend.",
          "For a scene, food and people-watching: Los Muertos."
        ]
      },
      {
        "h": "Getting there",
        "p": [
          "Buses heading south leave from the Zona Romántica, at the corner of Basilio Badillo and Constitución; look for the ones marked Mismaloya or Boca. Ask the driver to drop you at the beach you want. Mismaloya is about 20–30 minutes away and Boca de Tomatlán a little more, depending on traffic.",
          "By car or taxi it's easy since everything is along Highway 200, but parking near the coves is scarce: get there early. Las Ánimas, Quimixto and Yelapa are reached by panga from the Los Muertos pier or, with shorter and more frequent rides, from Boca de Tomatlán."
        ],
        "tip": "To see several beaches in one day: bus to Boca de Tomatlán, trail to Colomitos and Las Ánimas, lunch on the beach and a panga back to Boca. Ask when the last panga leaves before you settle into a hammock."
      },
      {
        "h": "Before you go",
        "list": [
          "Check the tide if you're heading to Conchas Chinas or the coves: at high tide there's little sand and the rocks get slippery.",
          "Follow the flags and the lifeguards where there are any. Calm-looking water doesn't mean there's no current.",
          "Bring water shoes for the rocks, reef-safe sunscreen, water and cash: small beaches and pangas don't always take cards.",
          "In the rainy season (about June to October) the water gets murky near the rivers and afternoon storms are common: go early."
        ]
      }
    ],
    "relatedTitle": "Beaches, tours and where to stay",
    "links": [
      "Zona Romántica",
      "Mismaloya",
      "Boca de Tomatlán",
      "Las Ánimas",
      "Snorkeling and diving in Puerto Vallarta",
      "The best beaches in the Riviera Nayarit"
    ]
  },
  'snorkel-y-buceo-en-puerto-vallarta': {
    "slug": "snorkeling-diving-puerto-vallarta",
    "kicker": "Underwater in the bay",
    "title": "Snorkeling and diving in Puerto Vallarta: Los Arcos, the Marieta Islands and more",
    "description": "Where to snorkel and dive in Banderas Bay: Los Arcos, the Marieta Islands, Majahuitas and El Morro. Seasons, park rules and how to choose an operator.",
    "blocks": [
      {
        "p": [
          "Banderas Bay has a lot to see underwater: rock walls, coral reefs, rays, sea turtles and, in winter, the song of humpback whales. You don't need experience to snorkel; for diving there's everything from intro dives in calm water to deep dives for advanced divers.",
          "The two star spots are protected natural areas: Los Arcos de Mismaloya, south of the city, and the Marieta Islands, off Punta de Mita. Here's what to expect at each, when to go and what the rules are."
        ]
      },
      {
        "h": "Los Arcos de Mismaloya",
        "p": [
          "Los Arcos are five granite islets off Mismaloya, about 12 km (7 miles) south of the city. They've been protected since 1975 and have been a national marine park since 1984, now managed by CONANP, Mexico's protected areas agency. Right next to them is one of the deepest parts of the whole bay.",
          "It's the easiest snorkeling in Puerto Vallarta: a few minutes by boat from the beach at Mismaloya, and tours also come from the Los Muertos pier, plus paddleboard outings. You'll see parrotfish, angelfish, Moorish idols, moray eels, octopus and, with luck, rays and sea turtles; overhead, pelicans, boobies and cormorants.",
          "For divers there are sites for several levels, from shallow dives to the wall on the west side, which is for experienced divers only."
        ]
      },
      {
        "h": "Marieta Islands",
        "p": [
          "The Marieta Islands have been a national park since 2005 and are a biosphere reserve. They're about 6 km (4 miles) from Punta de Mita: about 15–20 minutes by boat from there, and about an hour from Marina Vallarta. They have coral reefs, lots of marine life and a huge bird colony; the world's largest breeding colony of brown boobies nests there, and you can also see blue-footed boobies.",
          "There are two kinds of visit: snorkeling around the islands without going ashore, or entry to Hidden Beach (Playa del Amor), which you reach by swimming through a tunnel. The beach has a daily cap and only permitted operators can go in, so confirm your tour includes it. To dive you need a current certification and a certified instructor."
        ]
      },
      {
        "h": "Majahuitas, Las Caletas and snorkeling from shore",
        "p": [
          "Majahuitas is a small cove between Quimixto and Yelapa, with clear and usually calm water. It's reachable only by boat, and many south-shore tours stop here to snorkel. It's great for beginners and for kids who can already swim.",
          "Las Caletas, also on the south shore, is where many intro dives happen: sheltered, shallow water that's good for a first dive with an instructor.",
          "If you'd rather skip the boat, you can snorkel from shore at Conchas Chinas at low tide and at Playa Colomitos when the sea is calm. Our beach guide explains how to get there."
        ]
      },
      {
        "h": "For experienced divers: El Morro and open water",
        "p": [
          "El Morro is a rock formation in open water near the Marieta Islands, with caves, tunnels and walls that drop to about 40 meters (130 feet). It's for divers with an advanced certification: there's often current, and it's one of the best places in the bay to see giant manta rays, big fish and schools.",
          "Operators also offer other open-water sites, like Los Anegados, with similar requirements. They're closer from Punta de Mita or La Cruz de Huanacaxtle than from Puerto Vallarta."
        ]
      },
      {
        "h": "When to go: seasons and visibility",
        "list": [
          "You can snorkel and dive year-round.",
          "Warmest water: about July to October, around 28–30 °C (82–86 °F). In winter and spring it drops to about 22–24 °C (72–75 °F), sometimes lower; a shorty wetsuit is welcome.",
          "Calmest seas: about November to May, the favorite season of many operators for the Marieta Islands.",
          "Visibility: it changes week to week with currents, plankton and rain. In the rainy season (about June to October) the rivers cloud the water near shore, though offshore it can be very clear. At Los Arcos it's usually about 6 to 15 meters (20 to 50 feet).",
          "June to November is hurricane season: if the Port Authority (Capitanía de Puerto) closes the port due to weather, no boats go out."
        ],
        "tip": "From December to March you can sometimes hear humpback whales singing underwater. Put your head in, stay still and listen."
      },
      {
        "h": "Rules in the protected areas",
        "list": [
          "In the Marieta Islands every tourism activity needs a CONANP permit: always go with an authorized operator.",
          "Ask whether your tour includes the park's conservation fee (in protected areas it's often paid with a CONANP wristband) or whether you pay it separately.",
          "Don't touch or stand on coral, don't feed the fish and don't take anything: no shells, no rocks, no animals.",
          "Use reef-safe sunscreen or, better, a rash guard; some operators ask you not to use lotions or sprays.",
          "In the Marieta Islands you can only go ashore on authorized beaches, alcohol isn't allowed inside the park, and you wear a life jacket whenever the guide asks.",
          "For scuba: a current certification and always with a certified instructor or guide."
        ]
      },
      {
        "h": "With an operator or on your own",
        "p": [
          "You can do Los Arcos almost on your own: take the bus to Mismaloya and hire a boat on the beach. Ask whether gear and life jackets are included, or bring your own mask. There are also snorkeling and paddleboard tours that leave from the city with everything included.",
          "You can't go to the Marieta Islands on your own: it's always with an authorized operator. Compare where it leaves from, how many people the boat carries and whether it includes Hidden Beach.",
          "For diving, choose a dive center with certified instructors, check the gear and be honest about your experience: deeper sites are assigned according to your certification."
        ],
        "tip": "After diving, wait about 12 to 18 hours before flying or heading up into the mountains (San Sebastián del Oeste or Mascota): altitude counts too."
      }
    ],
    "relatedTitle": "Snorkeling, diving and boat tours",
    "links": [
      "Marieta Islands",
      "Mismaloya",
      "Majahuitas",
      "Marieta Islands tour",
      "The best beaches in Puerto Vallarta",
      "Whale-watching season"
    ]
  },
  'jardin-botanico-de-vallarta': {
    "slug": "vallarta-botanical-garden",
    "kicker": "Orchids, jungle and a river south of the bay",
    "title": "Vallarta Botanical Garden: what to see and how to get there",
    "description": "Orchids, jungle trails and a swimmable river less than an hour from Puerto Vallarta. How to get there by bus, taxi or tour, and how long to stay.",
    "blocks": [
      {
        "p": [
          "Past Mismaloya and Boca de Tomatlán, Highway 200 leaves the ocean behind and climbs into the mountains toward El Tuito. At kilometer 24, among oaks and jungle, you'll find the Vallarta Botanical Garden (Jardín Botánico de Vallarta), one of the most peaceful and beautiful day trips you can take from Puerto Vallarta.",
          "It opened in 2005 in the municipality of Cabo Corrientes, about 400 meters (1,300 feet) above sea level. It runs on admission fees, memberships and visitor donations rather than government money, and it has earned its reputation: in 2022 the American Public Garden Association gave it its Garden of Excellence award, the first ever for a garden outside the United States.",
          "Don't expect a city park with mowed lawns. This is a garden set inside the Pacific tropical dry forest, with greenhouses, dirt trails and a clear-water river at the bottom."
        ]
      },
      {
        "h": "What you'll see",
        "list": [
          "Orchids: they're the stars. The orchid and native plant conservatory holds hundreds of species, many of them Mexican, and several are propagated in the garden's own lab. Something is in bloom almost any time of year.",
          "Themed greenhouses: cacti, begonias, tropical rhododendrons and jungle plants, each with its own collection.",
          "Native trees: collections of oaks and magnolias, two groups with a huge number of species in Mexico.",
          "Birds and butterflies: more than 230 bird species have been recorded in the garden, so bring binoculars or just walk slowly.",
          "The terrace at the Hacienda de Oro restaurant, with views of the valley and the mountains, a good spot for lunch or a coffee halfway through your visit."
        ]
      },
      {
        "h": "Trails and the river",
        "p": [
          "Beyond the landscaped gardens, trails head into the jungle and down to the Los Horcones River. Some are short and flat; others have climbs, rocks and roots, so wear closed-toe shoes.",
          "Down below, the river forms pools where people swim much of the year, at their own risk. In the rainy season it carries more water and current: if it looks high, just dip your feet.",
          "Trails sometimes close for rain or maintenance. Ask at the entrance which ones are open before you set off."
        ]
      },
      {
        "h": "How to get there",
        "list": [
          "By bus: buses to El Tuito leave from the Romantic Zone, at the corner of Carranza and Aguacate, about every half hour. The ride takes about 45 minutes; tell the driver you're getting off at the Jardín Botánico and you'll be dropped at the entrance. Bring cash, ideally exact change.",
          "Coming back: catch the bus to Puerto Vallarta on the other side of the highway, a short walk uphill from the entrance. It runs just as often, but it can be full.",
          "By taxi or ride-hailing app: you can get there by taxi or app, but getting an app ride back is hard. The garden can help you call a taxi; agree on the fare before you get in.",
          "By car: about 35 minutes from downtown on a winding road. The garden has parking.",
          "On a tour: there are tours with hotel pickup and admission included; some combine it with El Tuito. It's the easiest option if you'd rather not deal with buses."
        ]
      },
      {
        "h": "How long to stay and when to go",
        "p": [
          "Give it half a day. In about 3 to 4 hours you can see the conservatory and greenhouses, walk down to the river, take a dip and have an unhurried lunch. If you love plants or birds, it can easily fill a whole day.",
          "Arrive early: it's cooler and the birds are more active. From about December to April it's the dry season, the weather is milder and there are more visitors. From about July to October everything is green, the river runs full and afternoon rain is common.",
          "Outside high season it usually closes one day a week, so check the official website before you go."
        ],
        "tip": "Bring a swimsuit, a small towel, bug spray, sunscreen, water and shoes you don't mind getting muddy. Mosquitoes in the mountains are relentless, especially in the rainy season."
      },
      {
        "h": "Pair it with the south shore",
        "list": [
          "Boca de Tomatlán: the little village where the river meets the sea, on your way back. A good place for seafood or, if you go early, to catch a water taxi to Las Ánimas or Yelapa and save the garden for another day.",
          "Mismaloya: a beach facing Los Arcos, a few minutes from Boca, to end the afternoon with your feet in the water.",
          "Zip lines in the mountains: the area's canopy parks, such as Los Veranos, are in the same southern sierra and pair well with the garden for an adventure day.",
          "El Tuito: keep driving south to reach this town of red-and-white houses, known for its raicilla, cheeses and panela."
        ]
      }
    ],
    "relatedTitle": "Things to do on the south shore",
    "links": [
      "Boca de Tomatlán",
      "Mismaloya",
      "El Tuito",
      "How to get to Yelapa"
    ]
  },
  'tortugas-marinas-en-puerto-vallarta': {
    "slug": "sea-turtles-in-puerto-vallarta",
    "kicker": "About July to December",
    "title": "Sea turtles in Puerto Vallarta: season and hatchling releases",
    "description": "Which sea turtles nest in Banderas Bay, when the season runs, where to see a hatchling release and how to behave on the beach.",
    "blocks": [
      {
        "p": [
          "Every summer, at night, female sea turtles crawl out of the ocean to lay their eggs on the beaches of Banderas Bay. About 45 days later the hatchlings emerge and scramble toward the water. Watching dozens of baby turtles cross the sand at sunset is something you won't forget.",
          "It's also a fragile moment. Lights, dogs, crowds and egg poaching all put hatchlings at risk, which is why almost all the eggs are looked after in turtle camps. All sea turtles are protected in Mexico: since 1990 it has been illegal to capture them or take their eggs, and doing so is a federal crime."
        ]
      },
      {
        "h": "Which turtles come to the bay",
        "list": [
          "Olive ridley (golfina): by far the most common nester in Puerto Vallarta and the Riviera Nayarit. It's small, with a grayish-green shell, and most releases you'll see are of this species.",
          "Leatherback (laúd): the largest turtle in the world, with a leathery shell instead of scutes. Nests in the bay are rare.",
          "Hawksbill (carey) and East Pacific green turtle (prieta or negra): also recorded, but in very few nests."
        ]
      },
      {
        "h": "When the season runs",
        "p": [
          "Nesting runs roughly from June or July to November, and on the Riviera Nayarit some camps start patrolling as early as May. Since the eggs take about 45 days to hatch, releases run from about July to December, with a few late nests still hatching in January or February.",
          "Releases are almost always at sunset, when the sand has cooled and there are fewer birds around to snatch the hatchlings. It's the rainy season, hot and humid, so expect the occasional downpour and some mosquitoes."
        ]
      },
      {
        "h": "Where to see a release",
        "list": [
          "Campamento Tortuguero Boca de Tomates: on Boca de Tomates beach, next to the airport and near Marina Vallarta. Volunteers patrol the beach at night to rescue nests, and in season they hold releases open to the public, with a short talk. They run on donations.",
          "Nuevo Vallarta: its long beaches get plenty of nests, there's a turtle camp, and several hotels in the area hold releases with authorized camps. If you're staying there, ask at the front desk.",
          "Puerto Vallarta's beaches: from Playa de Oro to Conchas Chinas the beaches are patrolled in season, and some hotels in the Hotel Zone hold releases for their guests.",
          "San Pancho: Grupo Ecológico de la Costa Verde has been protecting turtles on the Riviera Nayarit for many years, with a volunteer program and environmental education.",
          "Mayto: if you're willing to go farther, on the Cabo Corrientes coast outside the bay, there's a camp that has been working since 2005, combining research with community work."
        ]
      },
      {
        "h": "How to join a release",
        "p": [
          "There's no fixed schedule: it all depends on when the nests hatch. The easiest way is to follow the camp's social media or ask at your hotel a few days ahead, then confirm the same day.",
          "Arrive 30 to 45 minutes before sunset to hear the briefing and get a good spot. Entry is usually free or by voluntary donation: if you can, give something, since it pays for patrols and supplies. It's a great outing with kids, especially from about age six.",
          "If you want to do more, several camps take volunteers for night patrols or hatchery work. Only registered, authorized people may handle turtles, so you'll need to sign up with them first."
        ],
        "tip": "If someone on a beach offers to let you hold or release turtles with no camp or identified staff around, pass: hatchlings should only be handled by permitted camps."
      },
      {
        "h": "Beach rules",
        "list": [
          "No white light or flash: it disorients the hatchlings and draws them away from the ocean. If you need light, make it red and point it at the ground.",
          "Don't touch the hatchlings or ask to hold them. Let them reach the water on their own, even if it takes a while.",
          "Don't put bug spray or sunscreen on your hands right before a release, and leave pets at home.",
          "Stay behind the line the staff marks and don't step on marked areas: there may be nests underneath.",
          "Don't smoke or leave trash on the sand.",
          "If you see a turtle laying eggs, don't disturb her: turn off your lights, move back about ten meters (30 feet) and alert the nearest turtle camp, the lifeguards or Profepa, Mexico's environmental enforcement agency."
        ]
      }
    ],
    "relatedTitle": "Tours and hotels near the nesting beaches",
    "links": [
      "Nuevo Vallarta",
      "San Pancho",
      "Puerto Vallarta with kids",
      "Whale-watching season"
    ]
  },
  'fiestas-y-eventos-de-puerto-vallarta': {
    "slug": "puerto-vallarta-festivals-and-events",
    "kicker": "Calendar",
    "title": "Puerto Vallarta festivals and events, month by month",
    "description": "Guadalupe pilgrimages, whales, Holy Week, Vallarta Pride, Fiestas de Mayo, Independence night, Day of the Dead and more: a year in Puerto Vallarta.",
    "blocks": [
      {
        "h": "A year full of reasons to go out",
        "p": [
          "In Puerto Vallarta there is almost always something to celebrate. Some festivals are religious and fill downtown with music and street snacks; others are about nature, like the arrival of the whales; and others are pure fun, like the food festivals or Pride in May.",
          "Here is the calendar that repeats every year. Dates are approximate because they shift a little from year to year: before you plan your trip, check the program on each event's official pages."
        ]
      },
      {
        "h": "December: Fiestas Guadalupanas",
        "p": [
          "From December 1 to 12, downtown throws its biggest party. Every afternoon, from about 5 p.m. until after 10 p.m., pilgrimages from neighborhoods, schools, businesses and trade groups walk along Calle Juárez to the Parroquia de Nuestra Señora de Guadalupe, the church with the crown on its tower. There are dancers in pre-Hispanic costume, banda music, mariachis and floats.",
          "Around the church and the main square, stalls sell tamales, atole, tostadas and duritos, plus crafts and flowers. On the night of the 11th into the 12th, people sing las mañanitas to the Virgin, and on the 12th comes the Peregrinación de los Favorecidos, the largest procession of all. In 2018 the state of Jalisco recognized these festivities as part of its intangible cultural heritage."
        ]
      },
      {
        "h": "December to April: whales, Lent and Holy Week",
        "p": [
          "Humpback whale season runs from about December to March. The whales come to Banderas Bay to mate and give birth, and whale-watching trips operate under a federal permit only during the official season, which usually closes in late March. January and February are good months to see them.",
          "Semana Santa (Holy Week) falls in March or April, depending on the year, and it's Mexican families' favorite vacation week: packed beaches, a lively atmosphere and hotels that sell out early. During those same weeks of Lent, thousands of pilgrims walk to Talpa de Allende, up in the sierra, to visit the Virgen del Rosario; it's one of the largest pilgrimages in Jalisco."
        ]
      },
      {
        "h": "May: the most festive month",
        "p": [
          "Vallarta Pride usually lasts a week in the second half of May, with a parade, concerts, cultural events and beach parties; the parade ends in the Zona Romántica and draws thousands of people from Mexico and abroad.",
          "Around the same time the Fiestas de Mayo kick off, the city's fair: regional Mexican concerts, carnival rides, crafts and traditional Jalisco food, from about mid-May to early June; in recent years it has been held at a venue next to the International Convention Center. May 31 is Puerto Vallarta's anniversary (it became a municipality in 1918), with events downtown.",
          "May also brings the Vallarta Azteca folk dance festival early in the month, and Restaurant Week, when dozens of restaurants around the bay offer fixed-price three-course menus, from about mid-May into June."
        ]
      },
      {
        "h": "September: Mexican night",
        "p": [
          "On the night of September 15, the mayor gives the Grito de Independencia from City Hall, facing the Plaza de Armas, at about 11 p.m. The Malecón fills with families, flags and street food, and there are usually fireworks. On the morning of the 16th there's a civic ceremony and a parade through downtown.",
          "It's low season and rainy season, so there are fewer tourists and more local flavor. Keep in mind that June through November is hurricane season in the Pacific: check the forecast before you travel."
        ]
      },
      {
        "h": "November: Day of the Dead, chefs and fishing",
        "p": [
          "From October 31 to November 2, the city sets up altars downtown and along the Malecón, there's a catrina parade and families visit the cemeteries. Puerto Vallarta is part of Jalisco's Festival de las Almas and has raised a giant catrina on the Malecón that held the Guinness record as the world's tallest.",
          "In mid-November comes the Festival Gourmet International, held every year since 1995: for about ten days, guest chefs from several countries cook special menus at restaurants in Puerto Vallarta and the Riviera Nayarit. The most popular dinners fill up, so book ahead.",
          "Around the same dates, the Puerto Vallarta Fishing Club holds its International Fishing Tournament, now nearly 70 editions old, in Marina Vallarta. Marlin and tuna are the star catches; even if you don't fish, watching the weigh-in at the dock is quite a show."
        ]
      },
      {
        "h": "The calendar at a glance",
        "list": [
          "January to March: humpback whales in the bay (season runs about December to March).",
          "March or April: Holy Week and pilgrimages to Talpa de Allende.",
          "May: Vallarta Pride, Fiestas de Mayo, Vallarta Azteca, Restaurant Week and the city's anniversary (May 31).",
          "September 15 and 16: Grito de Independencia and parade.",
          "October 31 to November 2: Day of the Dead.",
          "Mid-November: Festival Gourmet International and the International Fishing Tournament.",
          "December 1 to 12: Fiestas Guadalupanas."
        ]
      },
      {
        "tip": "For Holy Week, Vallarta Pride, the Independence long weekend and the year-end holidays, book your hotel weeks ahead. And during the Fiestas Guadalupanas downtown is closed to traffic in the afternoons and evenings: walk or take a taxi and park far away."
      }
    ],
    "relatedTitle": "Plan your trip",
    "links": [
      "Whale season",
      "Puerto Vallarta LGBTQ+",
      "When to go: weather by month",
      "Talpa de Allende",
      "Downtown and the Malecón",
      "Easter 2027",
      "Vallarta Pride 2027",
      "Restaurant Week 2027"
    ]
  },
  'raicilla-y-tequila': {
    "slug": "raicilla-and-tequila",
    "kicker": "Local spirits",
    "title": "Raicilla and tequila: the spirits of Puerto Vallarta and the sierra",
    "description": "What raicilla is, its denomination of origin, how it differs from tequila and mezcal, where it's made and how to taste it slowly. Adults only.",
    "blocks": [
      {
        "p": [
          "Everyone knows tequila, but in the coast and mountains around Puerto Vallarta there's another agave spirit with a long history: raicilla. For generations it was made in small family-run tabernas, almost in secret, and today it has its own denomination of origin.",
          "This guide is for adults only (the legal drinking age in Mexico is 18). The idea is to taste slowly, meet the people who make it and enjoy it without overdoing it."
        ]
      },
      {
        "h": "What raicilla is",
        "p": [
          "Raicilla is an agave spirit from the Sierra Occidental and the coast of Jalisco. It's made from several agave species, but never from tequila's blue agave. The most common are Agave maximiliana, Agave inaequidens, Agave angustifolia and Agave rhodacantha.",
          "On June 28, 2019, the declaration of its Denomination of Origin was published in Mexico's Diario Oficial de la Federación. Only spirit produced in 17 municipalities can be called raicilla: 16 in Jalisco, including Puerto Vallarta, Cabo Corrientes, Tomatlán, Mascota, San Sebastián del Oeste and Talpa de Allende, and one in Nayarit, Bahía de Banderas.",
          "And the name? Local lore says that in colonial times, when agave spirits were taxed or banned, producers called it \"raicilla\" (\"little root\") to throw off the authorities. It's a strong drink: by rule it runs from 35 to 55% alcohol, and many bottles go above 45%."
        ]
      },
      {
        "h": "Raicilla, tequila and mezcal: how they differ",
        "p": [
          "Broadly speaking, all three are agave spirits. The difference lies in which agave is used, where it's produced and how it's made, and each one has its own denomination of origin."
        ],
        "list": [
          "Tequila: made only from Agave tequilana Weber, blue variety. Its denomination of origin dates from 1974 and covers all of Jalisco plus some municipalities in Guanajuato, Michoacán, Nayarit and Tamaulipas. Most of it is made on an industrial scale.",
          "Mezcal: has had its own denomination of origin since 1994, with Oaxaca as its most famous state. It's made from many agaves, and the hearts are usually roasted in underground ovens, which gives it its smoky flavor.",
          "Raicilla: wild or cultivated agaves other than blue agave, small artisanal production, and flavors that range from herbal and green to fruity. It's usually less smoky than mezcal, though it depends on the producer."
        ]
      },
      {
        "h": "Coast and sierra",
        "p": [
          "The denomination recognizes two styles. Coastal raicilla (raicilla de costa), from places like Cabo Corrientes and Tomatlán, is usually made with Agave angustifolia and Agave rhodacantha; the hearts are roasted in underground ovens, and many tabernas distill in Filipino-style stills made from hollowed-out tree trunks.",
          "Mountain raicilla (raicilla de sierra), from Mascota, San Sebastián del Oeste and Talpa de Allende, mostly uses Agave maximiliana and Agave inaequidens, is roasted in above-ground ovens and distilled in copper stills. Besides the style, the label tells you the class: joven or blanco (unaged), glass-matured, reposado or añejo (wood-aged), and abocado, when other ingredients are added."
        ]
      },
      {
        "h": "Where it's made near Puerto Vallarta",
        "p": [
          "El Tuito, the seat of Cabo Corrientes, is about an hour south on Highway 200 and is coastal raicilla country; many tabernas are on remote ranches, so the easiest way to visit is with someone who knows the area.",
          "In the sierra, Mascota is home to the Consejo Mexicano Promotor de la Raicilla, which holds the International Raicilla Day Festival in late November. San Sebastián del Oeste and Talpa de Allende are also inside the denomination: ask for local raicilla at the shops in town.",
          "Without leaving the city, the Damajuana Raicilla Festival is usually held in March on Isla del Río Cuale, with tastings, cocktails and live music. And many restaurants and bars in Puerto Vallarta now carry raicilla on their menus."
        ]
      },
      {
        "h": "How to taste it slowly",
        "list": [
          "Serve it neat, at room temperature, in a small copita, a caballito or a jícara (gourd cup).",
          "Take small sips: smell it first, then let it open up in your mouth. It's not meant to be shot.",
          "Have water and something to eat with every glass.",
          "Buy sealed, labeled bottles from established shops or directly from the producer; avoid bulk spirits of unknown origin.",
          "If you're driving, don't drink. The roads in the sierra and along the coast are winding: whoever drives doesn't taste.",
          "We don't recommend it for minors, pregnant women or anyone taking medication that doesn't mix with alcohol."
        ]
      },
      {
        "h": "Tequila tastings in Puerto Vallarta",
        "p": [
          "If you'd rather start with something familiar, downtown has tasting rooms where a guide explains the differences between tequilas and pours several for you to compare; some also include mezcal and raicilla. Another option is a city tour that stops at a nearby distillery to see how agave is roasted and distilled.",
          "On the label, look for two things. \"100% de agave\" means all the sugar comes from blue agave; if it just says \"tequila,\" it may contain other sugars. Then the class: blanco is barely rested, reposado spends at least two months in oak barrels, añejo at least a year and extra añejo at least three."
        ]
      },
      {
        "tip": "If you head out to El Tuito or the mountain towns, buy your bottle and open it back at your hotel. That way you enjoy the drive, support the producer and nobody drives after drinking."
      }
    ],
    "relatedTitle": "Keep exploring",
    "links": [
      "El Tuito",
      "Mascota",
      "San Sebastián del Oeste",
      "Magical Towns of the sierra route",
      "Festivals and events of the year"
    ]
  },
  'san-valentin-en-puerto-vallarta': {
    slug: 'valentines-day-in-puerto-vallarta',
    kicker: 'February 12–14, 2027',
    title: 'Valentine’s Day in Puerto Vallarta 2027: plans for couples',
    description: 'February 14, 2027 is a Sunday. Dinner shows, sunset sailing, whales and where to stay in Puerto Vallarta for Valentine’s weekend.',
    blocks: [
      {
        p: [
          'In 2027 February 14 falls on a Sunday, and it isn’t a long weekend in Mexico: plan for Friday 12 to Sunday 14. It’s dry season, around 28 °C (82 °F) by day and 17 °C (63 °F) at night, and the humpback whales are still in the bay.',
          'It’s also winter high season. Book the hotel and Sunday’s dinner first; everything else fits around them.',
        ],
      },
      {
        h: 'Dinner shows that weekend',
        list: [
          'Marc Dupré at Mozzamare, Nuevo Nayarit, Sunday 14: doors at 5:30 pm, dinner at 7 pm and concert at 8 pm. Sold with dinner or as a concert-only ticket.',
          'LUDÕ, a dinner show: Friday 12 at 7 pm, Saturday 13 at 5 pm and 8:45 pm, and Sunday 14 at 7 pm.',
        ],
      },
      {
        h: 'Daytime plans for two',
        list: [
          'Go whale watching: the authorized season ends on March 23, and February is one of the best months. The sea is usually calmer in the morning.',
          'Sail at sunset. At that time of year the sun goes down just before 7 pm.',
          'Spend the day in Yelapa or Las Ánimas, beaches you reach by boat.',
          'Walk the Malecón from downtown to the Zona Romántica as the sun gets low.',
        ],
      },
      {
        h: 'A weekend, in order',
        list: [
          'Friday: arrive, stroll the Malecón and have dinner near the hotel.',
          'Saturday: whales in the morning, beach in the afternoon and a dinner show.',
          'Sunday: slow breakfast, beach or spa, sunset sail and dinner.',
        ],
      },
      {
        h: 'Where to stay',
        list: [
          'Zona Romántica: walk to the beach and to dinner. It’s the liveliest area at night.',
          'Downtown (Centro): cobbled streets, bay views and the Malecón a few steps away.',
          'Conchas Chinas and the south shore: quieter, with small beaches. You’ll need taxis.',
          'Nuevo Vallarta: large hotels on a long beach. The practical choice if you’re going to the Mozzamare concert.',
        ],
      },
      { tip: 'If you’re having dinner in Nuevo Nayarit and staying in Puerto Vallarta, arrange your ride back ahead of time: they’re different areas, and more people will be looking for a car that night.' },
    ],
    relatedTitle: 'Hotels for that weekend',
    links: ['Puerto Vallarta for couples', 'Whale season', 'Where to stay', 'Honeymoon'],
    faqs: [
      { q: 'Is February 14, 2027 a long weekend in Mexico?', a: 'No. It’s a Sunday and Monday 15 is a working day. February’s long weekend comes earlier, from January 30 to February 1.' },
      { q: 'Are there whales on Valentine’s Day?', a: 'Yes. The authorized whale-watching season in Banderas Bay runs from December 8, 2026 to March 23, 2027.' },
      { q: 'What’s the weather like in Puerto Vallarta in February?', a: 'Around 28 °C (82 °F) by day and 17 °C (63 °F) at night, with almost no rain. Bring a light layer for the evening, especially on a boat.' },
      { q: 'Is there a city event for Valentine’s Day?', a: 'As of December 29, 2026 we found none announced for 2027. If one comes up, we’ll add it here.' },
    ],
  },
  'semana-santa-en-puerto-vallarta': {
    slug: 'easter-week-in-puerto-vallarta',
    kicker: 'March 22 to April 4, 2027',
    title: 'Easter in Puerto Vallarta 2027: Semana Santa dates and beaches',
    description: 'Semana Santa and Easter 2027 dates in Puerto Vallarta: how busy it gets, which beaches to choose, the rules, processions and when to book.',
    blocks: [
      {
        p: [
          'In 2027 Semana Santa (Holy Week) runs from Monday, March 22 to Easter Sunday, March 28, and Easter week from March 29 to April 4. Mexican schools go back on Monday, April 5. The busiest days are usually Holy Thursday to Easter Sunday, March 25 to 28.',
          'For reference, in 2026 Puerto Vallarta reported hotel occupancy of 75 to 80% and Nuevo Nayarit around 92%. There’s room if you book ahead; small hotels and beachfront ones go first.',
        ],
      },
      {
        h: 'Which days to go',
        list: [
          'To see whales: arrive before Tuesday, March 23, the last day of the authorized season.',
          'To see the processions: Thursday 25 and Friday 26.',
          'For fewer people: Easter week, Monday to Thursday.',
        ],
      },
      {
        h: 'Which beach to choose',
        list: [
          'Los Muertos and Camarones: the most central, and the most crowded.',
          'Conchas Chinas and the south shore beaches: smaller, with little parking. Go early, by bus or taxi.',
          'Las Ánimas, Majahuitas and Yelapa: you get there by boat. Ask what time the last one returns before you board.',
          'Nuevo Vallarta and Bucerías: long stretches of sand with more room for families.',
          'Hidden Beach, in the Marieta Islands: only with an authorized operator and with a daily limit. It closes on Mondays and Tuesdays, so it won’t open on March 22 or 23.',
        ],
      },
      {
        h: 'Beach rules',
        p: ['The city steps up beach patrols every year; in 2026 it had 28 lifeguards on 23 beaches. The 2027 rules aren’t out yet. These have applied in other years:'],
        list: ['No camping or staying on the sand overnight.', 'No glass containers.', 'No campfires or grills.', 'No vehicles on the beach.', 'Follow the flags and the lifeguards.'],
      },
      {
        h: 'Stations of the Cross and processions',
        p: ['The 2027 program isn’t out. This is how it went in 2026, to give you an idea:'],
        list: [
          'Palm Sunday: procession at 7:30 pm from the lighthouse (Faro) to the Guadalupe church.',
          'Holy Thursday: mass at 7 pm at the Guadalupe church and a vigil until midnight.',
          'Good Friday: Stations of the Cross at 10 am in El Pitillal and on the Malecón, and at 11 am downtown. At 8 pm, the March of Silence.',
        ],
      },
      {
        h: 'If you’re driving',
        list: [
          'From Guadalajara, the best-known lines form at the Amado Nervo and Plan de Barrancas toll booths.',
          'Leave before dawn or midweek, and avoid driving back on Sunday, March 28 or April 4.',
          'Parking is hard downtown and in the Zona Romántica. Leave the car at the hotel and walk, or take a bus or taxi.',
        ],
      },
      { tip: 'Book your hotel and tours weeks ahead, and choose a rate you can cancel in case your plans change.' },
    ],
    relatedTitle: 'Hotels around the bay',
    links: ['The best beaches', 'Puerto Vallarta with kids', 'Where to stay', 'How to get here'],
    faqs: [
      { q: 'When is Semana Santa in 2027?', a: 'From Monday, March 22 to Sunday, March 28. Holy Thursday is March 25 and Good Friday is March 26. School holidays end on Friday, April 2 and classes resume on Monday, April 5.' },
      { q: 'Does Puerto Vallarta get very crowded at Easter?', a: 'Yes, especially from Thursday to Sunday and on the downtown beaches. In 2026 reported hotel occupancy was 75 to 80%.' },
      { q: 'Are there still whales at Easter?', a: 'In 2027, only at the start: the authorized season ends on Tuesday, March 23.' },
      { q: 'What’s the weather like during Semana Santa?', a: 'In late March it’s around 29 °C (84 °F) by day and 17 °C (63 °F) at night, with almost no rain.' },
      { q: 'Can you camp on the beaches in Puerto Vallarta?', a: 'In past years’ operations, camping and staying on the sand overnight have not been allowed. The 2027 rules aren’t published yet.' },
    ],
  },
  'vallarta-pride': {
    slug: 'vallarta-pride',
    kicker: 'May 2027, dates to be announced',
    title: 'Vallarta Pride 2027: what we know and how the week works',
    description: 'Vallarta Pride 2027 dates are not official yet. See the 2026 program, where the parade goes and which part of Puerto Vallarta to stay in.',
    blocks: [
      {
        p: [
          'Vallarta Pride is Puerto Vallarta’s LGBT+ pride week. It takes place every May, with a parade, street and beach activities, and parties at night. The 2026 edition was the 13th, from May 17 to 24.',
          'As of December 31, 2026 the organizer has not announced the 2027 dates. Other sites already list some, but they don’t agree with each other and none of them is official. We’ll add the dates here as soon as they’re out.',
        ],
      },
      {
        h: 'How the week went in 2026',
        list: [
          'Sunday 17: flag raising and march against homophobia.',
          'Monday 18: Pet Parade.',
          'Tuesday 19: art walk.',
          'Wednesday 20: Pink Dinner, the gala dinner.',
          'Thursday 21: afternoon parade and Block Party on Lázaro Cárdenas street.',
          'Friday 22: Drag Derby on Púlpito street.',
          'Saturday 23: games on the beach and a kermés (street fair) at Lázaro Cárdenas Park.',
          'Sunday 24: Rainbow Run on the Malecón.',
        ],
      },
      {
        h: 'The parade',
        p: [
          'In 2026 it was on Thursday at 4 pm. It set off from outside the stadium in the Hotel Zone and continued along the Malecón. Watching from the sidewalk is free.',
          'It’s best to get around on foot that day. Bring water and a hat: May days are around 30 °C (86 °F).',
        ],
      },
      {
        h: 'Where to stay',
        list: [
          'Zona Romántica: almost everything is within walking distance. It’s also the noisiest area at night.',
          'Downtown (Centro): a few minutes’ walk away and on the parade route.',
          'Conchas Chinas: quieter, to the south. You’ll need a taxi.',
          'Hotel Zone: beach hotels, close to where the 2026 parade started.',
        ],
      },
      { tip: 'If you buy flights before the dates are announced, look for a fare that allows changes. Same with the hotel: choose one you can cancel.' },
    ],
    relatedTitle: 'LGBT+ friendly places',
    links: ['LGBT+ Puerto Vallarta', 'Zona Romántica', 'Events calendar'],
    faqs: [
      { q: 'When is Vallarta Pride 2027?', a: 'There is no official date yet. It takes place in May; in 2026 it ran from May 17 to 24. Checked on December 31, 2026 at vallartapride.org.' },
      { q: 'How much does it cost?', a: 'The organizer says many activities are free. Dinners and parties at bars and clubs usually have their own ticket.' },
      { q: 'Where is the official schedule published?', a: 'At vallartapride.org and on Instagram, @vallartaprideofficial.' },
      { q: 'Are there LGBT+ events before May?', a: 'Yes. BeefDip is January 24–31 and FairyLand is March 11–14, 2027. Both are in our events calendar.' },
    ],
  },
  'restaurant-week-puerto-vallarta': {
    slug: 'puerto-vallarta-restaurant-week',
    kicker: 'May and June, dates to be announced',
    title: 'Puerto Vallarta Restaurant Week 2027: what we know',
    description: 'Restaurant Week 2027 dates have not been announced. How it works, what it cost in 2026, which restaurants took part and how to book.',
    blocks: [
      {
        p: [
          'During Restaurant Week, restaurants in Puerto Vallarta and the Riviera Nayarit offer a three-course menu at a set price. It’s a way to try several of the bay’s well-known kitchens for less. Vallarta Lifestyles magazine organizes it.',
          'In 2026 it ran from May 15 to June 10 with 51 restaurants. As of December 31, 2026 the 2027 dates have not been announced.',
        ],
      },
      {
        h: 'How it works',
        list: [
          'Each restaurant puts together a starter, main and dessert, with three choices for each course.',
          'In 2026 there were three prices per person, depending on the restaurant: 495, 575 and 690 pesos.',
          'Drinks and tip are not included.',
          'There’s no ticket or sign-up: you book directly with each restaurant.',
        ],
      },
      {
        h: 'Some of the 2026 restaurants',
        places: [
          { slug: 'cafe-des-artistes', name: 'Café des Artistes', text: 'French-Mexican fine dining downtown, open since 1990.' },
          { slug: 'trio-restaurante', name: 'Trio', text: 'Mediterranean cooking on three floors, a few blocks from the Malecón.' },
          { slug: 'barcelona-tapas', name: 'Barcelona Tapas', text: 'Tapas and paella on the hill above downtown, with bay views.' },
          { slug: 'daiquiri-dicks', name: 'Daiquiri Dick’s', text: 'On Los Muertos Beach, in the Zona Romántica.' },
          { slug: 'joe-jacks-fish-shack', name: 'Joe Jack’s Fish Shack', text: 'Fish and seafood on Basilio Badillo, with a terrace.' },
          { slug: 'raices-resto-bar', name: 'Raíces', text: 'Wood-fired cooking in an old house in the Zona Romántica.' },
          { slug: 'la-leche', name: 'La Leche', text: 'Chef-driven cooking in the Hotel Zone, with a menu that follows local produce.' },
          { slug: 'la-casa-by-thierry-blouet', name: 'La Casa by Thierry Blouet', text: 'French-Mexican cooking in Bucerías.' },
        ],
      },
      {
        h: 'How to choose',
        list: [
          'Compare the set menu with the regular one: it pays off most where dinner normally costs well above the set price.',
          'Book a few days ahead, especially for Friday and Saturday, and say you want the Restaurant Week menu.',
          'If you’re going to Bucerías or Nuevo Vallarta from Puerto Vallarta, count the taxi back too.',
        ],
      },
      { tip: 'The list of restaurants changes every year. The 2027 one will be at restaurantweekpv.com, with each menu.' },
    ],
    relatedTitle: 'More restaurants around the bay',
    links: ['Where to eat', 'Taco trail', 'Events calendar'],
    faqs: [
      { q: 'When is Restaurant Week 2027?', a: 'It hasn’t been announced yet. In 2026 it ran from May 15 to June 10. Checked on December 31, 2026 at restaurantweekpv.com.' },
      { q: 'How much is the menu?', a: 'In 2026 it was 495, 575 or 690 pesos per person, without drinks or tip. The 2027 prices have not been published.' },
      { q: 'Do I need a ticket?', a: 'No. You book directly with the restaurant and pay there.' },
      { q: 'Are there restaurants in Nayarit too?', a: 'Yes. In 2026 there were some on both sides of the bay, including Bucerías.' },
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
