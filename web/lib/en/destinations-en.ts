// English version of lib/destinations.ts, keyed by the same slug / region key. Same order as the source.
import type { RegionKey } from '../destinations';

export type DestinationEn = {
  name: string;
  tagline: string;
  intro: string[]; // same number of paragraphs as the source
  highlights: string[]; // same number of items, same order
  howToGet: string;
  distance: string;
  idealFor: string[]; // same number of items, same order
};

export const REGIONS_EN: Record<RegionKey, { name: string; blurb: string }> = {
  'puerto-vallarta': { name: 'Puerto Vallarta', blurb: 'The Malecón, the cobblestone streets of downtown and the beaches to the south.' },
  'nayarit-sur': { name: 'Southern Riviera Nayarit', blurb: 'Across the Ameca River: marinas, fishing villages and Punta de Mita.' },
  'nayarit-norte': { name: 'Northern Riviera Nayarit', blurb: 'Surf, towns with a bohemian soul and family-friendly beaches.' },
  lancha: { name: 'Boat-access only', blurb: 'Beaches and villages with no road, reached by sea or on foot.' },
  marietas: { name: 'Marieta Islands', blurb: 'A national park and biosphere reserve off Punta de Mita.' },
  sierra: { name: 'The Sierra', blurb: 'Pueblos Mágicos (Magic Towns) among the pines, high-altitude coffee and old mines.' },
};

