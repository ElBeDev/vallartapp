// Destinos de la Bahía de Banderas (docs/web/plan-de-la-web.md, "Estructura del sitio"). Es contenido
// editorial: no está en la base. Los lugares de cada destino sí salen de la base, por la zona
// (`neighborhood`) que se mapea en lib/data.ts. Los tiempos de traslado son aproximados y se cuentan
// desde el centro de Puerto Vallarta.

import type { Lang } from './i18n';
import { DESTINATIONS_EN, REGIONS_EN } from './en/destinations-en';
import type { PhotoKey } from './photos';

export type RegionKey = 'puerto-vallarta' | 'nayarit-sur' | 'nayarit-norte' | 'lancha' | 'marietas' | 'sierra';

export const REGIONS: { key: RegionKey; name: string; blurb: string }[] = [
  { key: 'puerto-vallarta', name: 'Puerto Vallarta', blurb: 'El malecón, el centro de calles empedradas y las playas del sur.' },
  { key: 'nayarit-sur', name: 'Riviera Nayarit sur', blurb: 'Del otro lado del río Ameca: marinas, pueblos de pescadores y Punta de Mita.' },
  { key: 'nayarit-norte', name: 'Riviera Nayarit norte', blurb: 'Surf, pueblos con alma bohemia y playas familiares.' },
  { key: 'lancha', name: 'Solo en lancha', blurb: 'Playas y pueblos sin carretera, a los que se llega por mar o a pie.' },
  { key: 'marietas', name: 'Islas Marietas', blurb: 'Parque nacional y reserva de la biosfera frente a Punta de Mita.' },
  { key: 'sierra', name: 'Sierra', blurb: 'Pueblos Mágicos entre pinos, café de altura y minas antiguas.' },
];

export type Destination = {
  slug: string;
  name: string;
  region: RegionKey;
  photo: PhotoKey;
  /** Frase corta para tarjetas. */
  tagline: string;
  /** Párrafos de la introducción. */
  intro: string[];
  /** Qué hacer ahí, en frases cortas. */
  highlights: string[];
  howToGet: string;
  /** Tiempo aproximado desde el centro de Puerto Vallarta. */
  distance: string;
  lat: number;
  lng: number;
  /** Ideal para… (etiquetas cortas). */
  idealFor: string[];
};

