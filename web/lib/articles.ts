// Contenido editorial largo: guías (las páginas para Google del plan y las guías por perfil), rutas
// con paradas y las páginas de "Planea tu viaje". Cada artículo termina en lugares reales de la base
// (`related`) con su botón de reserva, que es donde está la comisión.
//
// Regla de contenido: nada de precios ni horarios exactos de terceros que cambian sin aviso; para eso
// están las fichas y los botones a la plataforma. Los tiempos y temporadas son aproximados y lo dicen.

import type { CategoryKey } from './data';
import { ARTICLES_EN, CLIMATE_EN } from './en/articles-en';
import type { Lang } from './i18n';
import type { PhotoKey } from './photos';

export type Block = {
  h?: string;
  p?: string[];
  list?: string[];
  /** Recuadro de consejo. */
  tip?: string;
};

export type Stop = { name: string; text: string; destination?: string; time?: string };

export type Article = {
  slug: string;
  section: 'guias' | 'rutas' | 'planea';
  /** Solo guías: perfil de viajero o artículo. */
  kind?: 'perfil' | 'articulo';
  kicker: string;
  title: string;
  description: string;
  photo: PhotoKey;
  blocks: Block[];
  stops?: Stop[];
  related?: { title: string; categories?: CategoryKey[]; destinations?: string[]; lgbt?: boolean; tag?: RegExp };
  links?: { label: string; href: string }[];
  /** Muestra el buscador de hoteles al final. */
  booking?: boolean;
};