export const DESTINATIONS_EN: Record<string, DestinationEn> = {
  // ── Puerto Vallarta ──
  centro: {
    name: 'Downtown & Malecón',
    tagline: 'The heart of Puerto Vallarta: the Malecón, sculptures and the crown atop the church.',
    intro: [
      'Puerto Vallarta’s historic downtown climbs from the sea toward the mountains along cobblestone streets lined with white houses and tile roofs. Down below runs the Malecón, the most famous seafront promenade on Mexico’s Pacific coast, with open-air sculptures and the sunset as a backdrop.',
      'This is where the city was born: it was founded in 1851 as Las Peñas de Santa María de Guadalupe and in 1918 took the name Puerto Vallarta, in honor of Ignacio L. Vallarta, governor of Jalisco. Up above, the crown of the Church of Our Lady of Guadalupe is the city’s postcard image. From December 1 to 12, pilgrimages fill the streets every evening on their way to the church.',
    ],
    highlights: [
      'Stroll the Malecón at sunset, from Los Arcos to Isla del Río Cuale',
      'Climb up to the Church of Guadalupe and the Cerro de La Cruz lookout',
      'Shop for Huichol crafts at the Mercado Municipal on the Cuale River',
      'Have dinner on a terrace overlooking the bay',
    ],
    howToGet: 'It’s about 20 minutes from the airport by taxi or Uber. The bus routes from the Hotel Zone end here.',
    distance: 'Everything starts here',
    idealFor: ['First-timers', 'Couples', 'No car needed'],
  },
  'zona-romantica': {
    name: 'Zona Romántica',
    tagline: 'Old Puerto Vallarta: Playa Los Muertos, cafés, galleries and nightlife.',
    intro: [
      'South of the Cuale River lies Puerto Vallarta’s oldest and liveliest neighborhood. Narrow streets packed with restaurants, galleries, bars and boutique hotels lead down to Playa Los Muertos and its sail-shaped pier.',
      'It’s also the center of LGBT+ life on the bay and one of the most walkable places on the whole coast: you can spend the entire day without a car.',
    ],
    highlights: [
      'Watch the sunset from the Los Muertos pier',
      'Catch the boat to Yelapa or Las Ánimas from the pier',
      'Wander the galleries and the mosaic kiosk in Parque Lázaro Cárdenas',
      'Have dinner and go out on Calle Olas Altas',
    ],
    howToGet: 'Walk from downtown across the Cuale River, or take a taxi from the airport in about 25 minutes.',
    distance: '10-min walk from the Malecón',
    idealFor: ['Couples', 'LGBT+', 'Nightlife'],
  },
  'marina-vallarta': {
    name: 'Marina Vallarta',
    tagline: 'Yachts, a golf course and the departure point for boat tours.',
    intro: [
      'Right next to the airport, Marina Vallarta is a quiet area of condos, large hotels and its own boardwalk around the marina, with restaurants facing the yachts and the lighthouse as a landmark.',
      'Many of the boat tours to the Marieta Islands, whale-watching trips and sportfishing outings leave from here.',
    ],
    highlights: [
      'Take a tour to the Marieta Islands or go whale watching',
      'Rent a yacht or sailboat to cruise the bay',
      'Have dinner on the marina boardwalk',
      'Play golf',
    ],
    howToGet: 'Five minutes from the airport. From downtown, 20 minutes by taxi or by bus along Avenida Francisco Medina Ascencio.',
    distance: '20 min from downtown',
    idealFor: ['Boat tours', 'Golf', 'Families'],
  },
  'zona-hotelera': {
    name: 'Hotel Zone',
    tagline: 'Beachfront hotels between the Marina and downtown.',
    intro: [
      'The stretch of beach between Marina Vallarta and downtown is home to the big hotels and many all-inclusives. It’s convenient: close to the airport, with shopping centers and direct buses to the Malecón.',
      'The beaches are wide open with moderate waves, good for walks at sunset.',
    ],
    highlights: [
      'Stay at a beachfront all-inclusive',
      'Ride the bus to the Malecón for just a few pesos',
      'Walk the beach at sunset',
    ],
    howToGet: '10–15 minutes from the airport by taxi. The buses along the avenue go downtown.',
    distance: '10–15 min from downtown',
    idealFor: ['All-inclusive', 'Families'],
  },
  mismaloya: {
    name: 'Mismaloya',
    tagline: 'Where “The Night of the Iguana” was filmed and the south coast begins.',
    intro: [
      'Mismaloya is a small cove south of Puerto Vallarta where John Huston filmed “The Night of the Iguana” in 1963, the movie that put Puerto Vallarta on the world map. Off the beach are Los Arcos, rock formations that are now a protected natural area and one of the best snorkeling spots on the bay.',
      'The river coming down from the mountains forms a small patch of jungle with restaurants, ziplines and outings.',
    ],
    highlights: [
      'Snorkel and kayak at Los Arcos',
      'Eat fresh fish on the beach',
      'Head up into the mountains to the zipline parks',
      'See the movie set',
    ],
    howToGet: 'By bus from the Zona Romántica (the “Mismaloya” or “Boca” routes) or by taxi south on Highway 200.',
    distance: '20 min south',
    idealFor: ['Snorkeling', 'Adventure', 'Families'],
  },
  'boca-de-tomatlan': {
    name: 'Boca de Tomatlán',
    tagline: 'The village where the road ends and the boats begin.',
    intro: [
      'Boca de Tomatlán is a fishing village at the mouth of a river, at the end of the south coast road. This is where the shared pangas leave for Las Ánimas, Quimixto, Majahuitas and Yelapa.',
      'It’s also the start of the coastal trail that takes you on foot, through jungle and coves, to Playa Colomitos and Las Ánimas.',
    ],
    highlights: [
      'Take the panga to Yelapa or Las Ánimas',
      'Hike the trail to Playa Colomitos',
      'Swim in the river pools',
    ],
    howToGet: 'On the “Boca” bus from the Zona Romántica or by taxi south on Highway 200.',
    distance: '30 min south',
    idealFor: ['Hiking', 'Hidden beaches'],
  },
  // ── Southern Riviera Nayarit ──
  'nuevo-vallarta': {
    name: 'Nuevo Vallarta',
    tagline: 'Long beaches, resorts and canals just across the line into Nayarit.',
    intro: [
      'Nuevo Vallarta is the first destination after crossing the Ameca River into Nayarit: long stretches of flat, calm beach, all-inclusive resorts, golf courses and a marina with canals.',
      'It’s the favorite base for families, thanks to its wide-open beaches, huge pools and how close it is to the airport.',
    ],
    highlights: [
      'Stay at an all-inclusive with the kids',
      'Release baby turtles in season',
      'Head out from the marina to see whales or visit the Marieta Islands',
      'Play golf',
    ],
    howToGet: '15 minutes from the airport, heading north on Highway 200.',
    distance: '25 min north',
    idealFor: ['Families', 'All-inclusive', 'Golf'],
  },
  bucerias: {
    name: 'Bucerías',
    tagline: 'A fishing village with a long beach, seafood and galleries.',
    intro: [
      'Bucerías keeps its small-town pace: cobblestone streets, a long beach with gentle waves, seafood palapas and a plaza that comes alive in the afternoon.',
      'It’s known for its seafood restaurants, afternoon kitesurfing when the wind picks up, and an art scene of galleries and artisans.',
    ],
    highlights: [
      'Eat seafood with your feet in the sand',
      'Watch or learn kitesurfing in the afternoon',
      'Browse the crafts market and the galleries',
    ],
    howToGet: 'By bus from Puerto Vallarta (the Punta de Mita or Bucerías routes) or by car on Highway 200.',
    distance: '35 min north',
    idealFor: ['Seafood', 'Kitesurfing', 'Laid-back town'],
  },
  'la-cruz-de-huanacaxtle': {
    name: 'La Cruz de Huanacaxtle',
    tagline: 'A marina, a Sunday market and fish fresh from the sea.',
    intro: [
      'La Cruz is a small town built around one of the largest marinas on the coast. In the morning the pangas come in with the catch of the day, which is sold right on the dock.',
      'On Sundays the harbor market brings together local producers, artisans and food.',
    ],
    highlights: [
      'Go to the Sunday market at the marina',
      'Buy fresh fish right on the dock',
      'Go fishing or whale watching',
    ],
    howToGet: 'By bus from Puerto Vallarta toward Punta de Mita, or by car on Highway 200.',
    distance: '40 min north',
    idealFor: ['Fishing', 'Markets'],
  },
  'punta-de-mita': {
    name: 'Punta de Mita',
    tagline: 'The northern tip of the bay: surf, luxury and the gateway to the Marietas.',
    intro: [
      'Punta de Mita closes off the bay to the north. It has some of the most exclusive hotels in Mexico, but also a town with a public beach, seafood restaurants and surf schools.',
      'Its pier is the closest departure point for boats to the Marieta Islands, about 15 to 20 minutes away by sea.',
    ],
    highlights: [
      'Take the boat to the Marieta Islands',
      'Surf the waves off the point',
      'Eat seafood at Playa El Anclote',
      'Visit Playa Litibú',
    ],
    howToGet: 'By car on the road to Punta de Mita, or on a direct bus from Puerto Vallarta.',
    distance: '50–60 min north',
    idealFor: ['Surfing', 'Luxury', 'Marieta Islands'],
  },
  // ── Northern Riviera Nayarit ──
  sayulita: {
    name: 'Sayulita',
    tagline: 'A Pueblo Mágico (Magic Town) of surf, papel picado and evenings on the plaza.',
    intro: [
      'Sayulita went from fishing village to one of the most sought-after spots on the Pacific coast, and it has been a Pueblo Mágico (Magic Town) since 2015. It has a friendly wave for learning to surf, streets strung with papel picado, design shops and a plaza that fills up at night.',
      'If you’re looking for some calm, walk to Playa de los Muertos (the one by the cemetery) or to Playa Carricitos, to the north.',
    ],
    highlights: [
      'Take your first surf lesson',
      'Walk to Playa de los Muertos through the cemetery',
      'Shop for local design and Huichol art',
      'Have dinner on the plaza',
    ],
    howToGet: 'By car on Highway 200 toward Tepic, or by bus from Puerto Vallarta (it leaves from the bus station and from the airport area).',
    distance: '50–60 min north',
    idealFor: ['Surfing', 'Bohemian vibe', 'Friends'],
  },
  'san-pancho': {
    name: 'San Pancho',
    tagline: 'San Francisco: the laid-back version of Sayulita.',
    intro: [
      'San Francisco, which everyone calls San Pancho, is Sayulita’s quiet neighbor: a wide golden-sand beach, a leafy town with chef-driven restaurants and a yoga-and-bicycles vibe.',
      'The surf is strong, so it’s more for walking and watching the sunset than for swimming.',
    ],
    highlights: [
      'Watch the sunset from the beach',
      'Take a yoga class by the sea',
      'Get around town by bike',
      'Have dinner at the restaurants on the main avenue',
    ],
    howToGet: 'About 10 minutes north of Sayulita on Highway 200.',
    distance: '1 hr north',
    idealFor: ['Relaxing', 'Yoga', 'Couples'],
  },
  'lo-de-marcos': {
    name: 'Lo de Marcos',
    tagline: 'A family beach town of bungalows and unhurried weekends.',
    intro: [
      'Lo de Marcos is a small town with a long, quiet beach, bungalows and vacation rentals. It’s the weekend getaway for many families from Nayarit and Jalisco.',
      'Nearby are Playa Los Venados and Playa Miramar, which are more secluded.',
    ],
    highlights: [
      'Spend the day at the beach with the family',
      'Seek out the coves at Los Venados',
      'Rent a bungalow with a kitchen',
    ],
    howToGet: 'About 20 minutes north of San Pancho on Highway 200.',
    distance: '1 hr 15 min north',
    idealFor: ['Families', 'Budget'],
  },
  guayabitos: {
    name: 'Rincón de Guayabitos',
    tagline: 'The calm-water beach Mexican families love most.',
    intro: [
      'Rincón de Guayabitos sits on a sheltered bay with calm, mild waters, ideal for kids. It has hotels and bungalows at every price point and a long tradition of family vacations.',
      'Just off the beach is Isla del Coral, which you can reach by boat to go snorkeling.',
    ],
    highlights: [
      'Swim with the kids in calm water',
      'Take a boat to Isla del Coral',
      'Eat seafood on the beach',
    ],
    howToGet: 'On Highway 200 toward Tepic, past La Peñita.',
    distance: '1 hr 30 min north',
    idealFor: ['Families', 'With kids', 'Budget'],
  },
  // ── Boat-access only ──
  yelapa: {
    name: 'Yelapa',
    tagline: 'A village with no road, plus a waterfall, a beach and coconut pie.',
    intro: [
      'Yelapa is a village in a cove on the south side of the bay that cars can’t reach: you get there by boat. It has a crescent-shaped beach, a river that flows into the sea and a waterfall you reach by walking up between the houses.',
      'Come ready for the pie they sell on the beach: coconut, pecan and lime.',
    ],
    highlights: [
      'Walk to the village waterfall',
      'Try the pie sold on the beach',
      'Stay the night in a cabin',
      'Go paddleboarding in the cove',
    ],
    howToGet: 'By shared panga from Boca de Tomatlán (about 30–45 minutes) or from the Los Muertos pier (about 45–60 minutes).',
    distance: '45–60 min by boat',
    idealFor: ['Unplugging', 'Adventure', 'Couples'],
  },
  'las-animas': {
    name: 'Las Ánimas',
    tagline: 'A light-sand beach with palapas, reached on foot or by panga.',
    intro: [
      'Playa Las Ánimas is the closest of the south coast’s roadless beaches. It has light sand, calm water and palapa restaurants with beach loungers.',
      'You can walk there on the coastal trail from Boca de Tomatlán, passing Playa Colomitos along the way.',
    ],
    highlights: [
      'Hike the trail from Boca by way of Colomitos',
      'Eat fish at a palapa',
      'Paddleboarding, kayaking and snorkeling',
    ],
    howToGet: 'By panga from Boca de Tomatlán (about 15 minutes) or on foot along the coastal trail (about 2 hours).',
    distance: '15 min by boat from Boca',
    idealFor: ['Hiking', 'Quiet beach'],
  },
  quimixto: {
    name: 'Quimixto',
    tagline: 'A village beach and a waterfall you can ride up to on horseback.',
    intro: [
      'Quimixto is a small village on the south coast with no road access, famous for its waterfall in the jungle. From the beach you head up on foot or on horseback, following the river.',
    ],
    highlights: [
      'Ride up to the waterfall on horseback',
      'Swim in the pool below the falls',
      'Eat at the village palapas',
    ],
    howToGet: 'By panga from Boca de Tomatlán or on a tour from Puerto Vallarta.',
    distance: '30 min by boat from Boca',
    idealFor: ['Nature', 'Families'],
  },
  majahuitas: {
    name: 'Majahuitas',
    tagline: 'A turquoise-water cove for snorkeling, between Quimixto and Yelapa.',
    intro: [
      'Majahuitas is a small clear-water cove surrounded by jungle, between Quimixto and Yelapa. It’s a stop on many snorkeling tours and south coast day trips.',
    ],
    highlights: [
      'Snorkel among the rocks',
      'A beach day on a tour',
      'Spot pelicans and seabirds',
    ],
    howToGet: 'On a day tour from Puerto Vallarta or by private panga from Boca de Tomatlán.',
    distance: '40 min by boat from Boca',
    idealFor: ['Snorkeling', 'Day trip'],
  },
  // ── Marieta Islands ──
  'islas-marietas': {
    name: 'Marieta Islands',
    tagline: 'Hidden Beach, seabirds and snorkeling in a national park.',
    intro: [
      'The Marieta Islands are an uninhabited archipelago off Punta de Mita, a national park since 2005 and a UNESCO biosphere reserve. They’re a refuge for the blue-footed booby and home to reefs where you can snorkel.',
      'Their postcard image is Hidden Beach (Playa Escondida, also called Playa del Amor), a beach inside a crater that you reach by swimming through a tunnel. Access has a limited daily capacity and visits are only allowed with authorized operators: check with your tour whether entry is included.',
    ],
    highlights: [
      'Swim into Hidden Beach (limited capacity)',
      'See blue-footed boobies',
      'Snorkel the reefs',
      'Spot whales on the way (December to March)',
    ],
    howToGet: 'Only on a tour or an authorized boat. From Punta de Mita the ride takes about 15–20 minutes; from Marina Vallarta or Nuevo Vallarta, around an hour.',
    distance: '15 min by boat from Punta de Mita',
    idealFor: ['Snorkeling', 'Nature', 'Day trip'],
  },
  // ── The Sierra ──
  'san-sebastian-del-oeste': {
    name: 'San Sebastián del Oeste',
    tagline: 'A mining-era Pueblo Mágico (Magic Town) among the pines, nearly 1,500 meters up.',
    intro: [
      'San Sebastián del Oeste was a silver-mining town in colonial times and today it’s a Pueblo Mágico (Magic Town). Its cobblestone streets, grand old houses, haciendas and high-altitude coffee farms are surrounded by pine and oak forest.',
      'The weather is cool year-round: bring a sweater even if it’s hot on the coast. On clear days you can see all the way to the bay from Cerro de la Bufa.',
    ],
    highlights: [
      'Drink high-altitude coffee from the local farms',
      'Visit a hacienda and an old mine',
      'Head up to Cerro de la Bufa',
      'Try the raicilla from the Sierra',
    ],
    howToGet: 'By car on the road to Mascota (about 2 hours) or on a day tour from Puerto Vallarta.',
    distance: '1 hr 30 min–2 hrs into the mountains',
    idealFor: ['Pueblos Mágicos', 'Cool weather', 'Day trip'],
  },
  mascota: {
    name: 'Mascota',
    tagline: 'A Pueblo Mágico (Magic Town) in a green valley, with a church that was never finished.',
    intro: [
      'Mascota is a Pueblo Mágico (Magic Town) in a valley ringed by mountains, with adobe houses, a cantera-stone parish church and the ruins of the Templo de la Preciosa Sangre, which was never finished and is now a garden.',
      'All around are reservoirs, the Mascota River with its basalt columns, and the feel of a cattle-ranching and coffee-growing town.',
    ],
    highlights: [
      'Stroll through the ruins of the Templo de la Preciosa Sangre',
      'Visit the Mascota River and its basalt columns',
      'Eat on the main square',
    ],
    howToGet: 'By car on the Puerto Vallarta–Mascota road, passing through San Sebastián del Oeste.',
    distance: '2 hrs 30 min into the mountains',
    idealFor: ['Pueblos Mágicos', 'Nature'],
  },
  'talpa-de-allende': {
    name: 'Talpa de Allende',
    tagline: 'A Pueblo Mágico (Magic Town) of pilgrimage to the Virgin of the Rosary.',
    intro: [
      'Talpa de Allende is one of the most visited shrines in Mexico: thousands of pilgrims come every year to the basilica of Nuestra Señora del Rosario de Talpa, especially during Holy Week and its patron saint festivities.',
      'It’s a Pueblo Mágico (Magic Town), famous for its chicle sweets and fruit candies.',
    ],
    highlights: [
      'Visit the basilica of the Virgin of the Rosary',
      'Buy chicle sweets',
      'Climb up to the Cruz de Romero lookout',
    ],
    howToGet: 'By car via Mascota, about 40 minutes farther on.',
    distance: '3 hrs into the mountains',
    idealFor: ['Pueblos Mágicos', 'Religious tourism'],
  },
  'el-tuito': {
    name: 'El Tuito',
    tagline: 'A town of raicilla and cheese on the way to the south coast.',
    intro: [
      'El Tuito is the municipal seat of Cabo Corrientes, a quiet town of red-and-white houses on the way to Jalisco’s south coast. It’s a must-stop to try raicilla, the region’s agave spirit, and to buy cheese and panela.',
      'From here, roads lead out to remote beaches like Mayto and Tehuamixtle.',
    ],
    highlights: [
      'Try raicilla from local producers',
      'Buy the region’s cheese and bread',
      'Continue on to the beaches of Mayto and Tehuamixtle',
    ],
    howToGet: 'By car south on Highway 200, past Boca de Tomatlán and the Botanical Garden.',
    distance: '50 min south',
    idealFor: ['Raicilla', 'Road trip'],
  },
};