export const DESTINATIONS: Destination[] = [
  // ── Puerto Vallarta ──
  {
    slug: 'centro',
    name: 'Centro y Malecón',
    region: 'puerto-vallarta',
    photo: 'templo-de-guadalupe',
    tagline: 'El corazón de Puerto Vallarta: malecón, esculturas y la corona del templo.',
    intro: [
      'El centro histórico de Puerto Vallarta sube del mar hacia la sierra en calles empedradas con casas blancas y techos de teja. Abajo corre el malecón, el paseo frente al mar más famoso del Pacífico mexicano, con esculturas al aire libre y el atardecer de fondo.',
      'Aquí nació la ciudad: en 1851 se fundó como Las Peñas de Santa María de Guadalupe y en 1918 tomó el nombre de Puerto Vallarta, en honor a Ignacio L. Vallarta, gobernador de Jalisco. Arriba, la corona del Templo de Nuestra Señora de Guadalupe es la postal de la ciudad. Del 1 al 12 de diciembre las peregrinaciones llenan las calles cada tarde rumbo al templo.',
    ],
    highlights: [
      'Caminar el malecón al atardecer, de Los Arcos a la Isla del Río Cuale',
      'Subir al Templo de Guadalupe y al mirador del Cerro de La Cruz',
      'Comprar artesanía huichol en el Mercado Municipal del río Cuale',
      'Cenar en una terraza con vista a la bahía',
    ],
    howToGet: 'Está a unos 20 minutos del aeropuerto en taxi o Uber. Las rutas de camión de la Zona Hotelera terminan aquí.',
    distance: 'Aquí empieza todo',
    lat: 20.6105,
    lng: -105.2331,
    idealFor: ['Primera vez', 'En pareja', 'Sin auto'],
  },
  {
    slug: 'zona-romantica',
    name: 'Zona Romántica',
    region: 'puerto-vallarta',
    photo: 'zona-romantica',
    tagline: 'El Puerto Vallarta viejo: Playa Los Muertos, cafés, galerías y vida nocturna.',
    intro: [
      'Al sur del río Cuale está el barrio más antiguo y con más ambiente de Puerto Vallarta. Calles angostas llenas de restaurantes, galerías, bares y hoteles boutique que terminan en Playa Los Muertos y su muelle en forma de vela.',
      'Es también el centro de la vida LGBT+ de la bahía y uno de los lugares más caminables de toda la costa: se puede pasar el día entero sin auto.',
    ],
    highlights: [
      'Ver el atardecer desde el muelle de Los Muertos',
      'Tomar la lancha a Yelapa o Las Ánimas desde el muelle',
      'Recorrer las galerías y el kiosco de mosaico del parque Lázaro Cárdenas',
      'Cenar y salir por la calle Olas Altas',
    ],
    howToGet: 'Caminando desde el centro cruzando el río Cuale, o en taxi desde el aeropuerto en unos 25 minutos.',
    distance: '10 min caminando del malecón',
    lat: 20.6008,
    lng: -105.2364,
    idealFor: ['En pareja', 'LGBT+', 'Vida nocturna'],
  },
  {
    slug: 'marina-vallarta',
    name: 'Marina Vallarta',
    region: 'puerto-vallarta',
    photo: 'marina-vallarta',
    tagline: 'Yates, campo de golf y el punto de salida de los tours en barco.',
    intro: [
      'Junto al aeropuerto, Marina Vallarta es una zona tranquila de condominios, hoteles grandes y un malecón propio alrededor de la marina, con restaurantes frente a los yates y el faro como referencia.',
      'De aquí salen muchos de los tours en barco a las Islas Marietas, de avistamiento de ballenas y de pesca deportiva.',
    ],
    highlights: ['Salir en tour a las Islas Marietas o a ver ballenas', 'Rentar un yate o velero por la bahía', 'Cenar en el malecón de la marina', 'Jugar golf'],
    howToGet: 'A 5 minutos del aeropuerto. Del centro, 20 minutos en taxi o en camión por la avenida Francisco Medina Ascencio.',
    distance: '20 min del centro',
    lat: 20.6655,
    lng: -105.2528,
    idealFor: ['Tours en barco', 'Golf', 'Familias'],
  },
  {
    slug: 'zona-hotelera',
    name: 'Zona Hotelera',
    region: 'puerto-vallarta',
    photo: 'bahia-de-banderas',
    tagline: 'Hoteles frente al mar entre la Marina y el centro.',
    intro: [
      'La franja de playa entre Marina Vallarta y el centro concentra los hoteles grandes y muchos todo incluido. Es práctica: cerca del aeropuerto, con plazas comerciales y camión directo al malecón.',
      'Las playas son abiertas y de oleaje moderado, buenas para caminar al atardecer.',
    ],
    highlights: ['Hospedarte en un todo incluido frente al mar', 'Ir al malecón en camión por unos cuantos pesos', 'Caminar la playa al atardecer'],
    howToGet: 'A 10–15 minutos del aeropuerto en taxi. Los camiones de la avenida llevan al centro.',
    distance: '10–15 min del centro',
    lat: 20.6382,
    lng: -105.2367,
    idealFor: ['Todo incluido', 'Familias'],
  },
  {
    slug: 'mismaloya',
    name: 'Mismaloya',
    region: 'puerto-vallarta',
    photo: 'mismaloya',
    tagline: 'Donde se filmó "La noche de la iguana" y empieza la costa sur.',
    intro: [
      'Mismaloya es una pequeña ensenada al sur de Puerto Vallarta donde John Huston filmó "La noche de la iguana" en 1963, la película que puso a Puerto Vallarta en el mapa del mundo. Frente a la playa están Los Arcos, formaciones de roca que hoy son área natural protegida y uno de los mejores puntos de snorkel de la bahía.',
      'El río que baja de la sierra forma una pequeña selva con restaurantes, tirolesas y paseos.',
    ],
    highlights: ['Snorkel y kayak en Los Arcos', 'Comer pescado en la playa', 'Subir a la sierra a los parques de tirolesa', 'Ver el set de la película'],
    howToGet: 'En camión desde la Zona Romántica (rutas "Mismaloya" o "Boca") o en taxi por la carretera 200 al sur.',
    distance: '20 min al sur',
    lat: 20.5313,
    lng: -105.2918,
    idealFor: ['Snorkel', 'Aventura', 'Familias'],
  },
  {
    slug: 'boca-de-tomatlan',
    name: 'Boca de Tomatlán',
    region: 'puerto-vallarta',
    photo: 'boca-de-tomatlan',
    tagline: 'El pueblo donde termina la carretera y empiezan las lanchas.',
    intro: [
      'Boca de Tomatlán es un pueblo de pescadores en la desembocadura de un río, al final de la carretera de la costa sur. Aquí salen las pangas colectivas a Las Ánimas, Quimixto, Majahuitas y Yelapa.',
      'También empieza el sendero costero que lleva a pie, entre selva y calas, hasta Playa Colomitos y Las Ánimas.',
    ],
    highlights: ['Tomar la panga a Yelapa o Las Ánimas', 'Caminar el sendero a Playa Colomitos', 'Nadar en las pozas del río'],
    howToGet: 'En camión "Boca" desde la Zona Romántica o en taxi por la carretera 200 al sur.',
    distance: '30 min al sur',
    lat: 20.5105,
    lng: -105.3156,
    idealFor: ['Caminatas', 'Playas escondidas'],
  },
  // ── Riviera Nayarit sur ──
  {
    slug: 'nuevo-vallarta',
    name: 'Nuevo Vallarta',
    region: 'nayarit-sur',
    photo: 'nuevo-vallarta',
    tagline: 'Playas largas, resorts y canales justo al cruzar a Nayarit.',
    intro: [
      'Nuevo Vallarta es el primer destino al cruzar el río Ameca hacia Nayarit: kilómetros de playa plana y tranquila, resorts todo incluido, campos de golf y una marina con canales.',
      'Es la base favorita de las familias por sus playas abiertas, albercas enormes y la cercanía al aeropuerto.',
    ],
    highlights: ['Hospedarte en un todo incluido con niños', 'Liberar tortugas en temporada', 'Salir de la marina a ver ballenas o a las Islas Marietas', 'Jugar golf'],
    howToGet: 'A 15 minutos del aeropuerto por la carretera 200 hacia el norte.',
    distance: '25 min al norte',
    lat: 20.699,
    lng: -105.296,
    idealFor: ['Familias', 'Todo incluido', 'Golf'],
  },
  {
    slug: 'bucerias',
    name: 'Bucerías',
    region: 'nayarit-sur',
    photo: 'bucerias',
    tagline: 'Pueblo de pescadores con playa larga, mariscos y galerías.',
    intro: [
      'Bucerías conserva el ritmo de pueblo: calles empedradas, una playa larga de oleaje suave, palapas de mariscos y una plaza que se anima en la tarde.',
      'Es famoso por sus restaurantes de pescado, el kitesurf de la tarde cuando sopla el viento y una escena de galerías y artesanos.',
    ],
    highlights: ['Comer mariscos con los pies en la arena', 'Ver o aprender kitesurf en la tarde', 'Pasear por el mercado de artesanías y las galerías'],
    howToGet: 'En camión desde Puerto Vallarta (rutas a Punta de Mita o Bucerías) o en auto por la carretera 200.',
    distance: '35 min al norte',
    lat: 20.756,
    lng: -105.334,
    idealFor: ['Mariscos', 'Kitesurf', 'Pueblo tranquilo'],
  },
  {
    slug: 'la-cruz-de-huanacaxtle',
    name: 'La Cruz de Huanacaxtle',
    region: 'nayarit-sur',
    photo: 'la-cruz-de-huanacaxtle',
    tagline: 'Marina, mercado de domingo y pescado recién salido del mar.',
    intro: [
      'La Cruz es un pueblo pequeño alrededor de una de las marinas más grandes de la costa. Por la mañana llegan las pangas con el pescado del día y se vende directo en el muelle.',
      'Los domingos el mercado del puerto junta productores, artesanos y comida.',
    ],
    highlights: ['Ir al mercado del domingo en la marina', 'Comprar pescado fresco en el muelle', 'Salir a pescar o a ver ballenas'],
    howToGet: 'En camión desde Puerto Vallarta hacia Punta de Mita o en auto por la carretera 200.',
    distance: '40 min al norte',
    lat: 20.747,
    lng: -105.38,
    idealFor: ['Pesca', 'Mercados'],
  },
  {
    slug: 'punta-de-mita',
    name: 'Punta de Mita',
    region: 'nayarit-sur',
    photo: 'punta-de-mita',
    tagline: 'La punta norte de la bahía: surf, lujo y la puerta a las Marietas.',
    intro: [
      'Punta de Mita cierra la bahía por el norte. Tiene algunos de los hoteles más exclusivos de México, pero también un pueblo con playa pública, restaurantes de mariscos y escuelas de surf.',
      'Desde su muelle salen las lanchas más cercanas a las Islas Marietas, a unos 15 o 20 minutos de navegación.',
    ],
    highlights: ['Tomar la lancha a las Islas Marietas', 'Surfear en las olas de la punta', 'Comer mariscos en Playa El Anclote', 'Visitar Playa Litibú'],
    howToGet: 'En auto por la carretera a Punta de Mita, o en camión directo desde Puerto Vallarta.',
    distance: '50–60 min al norte',
    lat: 20.771,
    lng: -105.516,
    idealFor: ['Surf', 'Lujo', 'Islas Marietas'],
  },
  // ── Riviera Nayarit norte ──
  {
    slug: 'sayulita',
    name: 'Sayulita',
    region: 'nayarit-norte',
    photo: 'sayulita-dron',
    tagline: 'Pueblo Mágico de surf, papel picado y noches de plaza.',
    intro: [
      'Sayulita pasó de pueblo de pescadores a uno de los lugares más buscados de la costa del Pacífico, y desde 2015 es Pueblo Mágico. Tiene una ola amable para aprender surf, calles llenas de papel picado, tiendas de diseño y una plaza que se llena de noche.',
      'Si buscas calma, camina a Playa de los Muertos (la del panteón) o a Playa Carricitos, al norte.',
    ],
    highlights: ['Tomar tu primera clase de surf', 'Caminar a Playa de los Muertos por el panteón', 'Comprar diseño local y arte huichol', 'Cenar en la plaza'],
    howToGet: 'En auto por la carretera 200 hacia Tepic, o en camión desde Puerto Vallarta (sale de la central y de la zona del aeropuerto).',
    distance: '50–60 min al norte',
    lat: 20.869,
    lng: -105.44,
    idealFor: ['Surf', 'Ambiente bohemio', 'Amigos'],
  },
  {
    slug: 'san-pancho',
    name: 'San Pancho',
    region: 'nayarit-norte',
    photo: 'san-pancho',
    tagline: 'San Francisco: la versión tranquila de Sayulita.',
    intro: [
      'San Francisco, a quien todos llaman San Pancho, es el vecino tranquilo de Sayulita: una playa amplia de arena dorada, un pueblo verde con restaurantes de cocina de autor y un ambiente de yoga y bicicletas.',
      'El oleaje es fuerte, así que es más para caminar y ver el atardecer que para nadar.',
    ],
    highlights: ['Ver el atardecer desde la playa', 'Clases de yoga frente al mar', 'Recorrer el pueblo en bicicleta', 'Cenar en los restaurantes de la avenida principal'],
    howToGet: 'Unos 10 minutos al norte de Sayulita por la carretera 200.',
    distance: '1 h al norte',
    lat: 20.9,
    lng: -105.415,
    idealFor: ['Descanso', 'Yoga', 'En pareja'],
  },
  {
    slug: 'lo-de-marcos',
    name: 'Lo de Marcos',
    region: 'nayarit-norte',
    photo: 'lo-de-marcos',
    tagline: 'Playa familiar de bungalows y fines de semana sin prisa.',
    intro: [
      'Lo de Marcos es un pueblo pequeño con una playa larga y tranquila, bungalows y casas de renta. Es el destino de fin de semana de muchas familias de Nayarit y Jalisco.',
      'Cerca están Playa Los Venados y Playa Miramar, más escondidas.',
    ],
    highlights: ['Pasar el día en la playa con la familia', 'Buscar las calas de Los Venados', 'Rentar un bungalow con cocina'],
    howToGet: 'Unos 20 minutos al norte de San Pancho por la carretera 200.',
    distance: '1 h 15 min al norte',
    lat: 20.955,
    lng: -105.356,
    idealFor: ['Familias', 'Presupuesto bajo'],
  },
  {
    slug: 'guayabitos',
    name: 'Rincón de Guayabitos',
    region: 'nayarit-norte',
    photo: 'guayabitos',
    tagline: 'La playa de aguas calmas favorita de las familias mexicanas.',
    intro: [
      'Rincón de Guayabitos está en una bahía protegida de aguas calmas y templadas, ideal para niños. Tiene hoteles y bungalows de todos los precios y una larga tradición de vacaciones familiares.',
      'Frente a la playa está la Isla del Coral, a la que se llega en lancha para hacer snorkel.',
    ],
    highlights: ['Nadar con niños en aguas tranquilas', 'Ir en lancha a la Isla del Coral', 'Comer mariscos en la playa'],
    howToGet: 'Por la carretera 200 hacia Tepic, pasando La Peñita.',
    distance: '1 h 30 min al norte',
    lat: 21.024,
    lng: -105.277,
    idealFor: ['Familias', 'Con niños', 'Presupuesto bajo'],
  },
  // ── Solo en lancha ──
  {
    slug: 'yelapa',
    name: 'Yelapa',
    region: 'lancha',
    photo: 'yelapa',
    tagline: 'Pueblo sin carretera, con cascada, playa y pay de coco.',
    intro: [
      'Yelapa es un pueblo en una caleta al sur de la bahía al que no llegan autos: se llega en lancha. Tiene una playa en forma de media luna, un río que desemboca en el mar y una cascada a la que se sube caminando entre casas.',
      'Ve preparado para el pay que venden en la playa: de coco, de nuez y de limón.',
    ],
    highlights: ['Caminar a la cascada del pueblo', 'Probar el pay de la playa', 'Quedarte a dormir en una cabaña', 'Hacer paddle en la caleta'],
    howToGet: 'En panga colectiva desde Boca de Tomatlán (unos 30–45 minutos) o desde el muelle de Los Muertos (unos 45–60 minutos).',
    distance: '45–60 min en lancha',
    lat: 20.488,
    lng: -105.446,
    idealFor: ['Desconectar', 'Aventura', 'En pareja'],
  },
  {
    slug: 'las-animas',
    name: 'Las Ánimas',
    region: 'lancha',
    photo: 'las-animas',
    tagline: 'Playa de arena clara con palapas, a pie o en panga.',
    intro: [
      'Playa Las Ánimas es la más cercana de las playas de la costa sur sin carretera. Tiene arena clara, agua calma y restaurantes de palapa con camastros.',
      'Se puede llegar caminando por el sendero costero desde Boca de Tomatlán, pasando por Playa Colomitos.',
    ],
    highlights: ['Caminar el sendero desde Boca pasando por Colomitos', 'Comer pescado en una palapa', 'Paddle, kayak y snorkel'],
    howToGet: 'En panga desde Boca de Tomatlán (unos 15 minutos) o caminando el sendero costero (unas 2 horas).',
    distance: '15 min en lancha desde Boca',
    lat: 20.5005,
    lng: -105.347,
    idealFor: ['Caminatas', 'Playa tranquila'],
  },
  {
    slug: 'quimixto',
    name: 'Quimixto',
    region: 'lancha',
    photo: 'quimixto',
    tagline: 'Una playa de pueblo y una cascada a la que se sube a caballo.',
    intro: ['Quimixto es un pueblo pequeño de la costa sur, sin carretera, famoso por su cascada en la selva. Desde la playa se sube a pie o a caballo siguiendo el río.'],
    highlights: ['Subir a la cascada a caballo', 'Nadar en la poza', 'Comer en las palapas del pueblo'],
    howToGet: 'En panga desde Boca de Tomatlán o en tour desde Puerto Vallarta.',
    distance: '30 min en lancha desde Boca',
    lat: 20.497,
    lng: -105.372,
    idealFor: ['Naturaleza', 'Familias'],
  },
  {
    slug: 'majahuitas',
    name: 'Majahuitas',
    region: 'lancha',
    photo: 'lancha-majahuitas',
    tagline: 'Cala de agua turquesa para snorkel, entre Quimixto y Yelapa.',
    intro: ['Majahuitas es una cala pequeña de agua clara rodeada de selva, entre Quimixto y Yelapa. Es parada de muchos tours de snorkel y de un día en la costa sur.'],
    highlights: ['Snorkel entre rocas', 'Día de playa en tour', 'Ver pelícanos y aves marinas'],
    howToGet: 'En tour de día desde Puerto Vallarta o en panga privada desde Boca de Tomatlán.',
    distance: '40 min en lancha desde Boca',
    lat: 20.483,
    lng: -105.39,
    idealFor: ['Snorkel', 'Tour de un día'],
  },
  // ── Islas Marietas ──
  {
    slug: 'islas-marietas',
    name: 'Islas Marietas',
    region: 'marietas',
    photo: 'islas-marietas',
    tagline: 'La Playa Escondida, aves marinas y snorkel en parque nacional.',
    intro: [
      'Las Islas Marietas son un archipiélago deshabitado frente a Punta de Mita, parque nacional desde 2005 y reserva de la biosfera de la UNESCO. Son refugio del pájaro bobo de patas azules y de arrecifes donde se hace snorkel.',
      'Su postal es la Playa Escondida o Playa del Amor, una playa dentro de un cráter a la que se entra nadando por un túnel. El acceso tiene cupo diario limitado y solo se visita con operadores autorizados: revisa con tu tour si incluye la entrada.',
    ],
    highlights: ['Nadar al interior de la Playa Escondida (con cupo)', 'Ver bobos de patas azules', 'Snorkel en los arrecifes', 'Ver ballenas en el trayecto (diciembre a marzo)'],
    howToGet: 'Solo en tour o lancha autorizada. Desde Punta de Mita el trayecto es de unos 15–20 minutos; desde Marina Vallarta o Nuevo Vallarta, alrededor de una hora.',
    distance: '15 min en lancha desde Punta de Mita',
    lat: 20.7,
    lng: -105.58,
    idealFor: ['Snorkel', 'Naturaleza', 'Tour de un día'],
  },
  // ── Sierra ──
  {
    slug: 'san-sebastian-del-oeste',
    name: 'San Sebastián del Oeste',
    region: 'sierra',
    photo: 'san-sebastian-del-oeste',
    tagline: 'Pueblo Mágico minero entre pinos, a casi 1,500 metros de altura.',
    intro: [
      'San Sebastián del Oeste fue un pueblo minero de plata en la época virreinal y hoy es Pueblo Mágico. Sus calles empedradas, casonas, haciendas y fincas de café de altura están rodeadas de bosque de pino y encino.',
      'El clima es fresco todo el año: lleva suéter aunque en la costa haga calor. Desde el Cerro de la Bufa se ve, en días claros, hasta la bahía.',
    ],
    highlights: ['Tomar café de altura de las fincas locales', 'Visitar una hacienda y una mina antigua', 'Subir al Cerro de la Bufa', 'Probar el raicilla de la sierra'],
    howToGet: 'En auto por la carretera a Mascota (unas 2 horas) o en tour de un día desde Puerto Vallarta.',
    distance: '1 h 30 min–2 h a la sierra',
    lat: 20.7612,
    lng: -104.8532,
    idealFor: ['Pueblos Mágicos', 'Clima fresco', 'Escapada de un día'],
  },
  {
    slug: 'mascota',
    name: 'Mascota',
    region: 'sierra',
    photo: 'mascota',
    tagline: 'Pueblo Mágico en un valle verde, con un templo que nunca se terminó.',
    intro: [
      'Mascota es un Pueblo Mágico en un valle rodeado de montañas, con casas de adobe, una parroquia de cantera y las ruinas del Templo de la Preciosa Sangre, que nunca se terminó y hoy es jardín.',
      'Alrededor hay presas, el río Mascota con columnas de basalto y un ambiente de pueblo ganadero y cafetalero.',
    ],
    highlights: ['Pasear entre las ruinas del Templo de la Preciosa Sangre', 'Conocer el río Mascota y sus columnas de basalto', 'Comer en la plaza de armas'],
    howToGet: 'En auto por la carretera Puerto Vallarta–Mascota, pasando por San Sebastián del Oeste.',
    distance: '2 h 30 min a la sierra',
    lat: 20.526,
    lng: -104.788,
    idealFor: ['Pueblos Mágicos', 'Naturaleza'],
  },
  {
    slug: 'talpa-de-allende',
    name: 'Talpa de Allende',
    region: 'sierra',
    photo: 'talpa-de-allende',
    tagline: 'Pueblo Mágico de peregrinación a la Virgen del Rosario.',
    intro: [
      'Talpa de Allende es uno de los santuarios más visitados de México: miles de peregrinos llegan cada año a la basílica de Nuestra Señora del Rosario de Talpa, sobre todo en Semana Santa y en sus fiestas patronales.',
      'Es Pueblo Mágico y famoso por sus dulces de chicle y de frutas.',
    ],
    highlights: ['Visitar la basílica de la Virgen del Rosario', 'Comprar dulces de chicle', 'Subir al mirador de la Cruz de Romero'],
    howToGet: 'En auto por Mascota, unos 40 minutos después.',
    distance: '3 h a la sierra',
    lat: 20.381,
    lng: -104.822,
    idealFor: ['Pueblos Mágicos', 'Turismo religioso'],
  },
  {
    slug: 'el-tuito',
    name: 'El Tuito',
    region: 'sierra',
    photo: 'el-tuito',
    tagline: 'Pueblo de raicilla y quesos camino a la costa sur.',
    intro: [
      'El Tuito es la cabecera de Cabo Corrientes, un pueblo tranquilo de casas rojas y blancas camino a la costa sur de Jalisco. Es parada obligada para probar raicilla, el destilado de agave de la región, y comprar quesos y panela.',
      'Desde aquí salen los caminos a playas remotas como Mayto y Tehuamixtle.',
    ],
    highlights: ['Probar raicilla de productores locales', 'Comprar quesos y pan de la región', 'Seguir a las playas de Mayto y Tehuamixtle'],
    howToGet: 'En auto por la carretera 200 al sur, pasando Boca de Tomatlán y el Jardín Botánico.',
    distance: '50 min al sur',
    lat: 20.32,
    lng: -105.324,
    idealFor: ['Raicilla', 'Carretera'],
  },
];

/** Los destinos en el idioma pedido (el inglés sale de lib/en/destinations-en.ts; lo que falte queda en español). */
export function destinationsFor(lang: Lang = 'es'): Destination[] {
  if (lang === 'es') return DESTINATIONS;
  return DESTINATIONS.map((d) => ({ ...d, ...DESTINATIONS_EN[d.slug] }));
}

export function regionsFor(lang: Lang = 'es'): typeof REGIONS {
  if (lang === 'es') return REGIONS;
  return REGIONS.map((r) => ({ ...r, ...REGIONS_EN[r.key] }));
}

export function destinationBySlug(slug: string, lang: Lang = 'es'): Destination | undefined {
  return destinationsFor(lang).find((d) => d.slug === slug);
}

export function destinationsIn(region: RegionKey, lang: Lang = 'es'): Destination[] {
  return destinationsFor(lang).filter((d) => d.region === region);
}

/** Los que van en el carrusel "Imperdibles" de la portada. */
export const TOP_DESTINATIONS = ['centro', 'islas-marietas', 'sayulita', 'yelapa', 'san-sebastian-del-oeste', 'zona-romantica', 'punta-de-mita', 'bucerias'];