export const ARTICLES: Article[] = [
  // ───────────────────────── Guías: artículos ─────────────────────────
  {
    slug: 'tour-islas-marietas',
    section: 'guias',
    kind: 'articulo',
    kicker: 'El tour más vendido de la bahía',
    title: 'Tour a las Islas Marietas: cuál elegir y qué saber antes',
    description: 'Cómo funcionan los tours a las Islas Marietas, desde dónde salir, qué incluye entrar a la Playa Escondida y cómo escoger operador.',
    photo: 'islas-marietas',
    blocks: [
      {
        p: [
          'Las Islas Marietas son el paseo en barco más pedido de Puerto Vallarta y la Riviera Nayarit. Son parque nacional y reserva de la biosfera, así que solo se visitan con operadores que tienen permiso, y la famosa Playa Escondida tiene cupo diario limitado.',
          'Antes de pagar un tour conviene saber tres cosas: de dónde sale, si incluye entrar a la Playa Escondida o solo snorkel alrededor de las islas, y cuántas personas van en el barco.',
        ],
      },
      {
        h: 'Desde dónde salir',
        list: [
          'Punta de Mita: el trayecto más corto (unos 15–20 minutos). Ideal si te hospedas en la Riviera Nayarit o si te mareas en barco.',
          'Nuevo Vallarta y La Cruz de Huanacaxtle: alrededor de 45 minutos a una hora.',
          'Marina Vallarta: alrededor de una hora; suelen ser tours de día completo en catamarán con comida y bebida.',
        ],
      },
      {
        h: 'Tipos de tour',
        list: [
          'Snorkel en las islas: el más común. Se nada en los arrecifes y se ven aves desde el barco, sin bajar a tierra.',
          'Con entrada a la Playa Escondida: se nada por el túnel hasta la playa del cráter. Tiene cupo y cuesta más; confirma que el operador tiene el permiso del día.',
          'Lancha privada: más caro pero a tu ritmo, buena opción para grupos o familias.',
          'Catamarán de día completo: con comida, bebida y paradas en otras playas.',
        ],
      },
      {
        h: 'Qué llevar',
        list: ['Bloqueador biodegradable (es obligatorio en el parque)', 'Traje de baño puesto y toalla', 'Pastilla para el mareo si eres sensible', 'Efectivo para propinas'],
        tip: 'De diciembre a marzo es temporada de ballena jorobada: muchos tours a las Marietas las ven en el camino sin costo extra.',
      },
    ],
    related: { title: 'Tours y lanchas para las Marietas', categories: ['tours', 'yates'], destinations: ['punta-de-mita', 'marina-vallarta', 'nuevo-vallarta', 'la-cruz-de-huanacaxtle'] },
    links: [
      { label: 'Islas Marietas', href: '/destinos/islas-marietas' },
      { label: 'Punta de Mita', href: '/destinos/punta-de-mita' },
      { label: 'Temporada de ballenas', href: '/guias/temporada-de-ballenas' },
    ],
  },
  {
    slug: 'donde-hospedarse-en-puerto-vallarta',
    section: 'guias',
    kind: 'articulo',
    kicker: 'Por zona',
    title: 'Dónde hospedarse en Puerto Vallarta: la zona correcta para tu viaje',
    description: 'Centro, Zona Romántica, Zona Hotelera, Marina, Nuevo Vallarta o Sayulita: qué zona te conviene según con quién viajas y qué quieres hacer.',
    photo: 'zona-romantica',
    blocks: [
      {
        p: [
          'La bahía mide más de 40 kilómetros de punta a punta y cada zona es un viaje distinto. Escoger bien la zona importa más que escoger el hotel: decide si vas a caminar a cenar, cuánto vas a gastar en taxis y qué tan tranquilo será tu viaje.',
        ],
      },
      {
        h: 'Según tu viaje',
        list: [
          'Primera vez y sin auto: Centro o Zona Romántica. Todo a pie, la mejor oferta de restaurantes y lanchas a las playas del sur.',
          'En pareja: Zona Romántica, Yelapa o San Pancho.',
          'Con niños: Nuevo Vallarta o Zona Hotelera, con playas abiertas y hoteles todo incluido.',
          'Surf y ambiente joven: Sayulita.',
          'Lujo y privacidad: Punta de Mita.',
          'Presupuesto bajo: Centro, Bucerías, Lo de Marcos o Guayabitos.',
        ],
      },
      {
        h: 'Lo que pocos te dicen',
        list: [
          'Nuevo Vallarta y la Riviera Nayarit están en Nayarit: del lado de Jalisco los taxis cobran tarifas distintas al cruzar.',
          'La Zona Romántica es la más animada de noche: si buscas silencio, escoge un hotel en la parte alta o en las calles hacia la playa de Amapas.',
          'En temporada alta (Navidad, Año Nuevo, Semana Santa) reserva con anticipación: los hoteles boutique se llenan primero.',
        ],
      },
    ],
    related: { title: 'Hoteles en la bahía', categories: ['hoteles'] },
    links: [
      { label: 'Centro y Malecón', href: '/destinos/centro' },
      { label: 'Zona Romántica', href: '/destinos/zona-romantica' },
      { label: 'Nuevo Vallarta', href: '/destinos/nuevo-vallarta' },
      { label: 'Sayulita', href: '/destinos/sayulita' },
    ],
    booking: true,
  },
  {
    slug: 'hoteles-todo-incluido',
    section: 'guias',
    kind: 'articulo',
    kicker: 'Puerto Vallarta y Nuevo Vallarta',
    title: 'Hoteles todo incluido en Puerto Vallarta y Nuevo Vallarta',
    description: 'Dónde están los todo incluido de la bahía, qué zona escoger y cómo comparar precios antes de reservar.',
    photo: 'nuevo-vallarta',
    blocks: [
      {
        p: [
          'Los hoteles todo incluido de la bahía se concentran en tres zonas: la Zona Hotelera de Puerto Vallarta, Marina Vallarta y Nuevo Vallarta. Más al norte, en Punta de Mita y la Riviera Nayarit, hay resorts más exclusivos.',
        ],
      },
      {
        h: 'Cómo escoger zona',
        list: [
          'Nuevo Vallarta: playas planas y largas, ideales para niños, y los resorts más grandes.',
          'Zona Hotelera: más cerca del malecón, buen punto medio si también quieres salir al centro.',
          'Marina Vallarta: la más cerca del aeropuerto y de los tours en barco.',
          'Riviera Nayarit (Punta de Mita, Litibú): más tranquila y de lujo.',
        ],
      },
      {
        h: 'Antes de reservar',
        list: [
          'Compara el precio en dos o tres plataformas: cambia bastante de una a otra y según la fecha.',
          'Revisa si el plan incluye bebidas premium, restaurantes de especialidad y propinas.',
          'Pregunta si el hotel cobra impuesto de saneamiento o resort fee al llegar.',
        ],
      },
    ],
    related: { title: 'Hoteles todo incluido', categories: ['hoteles'], tag: /todo incluido|all[- ]inclusive/i },
    booking: true,
  },
  {
    slug: 'como-llegar-a-yelapa',
    section: 'guias',
    kind: 'articulo',
    kicker: 'Solo en lancha',
    title: 'Cómo llegar a Yelapa desde Puerto Vallarta',
    description: 'Las dos formas de llegar a Yelapa en lancha, cuánto tarda el viaje, qué llevar y si conviene quedarse a dormir.',
    photo: 'yelapa',
    blocks: [
      {
        p: ['Yelapa no tiene carretera: se llega por mar. Hay dos formas de hacerlo por tu cuenta, además de los tours de día que incluyen otras playas.'],
      },
      {
        h: 'Panga colectiva desde Boca de Tomatlán',
        p: [
          'Es la forma más común y económica. Toma el camión "Boca" desde la Zona Romántica o un taxi hasta Boca de Tomatlán (unos 30 minutos). Desde ahí salen pangas colectivas a lo largo del día; el viaje dura unos 30–45 minutos con paradas en Las Ánimas y Quimixto.',
        ],
      },
      {
        h: 'Panga desde el muelle de Los Muertos',
        p: ['Desde el muelle de Playa Los Muertos, en la Zona Romántica, salen pangas directas a Yelapa. El viaje dura unos 45–60 minutos y no necesitas transporte en tierra.'],
        tip: 'Pregunta siempre a qué hora sale la última panga de regreso: en la tarde ya no hay y, si la pierdes, te quedas a dormir.',
      },
      {
        h: 'Qué hacer al llegar',
        list: ['Caminar a la cascada del pueblo (unos 20 minutos)', 'Probar el pay de coco o de nuez de la playa', 'Comer pescado en las palapas', 'Si puedes, quedarte una noche: de noche el pueblo es otro'],
      },
    ],
    related: { title: 'Tours a la costa sur', categories: ['tours', 'yates'], destinations: ['yelapa', 'boca-de-tomatlan', 'zona-romantica'] },
    links: [
      { label: 'Yelapa', href: '/destinos/yelapa' },
      { label: 'Boca de Tomatlán', href: '/destinos/boca-de-tomatlan' },
      { label: 'Ruta de playas escondidas', href: '/rutas/playas-escondidas' },
    ],
  },
  {
    slug: 'temporada-de-ballenas',
    section: 'guias',
    kind: 'articulo',
    kicker: 'De diciembre a marzo',
    title: 'Temporada de ballenas en Puerto Vallarta: fechas y tours',
    description: 'Cuándo llegan las ballenas jorobadas a la Bahía de Banderas, dónde verlas y cómo escoger un tour responsable.',
    photo: 'ballena-jorobada',
    blocks: [
      {
        p: [
          'Cada invierno las ballenas jorobadas bajan desde las aguas frías del Pacífico norte a la Bahía de Banderas para aparearse y tener a sus crías. La temporada de avistamiento va, aproximadamente, de diciembre a marzo, y enero y febrero suelen ser los mejores meses.',
          'Es uno de los espectáculos naturales más impresionantes de México: saltos, aletazos y el canto de los machos, que a veces se escucha con hidrófono desde el barco.',
        ],
      },
      {
        h: 'Cómo verlas',
        list: [
          'Tour de avistamiento: salen de Marina Vallarta, Nuevo Vallarta, La Cruz y Punta de Mita. Duran unas 3–4 horas.',
          'Tours a las Islas Marietas: en temporada casi siempre se ven en el trayecto.',
          'Desde tierra: con suerte, desde el malecón, Punta de Mita o los miradores de la carretera al sur.',
        ],
      },
      {
        h: 'Escoge un tour responsable',
        list: [
          'Que el operador tenga permiso de la SEMARNAT para avistamiento (la bandera del permiso va en el barco).',
          'Que respete la distancia y el tiempo máximo cerca de cada grupo de ballenas.',
          'Que haya un guía que explique: se aprende mucho más.',
        ],
      },
    ],
    related: { title: 'Tours de avistamiento', categories: ['tours', 'yates'], tag: /ballena|whale/i },
    links: [{ label: 'Tour a las Islas Marietas', href: '/guias/tour-islas-marietas' }, { label: 'Clima por mes', href: '/planea/cuando-ir' }],
  },
  {
    slug: 'mejores-playas-riviera-nayarit',
    section: 'guias',
    kind: 'articulo',
    kicker: 'De Nuevo Vallarta a Guayabitos',
    title: 'Las mejores playas de la Riviera Nayarit',
    description: 'Qué playa de la Riviera Nayarit escoger según lo que buscas: niños, surf, calma o fiesta.',
    photo: 'sayulita-dron',
    blocks: [
      { p: ['La Riviera Nayarit empieza al cruzar el río Ameca y sigue hacia el norte por más de 300 kilómetros de costa. Estas son las playas que más valen la pena desde Puerto Vallarta, de sur a norte.'] },
      {
        h: 'Para cada tipo de viaje',
        list: [
          'Nuevo Vallarta: larga, plana y con oleaje suave. Para niños y para caminar.',
          'Bucerías: playa de pueblo con mariscos y kitesurf por la tarde.',
          'Playa El Anclote, Punta de Mita: olas largas para aprender surf y restaurantes frente al mar.',
          'Sayulita: la más animada, con surf para principiantes.',
          'Playa de los Muertos de Sayulita: pequeña y tranquila, a 10 minutos caminando del centro.',
          'San Pancho: amplia y salvaje, para el atardecer (cuidado con el oleaje).',
          'Rincón de Guayabitos: aguas calmas y templadas, la favorita de las familias.',
        ],
      },
    ],
    related: { title: 'Playas y lugares en la Riviera Nayarit', categories: ['playas', 'restaurantes'], destinations: ['nuevo-vallarta', 'bucerias', 'punta-de-mita', 'sayulita', 'san-pancho'] },
    links: [
      { label: 'Sayulita', href: '/destinos/sayulita' },
      { label: 'San Pancho', href: '/destinos/san-pancho' },
      { label: 'Guayabitos', href: '/destinos/guayabitos' },
    ],
  },
  // ───────────────────────── Guías: por perfil ─────────────────────────
  {
    slug: 'vallarta-con-ninos',
    section: 'guias',
    kind: 'perfil',
    kicker: 'Con niños',
    title: 'Puerto Vallarta con niños',
    description: 'Playas tranquilas, tortugas, barcos y hoteles para niños en la Bahía de Banderas.',
    photo: 'guayabitos',
    blocks: [
      {
        list: [
          'Escoge playas de oleaje suave: Nuevo Vallarta, Bucerías, Guayabitos y Playa Las Ánimas.',
          'De julio a diciembre hay liberación de tortugas en varios campamentos de la bahía.',
          'Un paseo en barco con snorkel a Los Arcos o a las Marietas es la actividad favorita de los niños grandes.',
          'Para el calor del mediodía: albercas del hotel, parque acuático o un parque de tirolesa en la sierra.',
          'El malecón de noche, con esculturas, artistas callejeros y helados, es plan para toda la familia.',
        ],
        tip: 'En la costa el sol pega fuerte aun nublado: bloqueador biodegradable, sombrero y mucha agua.',
      },
    ],
    related: { title: 'Para ir con niños', categories: ['tours', 'hoteles', 'playas'], destinations: ['nuevo-vallarta', 'zona-hotelera', 'guayabitos', 'bucerias', 'marina-vallarta'] },
    booking: true,
  },
  {
    slug: 'vallarta-en-pareja',
    section: 'guias',
    kind: 'perfil',
    kicker: 'En pareja',
    title: 'Puerto Vallarta en pareja',
    description: 'Atardeceres, cenas frente al mar, playas solo en lancha y hoteles boutique para un viaje en pareja.',
    photo: 'malecon-atardecer',
    blocks: [
      {
        list: [
          'Hospédense en un hotel boutique de la Zona Romántica o en una cabaña en Yelapa.',
          'Vean el atardecer desde el muelle de Los Muertos o desde un velero en la bahía.',
          'Pasen un día en una playa solo en lancha: Las Ánimas, Majahuitas o Yelapa.',
          'Reserven una cena en una terraza con vista a la bahía.',
          'Escápense un día a San Sebastián del Oeste por café y aire de montaña.',
        ],
      },
    ],
    related: { title: 'Para ir en pareja', categories: ['restaurantes', 'hoteles', 'spas', 'yates'], destinations: ['zona-romantica', 'centro', 'yelapa', 'san-pancho'] },
    booking: true,
  },
  {
    slug: 'pet-friendly',
    section: 'guias',
    kind: 'perfil',
    kicker: 'Pet friendly',
    title: 'Puerto Vallarta pet friendly: hoteles, playas y restaurantes con tu perro',
    description: 'Cómo viajar con tu mascota a la Bahía de Banderas: dónde hospedarte, qué playas aceptan perros y qué tomar en cuenta.',
    photo: 'san-pancho',
    blocks: [
      {
        list: [
          'Confirma con el hotel antes de reservar: muchos aceptan perros pequeños con cargo extra.',
          'Las playas de pueblo (Sayulita, San Pancho, Bucerías) suelen ser más relajadas con perros que las de hotel.',
          'Evita las horas de más calor y lleva agua: la arena quema.',
          'En lancha y en tours, pregunta siempre si aceptan mascotas.',
        ],
      },
    ],
    related: { title: 'Lugares pet friendly', tag: /pet|perro|mascota|dog/i },
    booking: true,
  },
  {
    slug: 'vallarta-lgbt',
    section: 'guias',
    kind: 'perfil',
    kicker: 'LGBT+',
    title: 'Puerto Vallarta LGBT+',
    description: 'La Zona Romántica, playas, bares y hoteles del destino LGBT+ más importante de México.',
    photo: 'parque-lazaro-cardenas',
    blocks: [
      {
        p: [
          'Puerto Vallarta es desde hace décadas uno de los destinos LGBT+ más abiertos de América Latina. La vida se concentra en la Zona Romántica: hoteles, bares, cabarets y el tramo de Playa Los Muertos frente a la calle Olas Altas.',
          'En mayo se celebra el Vallarta Pride, con desfile y fiestas en toda la zona.',
        ],
      },
    ],
    related: { title: 'Lugares LGBT+ friendly', lgbt: true },
    links: [{ label: 'Zona Romántica', href: '/destinos/zona-romantica' }],
    booking: false, // habla de bares y cabarets: Booking prohíbe aparecer junto a contenido de alcohol,
  },
  {
    slug: 'vallarta-con-poco-presupuesto',
    section: 'guias',
    kind: 'perfil',
    kicker: 'Presupuesto bajo',
    title: 'Puerto Vallarta con poco presupuesto',
    description: 'Cómo disfrutar la bahía gastando poco: dónde dormir, comer y moverse.',
    photo: 'tacos',
    blocks: [
      {
        list: [
          'Muévete en camión: hay rutas por toda la ciudad y hacia Nayarit por pocos pesos.',
          'Come en taquerías, fondas y mercados: los mejores tacos de la bahía no están en la zona turística.',
          'Las playas son públicas en todo México: puedes usar cualquiera aunque esté frente a un hotel.',
          'Para dormir barato: el centro, Bucerías, Lo de Marcos y Guayabitos.',
          'Evita la temporada alta (Navidad, Semana Santa) y viaja entre semana.',
        ],
      },
    ],
    related: { title: 'Para gastar poco', categories: ['restaurantes', 'playas'] },
    booking: true,
  },
  {
    slug: 'luna-de-miel',
    section: 'guias',
    kind: 'perfil',
    kicker: 'Luna de miel',
    title: 'Luna de miel en Puerto Vallarta y la Riviera Nayarit',
    description: 'Hoteles para recién casados, experiencias en pareja y cómo combinar ciudad, playa y selva.',
    photo: 'yelapa',
    blocks: [
      {
        list: [
          'Combina dos bases: unos días en la Zona Romántica para salir a cenar y otros en Punta de Mita o en un hotel frente al mar en la costa sur.',
          'Renta un velero o yate privado para el atardecer.',
          'Reserva un spa en pareja o un temazcal.',
          'Avisa al hotel que es tu luna de miel: muchos tienen detalles para recién casados.',
        ],
      },
    ],
    related: { title: 'Para la luna de miel', categories: ['hoteles', 'spas', 'yates'], destinations: ['punta-de-mita', 'zona-romantica', 'mismaloya', 'yelapa'] },
    booking: true,
  },
  // ───────────────────────── Rutas ─────────────────────────
  {
    slug: 'puerto-vallarta-en-3-dias',
    section: 'rutas',
    kicker: '3 días',
    title: 'Qué hacer en Puerto Vallarta en 3 días',
    description: 'Un itinerario de tres días para conocer el centro, una playa solo en lancha y la Riviera Nayarit.',
    photo: 'malecon-palmeras',
    blocks: [{ p: ['Tres días alcanzan para ver lo mejor de la bahía sin correr: un día en la ciudad, uno en el mar y uno en los pueblos de Nayarit.'] }],
    stops: [
      { time: 'Día 1 · Mañana', name: 'Centro y Templo de Guadalupe', text: 'Sube por las calles empedradas hasta el templo y el mirador del Cerro de La Cruz. Desayuna en el centro.', destination: 'centro' },
      { time: 'Día 1 · Tarde', name: 'Río Cuale y Zona Romántica', text: 'Cruza la isla del río Cuale, compra artesanía en el mercado y sigue a la Zona Romántica.', destination: 'zona-romantica' },
      { time: 'Día 1 · Atardecer', name: 'Malecón', text: 'Camina el malecón al atardecer, de Los Arcos a las esculturas, y cena con vista a la bahía.', destination: 'centro' },
      { time: 'Día 2', name: 'Costa sur en lancha', text: 'Toma la panga en Boca de Tomatlán a Las Ánimas o Yelapa. Regresa antes de la última lancha.', destination: 'yelapa' },
      { time: 'Día 3 · Mañana', name: 'Bucerías o La Cruz', text: 'Desayuna en Bucerías o, si es domingo, ve al mercado de la marina de La Cruz.', destination: 'bucerias' },
      { time: 'Día 3 · Tarde', name: 'Sayulita', text: 'Toma una clase de surf o camina a Playa de los Muertos. Quédate a cenar en la plaza.', destination: 'sayulita' },
    ],
    related: { title: 'Para armar tu itinerario', categories: ['tours', 'restaurantes'], destinations: ['centro', 'zona-romantica', 'sayulita', 'bucerias'] },
    booking: true,
  },
  {
    slug: 'playas-escondidas',
    section: 'rutas',
    kicker: 'Costa sur',
    title: 'Ruta de playas escondidas',
    description: 'De Conchas Chinas a Yelapa: las playas del sur de la bahía a las que se llega a pie o en lancha.',
    photo: 'las-animas',
    blocks: [{ p: ['La costa sur de la bahía es selva que baja al mar. Estas playas se recorren de norte a sur combinando camión, sendero y panga.'] }],
    stops: [
      { name: 'Conchas Chinas', text: 'Pozas entre rocas a unos minutos de la Zona Romántica. Ve con marea baja.', destination: 'zona-romantica' },
      { name: 'Mismaloya y Los Arcos', text: 'Snorkel o kayak alrededor de Los Arcos.', destination: 'mismaloya' },
      { name: 'Boca de Tomatlán', text: 'Aquí termina la carretera y empieza el sendero.', destination: 'boca-de-tomatlan' },
      { name: 'Playa Colomitos', text: 'Una cala pequeña de agua verde a unos 40 minutos caminando desde Boca.', destination: 'boca-de-tomatlan' },
      { name: 'Las Ánimas', text: 'Sigue el sendero o toma la panga. Come en una palapa.', destination: 'las-animas' },
      { name: 'Quimixto', text: 'Sube a la cascada a pie o a caballo.', destination: 'quimixto' },
      { name: 'Majahuitas', text: 'Agua turquesa para snorkel.', destination: 'majahuitas' },
      { name: 'Yelapa', text: 'Termina el día con pay de coco y, si puedes, quédate a dormir.', destination: 'yelapa' },
    ],
    related: { title: 'Tours y lanchas a la costa sur', categories: ['tours', 'yates', 'playas'], destinations: ['mismaloya', 'yelapa', 'boca-de-tomatlan'] },
  },
  {
    slug: 'pueblos-magicos-de-la-sierra',
    section: 'rutas',
    kicker: 'Sierra',
    title: 'Ruta de los Pueblos Mágicos de la sierra',
    description: 'San Sebastián del Oeste, Mascota y Talpa: tres Pueblos Mágicos a pocas horas de la playa.',
    photo: 'san-sebastian-del-oeste',
    blocks: [
      { p: ['Detrás de la bahía, la Sierra Madre guarda tres Pueblos Mágicos con clima fresco, café de altura y siglos de historia. Se pueden ver en un día largo, pero se disfrutan mucho más en dos.'] },
      { tip: 'La carretera es de montaña: maneja de día y lleva suéter, en la sierra hace frío de noche.' },
    ],
    stops: [
      { name: 'San Sebastián del Oeste', text: 'Pueblo minero de calles empedradas, haciendas y fincas de café.', destination: 'san-sebastian-del-oeste' },
      { name: 'Mascota', text: 'Las ruinas del Templo de la Preciosa Sangre y el valle verde.', destination: 'mascota' },
      { name: 'Talpa de Allende', text: 'La basílica de la Virgen del Rosario y los dulces de chicle.', destination: 'talpa-de-allende' },
    ],
    related: { title: 'Tours y autos para la sierra', categories: ['tours', 'renta-de-autos'] },
  },
  {
    slug: 'ruta-del-taco',
    section: 'rutas',
    kicker: 'Cocina',
    title: 'Ruta del taco y la cocina de la bahía',
    description: 'Lo que tienes que probar en Puerto Vallarta: del taco de marlin al pescado zarandeado y la raicilla.',
    photo: 'tacos',
    blocks: [{ p: ['La cocina de la bahía junta el mar del Pacífico, la tradición de Jalisco y la de Nayarit. Esta es la lista para comer como local.'] }],
    stops: [
      { name: 'Tacos de marlin ahumado', text: 'El sabor de la costa del Pacífico, en tacos o quesadillas.' },
      { name: 'Pescado zarandeado', text: 'Pescado abierto, adobado y asado a la leña, típico de Nayarit. Se come en la playa con tortillas.' },
      { name: 'Aguachile y ceviche', text: 'Camarón crudo en limón y chile, mejor con una cerveza fría.' },
      { name: 'Birria', text: 'El desayuno de domingo de Jalisco, en consomé o en tacos.' },
      { name: 'Tacos al pastor de noche', text: 'Los puestos de la noche en el centro y la Zona Romántica.' },
      { name: 'Tuba', text: 'Bebida fresca de savia de palma de coco, con nuez y manzana picada, que venden en la calle.' },
      { name: 'Raicilla', text: 'El destilado de agave de la sierra de Jalisco, pariente del mezcal.', destination: 'el-tuito' },
    ],
    related: { title: 'Dónde comer', categories: ['restaurantes'] },
  },
  // ───────────────────────── Planea tu viaje ─────────────────────────
  {
    slug: 'como-llegar',
    section: 'planea',
    kicker: 'Planea tu viaje',
    title: 'Cómo llegar a Puerto Vallarta',
    description: 'En avión, en auto o en autobús: cómo llegar a Puerto Vallarta y la Riviera Nayarit desde Guadalajara, la CDMX y el Bajío.',
    photo: 'marina-vallarta',
    blocks: [
      {
        h: 'En avión',
        p: [
          'El Aeropuerto Internacional de Puerto Vallarta (PVR) recibe vuelos directos de las principales ciudades de México, Estados Unidos y Canadá. Desde la CDMX el vuelo dura alrededor de hora y media.',
          'El aeropuerto está justo en la frontera entre Jalisco y Nayarit: a 20 minutos del centro de Puerto Vallarta y a 15 de Nuevo Vallarta.',
        ],
        tip: 'Los taxis dentro del aeropuerto tienen tarifa fija y más alta. Cruzando el puente peatonal hacia la avenida encuentras taxis de la ciudad, camiones y puedes pedir Uber.',
      },
      {
        h: 'En auto',
        p: [
          'Desde Guadalajara son unas 4 a 5 horas por la autopista a Tepic y luego hacia la costa. Desde el Bajío y la CDMX se llega por Guadalajara.',
          'Tener auto vale la pena si vas a la Riviera Nayarit norte o a la sierra; en el centro de Puerto Vallarta estacionarse es difícil.',
        ],
      },
      {
        h: 'En autobús',
        p: ['Hay autobuses de lujo directos desde Guadalajara, la CDMX y otras ciudades a la central de autobuses de Puerto Vallarta, que está cerca del aeropuerto.'],
      },
    ],
    links: [{ label: 'Moverse por la bahía', href: '/planea/moverse' }, { label: 'Dónde hospedarse', href: '/guias/donde-hospedarse-en-puerto-vallarta' }],
    related: { title: 'Renta de autos', categories: ['renta-de-autos'] },
    booking: true,
  },
  {
    slug: 'cuando-ir',
    section: 'planea',
    kicker: 'Planea tu viaje',
    title: 'Cuándo ir a Puerto Vallarta: clima mes por mes',
    description: 'La temporada seca, la de lluvias, la de ballenas y la de tortugas: qué esperar en cada mes del año.',
    photo: 'atardecer-bahia',
    blocks: [
      {
        p: [
          'Puerto Vallarta tiene dos temporadas: la seca, de noviembre a mayo, con días soleados y noches frescas; y la de lluvias, de junio a octubre, con calor húmedo y tormentas casi siempre por la tarde o la noche.',
          'La temporada alta coincide con el invierno y las vacaciones (diciembre a Semana Santa). Septiembre es el mes más tranquilo y barato, pero también el más lluvioso y dentro de la temporada de huracanes.',
        ],
      },
    ],
    links: [{ label: 'Temporada de ballenas', href: '/guias/temporada-de-ballenas' }],
    booking: true,
  },
  {
    slug: 'traslados',
    section: 'planea',
    kicker: 'Planea tu viaje',
    title: 'Del aeropuerto de Puerto Vallarta a tu hotel',
    description: 'Taxi, Uber, traslado privado o auto rentado: cómo salir del aeropuerto de Puerto Vallarta (PVR) hacia el centro, Nuevo Vallarta, Sayulita o Punta de Mita.',
    photo: 'marina-vallarta',
    blocks: [
      {
        p: [
          'El Aeropuerto Internacional de Puerto Vallarta (PVR) está en la frontera entre Jalisco y Nayarit, a unos 20 minutos del centro y a 15 de Nuevo Vallarta. Al salir de la sala de llegadas hay cuatro formas de llegar a tu hotel.',
        ],
      },
      {
        h: 'Traslado reservado',
        p: [
          'Es la opción más tranquila, sobre todo si llegas de noche, con niños o vas a la Riviera Nayarit: el chofer te espera con tu nombre y el precio queda cerrado desde antes. Conviene para Punta de Mita, Sayulita o San Pancho, donde un taxi del aeropuerto sale caro.',
        ],
      },
      {
        h: 'Taxi del aeropuerto',
        p: ['Los taxis autorizados se pagan en los módulos dentro del aeropuerto, con tarifa fija por zona. Son seguros pero más caros que los de la ciudad.'],
        tip: 'Si viajas ligero, cruza el puente peatonal hacia la avenida: ahí pasan los taxis de la ciudad y los camiones, y puedes pedir Uber.',
      },
      {
        h: 'Uber y camión',
        p: ['Uber funciona en Puerto Vallarta y en buena parte de la Riviera Nayarit, pero recoge del otro lado del puente peatonal. Los camiones urbanos al centro y a la Zona Hotelera pasan por la misma avenida.'],
      },
      {
        h: 'Auto rentado',
        p: ['Si vas a recorrer la Riviera Nayarit o la sierra, rentar desde el aeropuerto es lo más práctico. Compara precios antes: las arrendadoras del aeropuerto cambian mucho de tarifa y de seguro.'],
      },
    ],
    links: [
      { label: 'Cómo llegar a Puerto Vallarta', href: '/planea/como-llegar' },
      { label: 'Cómo moverse por la bahía', href: '/planea/moverse' },
      { label: 'Dónde hospedarse', href: '/guias/donde-hospedarse-en-puerto-vallarta' },
    ],
    booking: true,
  },
  {
    slug: 'moverse',
    section: 'planea',
    kicker: 'Planea tu viaje',
    title: 'Cómo moverse por la Bahía de Banderas',
    description: 'Camiones, taxis, Uber, pangas y auto: cómo moverte entre Puerto Vallarta, la Riviera Nayarit y las playas del sur.',
    photo: 'boca-de-tomatlan',
    blocks: [
      {
        list: [
          'Camión urbano: barato y frecuente entre la Marina, la Zona Hotelera, el centro y la Zona Romántica. Hacia el sur hay rutas a Mismaloya y Boca de Tomatlán.',
          'Camión a Nayarit: salen hacia Bucerías, Punta de Mita, Sayulita y San Pancho desde la zona del aeropuerto y la central.',
          'Taxi: pregunta la tarifa antes de subir. Al cruzar a Nayarit las tarifas cambian.',
          'Uber y otras apps: funcionan en Puerto Vallarta y en buena parte de la Riviera Nayarit.',
          'Panga: la única forma de llegar a Yelapa, Quimixto, Majahuitas y Las Ánimas (además del sendero).',
          'Auto rentado: lo mejor para la sierra y la Riviera Nayarit norte.',
        ],
      },
    ],
    related: { title: 'Renta de autos y motos', categories: ['renta-de-autos'] },
  },
  {
    slug: 'consejos',
    section: 'planea',
    kicker: 'Planea tu viaje',
    title: 'Consejos para tu viaje a Puerto Vallarta',
    description: 'Lo práctico: dinero, seguridad, mar, sol y costumbres locales.',
    photo: 'arcos-malecon',
    blocks: [
      {
        list: [
          'Lleva efectivo para camiones, taxis, pangas y puestos; en restaurantes y hoteles aceptan tarjeta.',
          'Usa bloqueador biodegradable: en las Islas Marietas y en Los Arcos es obligatorio.',
          'Respeta las banderas de la playa: roja significa que no debes meterte al mar.',
          'Todas las playas de México son públicas, aunque estén frente a un hotel.',
          'La propina habitual en restaurantes es del 10 al 15 %.',
          'Toma agua embotellada o filtrada.',
        ],
      },
    ],
  },
];

/** El artículo en el idioma pedido. El slug sigue siendo el español (la URL en inglés la arma lib/i18n.ts). */
function localize(a: Article, lang: Lang): Article {
  const en = lang === 'en' ? ARTICLES_EN[a.slug] : undefined;
  if (!en) return a;
  return {
    ...a,
    kicker: en.kicker,
    title: en.title,
    description: en.description,
    blocks: en.blocks,
    stops: a.stops?.map((s, i) => ({ ...s, ...en.stops?.[i], destination: s.destination })),
    related: a.related && { ...a.related, title: en.relatedTitle ?? a.related.title },
    links: a.links?.map((l, i) => ({ ...l, label: en.links?.[i] ?? l.label })),
  };
}

export function articlesIn(section: Article['section'], lang: Lang = 'es'): Article[] {
  return ARTICLES.filter((a) => a.section === section).map((a) => localize(a, lang));
}

export function articleBy(section: Article['section'], slug: string, lang: Lang = 'es'): Article | undefined {
  const a = ARTICLES.find((x) => x.section === section && x.slug === slug);
  return a && localize(a, lang);
}

/** Clima aproximado (promedios redondeados) para /planea/cuando-ir. */
export const CLIMATE: { month: string; max: number; min: number; rain: 'nada' | 'poca' | 'media' | 'mucha'; note?: string }[] = [
  { month: 'Enero', max: 28, min: 17, rain: 'nada', note: 'Ballenas' },
  { month: 'Febrero', max: 28, min: 17, rain: 'nada', note: 'Ballenas' },
  { month: 'Marzo', max: 29, min: 17, rain: 'nada', note: 'Ballenas' },
  { month: 'Abril', max: 29, min: 18, rain: 'nada', note: 'Semana Santa' },
  { month: 'Mayo', max: 30, min: 20, rain: 'nada', note: 'Pride' },
  { month: 'Junio', max: 32, min: 23, rain: 'media' },
  { month: 'Julio', max: 32, min: 24, rain: 'mucha', note: 'Tortugas' },
  { month: 'Agosto', max: 32, min: 24, rain: 'mucha', note: 'Tortugas' },
  { month: 'Septiembre', max: 32, min: 24, rain: 'mucha', note: 'Huracanes' },
  { month: 'Octubre', max: 32, min: 23, rain: 'media', note: 'Tortugas' },
  { month: 'Noviembre', max: 31, min: 20, rain: 'poca' },
  { month: 'Diciembre', max: 29, min: 18, rain: 'nada', note: 'Guadalupe y ballenas' },
];

export function climateFor(lang: Lang = 'es'): typeof CLIMATE {
  if (lang === 'es') return CLIMATE;
  return CLIMATE.map((m, i) => ({ ...m, month: CLIMATE_EN[i]?.month ?? m.month, note: m.note && (CLIMATE_EN[i]?.note ?? m.note) }));
}
