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
  /** Lugares de la base con su ficha (por slug). Si la ficha ya no está abierta, sale el nombre sin enlace. */
  places?: { slug: string; name: string; text: string }[];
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
  /** Preguntas al final, con su FAQPage para Google. */
  faqs?: { q: string; a: string }[];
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
  {
    "slug": "mejores-playas-de-puerto-vallarta",
    "section": "guias",
    "kind": "articulo",
    "kicker": "Del malecón a la costa sur",
    "title": "Las mejores playas de Puerto Vallarta y cuál escoger",
    "description": "Las playas de Puerto Vallarta, de Los Muertos a Colomitos y Las Ánimas: cuál es para niños, nadar, snorkel o atardecer, y cómo llegar.",
    "photo": "boca-de-tomatlan",
    "blocks": [
      {
        "p": [
          "Puerto Vallarta no tiene una sola playa: tiene una costa entera. En el Centro y la Zona Romántica hay arena con restaurantes, camastros y ambiente; hacia el sur, la carretera 200 va pegada al mar y aparecen calas entre rocas y selva; y donde se acaba el camino, en Boca de Tomatlán, empiezan las playas a las que solo se llega caminando o en panga.",
          "Aquí van las que más valen la pena, de norte a sur, y para qué sirve cada una. Las de la Riviera Nayarit, como Nuevo Vallarta o Sayulita, tienen su propia guía."
        ]
      },
      {
        "h": "Las playas de la ciudad",
        "list": [
          "Playa Los Muertos (Zona Romántica): la más famosa y la más animada. Arena amplia, restaurantes con mesas en la playa, vendedores y el muelle con su estructura en forma de vela, de donde salen las pangas a la costa sur. Para pasar el día, caminar y ver el atardecer.",
          "Playa Camarones: al norte del malecón, entre el Centro y la Zona Hotelera. Más relajada que Los Muertos y con oleaje casi siempre suave, buena para familias que se hospedan en el Centro. Ojo: en algunas partes se hace hondo de golpe.",
          "Zona Hotelera: una franja larga de arena frente a los hoteles, buena para caminar temprano. Todas las playas en México son públicas, aunque a veces el acceso sea por un callejón entre edificios."
        ]
      },
      {
        "h": "Hacia el sur por la carretera",
        "list": [
          "Conchas Chinas: justo al sur de Los Muertos. Rocas, pozas y agua clara; con marea baja es de las mejores para hacer snorkel desde la orilla y para buscar peces y cangrejos en las pozas. Con marea alta queda poca arena.",
          "Palmares y Las Gemelas: calas pequeñas junto a la carretera, con escaleras públicas para bajar (algunas empinadas). En días buenos el agua es turquesa y tranquila; los fines de semana se llenan. En Las Gemelas no hay servicios, así que lleva agua y lo que vayas a necesitar.",
          "Mismaloya: la ensenada donde John Huston filmó La noche de la iguana en 1963. Tiene restaurantes de playa y es el punto más cercano para tomar una lancha a Los Arcos, el parque marino donde se hace snorkel."
        ]
      },
      {
        "h": "Donde se acaba la carretera: Boca, Colomitos y Las Ánimas",
        "p": [
          "Boca de Tomatlán es un pueblo de pescadores donde el río llega al mar. Más que playa para tender la toalla, es el muelle de salida: de aquí parten las pangas a Las Ánimas, Quimixto, Majahuitas y Yelapa, y aquí empieza el sendero de la costa.",
          "Por el sendero llegas en aprox. 30–40 minutos a Playa Colomitos, una cala diminuta de agua verde entre rocas y selva, buena para nadar tranquilo y hacer snorkel cuando el mar está en calma. Si sigues caminando pasas por otras calas, como Playa Madagascar y La Troza, hasta Las Ánimas: en total son aprox. 1 h 30 a 2 horas, según tu paso y las paradas.",
          "Las Ánimas es una playa larga de arena clara con palapas para comer, a la que solo se llega por mar o a pie. Es ideal para familias: llegas en panga, comes pescado frente al mar y regresas por la tarde. Mucha gente camina de ida y vuelve en panga."
        ]
      },
      {
        "h": "Cuál escoger según tu plan",
        "list": [
          "Con niños: Camarones si te quedas en la ciudad; Las Ánimas para un día de paseo en panga.",
          "Para nadar: Palmares, Las Gemelas y Colomitos, en días de mar calmado.",
          "Para el atardecer: Los Muertos, o cualquier punto del malecón y la Zona Romántica.",
          "Para snorkel desde la orilla: Conchas Chinas con marea baja y Colomitos. Para ver más vida, toma la lancha a Los Arcos desde Mismaloya.",
          "Para estar tranquilo: Colomitos temprano y entre semana, o Las Gemelas fuera del fin de semana.",
          "Para ambiente, comida y gente: Los Muertos."
        ]
      },
      {
        "h": "Cómo llegar",
        "p": [
          "Los camiones al sur salen de la Zona Romántica, en la esquina de Basilio Badillo y Constitución; busca los que dicen Mismaloya o Boca. Pídele al chofer que te baje en la playa que buscas. A Mismaloya son aprox. 20–30 minutos y a Boca de Tomatlán un poco más, según el tráfico.",
          "En coche o taxi es sencillo porque todo está sobre la carretera 200, pero junto a las calas hay poco estacionamiento: llega temprano. A Las Ánimas, Quimixto y Yelapa se va en panga desde el muelle de Los Muertos o, con trayectos más cortos y frecuentes, desde Boca de Tomatlán."
        ],
        "tip": "Para ver varias playas en un día: camión a Boca de Tomatlán, sendero a Colomitos y Las Ánimas, comida en la playa y panga de regreso a Boca. Pregunta a qué hora sale la última panga antes de acomodarte en la hamaca."
      },
      {
        "h": "Antes de ir",
        "list": [
          "Revisa la marea si vas a Conchas Chinas o a las calas: con marea alta hay poca arena y las rocas se ponen resbalosas.",
          "Respeta las banderas y a los salvavidas donde los haya. Que el agua se vea quieta no quiere decir que no haya corriente.",
          "Lleva zapatos de agua para las rocas, bloqueador biodegradable, agua y efectivo: en las playas pequeñas y en las pangas no siempre aceptan tarjeta.",
          "En temporada de lluvias (aprox. de junio a octubre) el agua se enturbia cerca de los ríos y por la tarde suele haber tormenta: ve temprano."
        ]
      }
    ],
    "related": {
      "title": "Playas, tours y dónde quedarte",
      "categories": [
        "playas",
        "tours",
        "hoteles"
      ],
      "destinations": [
        "zona-romantica",
        "mismaloya",
        "boca-de-tomatlan",
        "las-animas"
      ]
    },
    "links": [
      {
        "label": "Zona Romántica",
        "href": "/destinos/zona-romantica"
      },
      {
        "label": "Mismaloya",
        "href": "/destinos/mismaloya"
      },
      {
        "label": "Boca de Tomatlán",
        "href": "/destinos/boca-de-tomatlan"
      },
      {
        "label": "Las Ánimas",
        "href": "/destinos/las-animas"
      },
      {
        "label": "Snorkel y buceo en Puerto Vallarta",
        "href": "/guias/snorkel-y-buceo-en-puerto-vallarta"
      },
      {
        "label": "Las mejores playas de la Riviera Nayarit",
        "href": "/guias/mejores-playas-riviera-nayarit"
      }
    ],
    "booking": true
  },
  {
    "slug": "snorkel-y-buceo-en-puerto-vallarta",
    "section": "guias",
    "kind": "articulo",
    "kicker": "Bajo el agua en la bahía",
    "title": "Snorkel y buceo en Puerto Vallarta: Los Arcos, Marietas y más",
    "description": "Dónde hacer snorkel y bucear en la Bahía de Banderas: Los Arcos, Islas Marietas, Majahuitas y El Morro. Temporadas, reglas y cómo escoger operador.",
    "photo": "islas-marietas",
    "blocks": [
      {
        "p": [
          "La Bahía de Banderas tiene mucho que ver bajo el agua: paredes de roca, arrecifes de coral, rayas, tortugas y, en invierno, el canto de las ballenas jorobadas. Para hacer snorkel no necesitas experiencia; para bucear hay desde bautismos en aguas tranquilas hasta inmersiones profundas para buzos avanzados.",
          "Los dos lugares estrella son áreas naturales protegidas: Los Arcos de Mismaloya, al sur de la ciudad, y las Islas Marietas, frente a Punta de Mita. Aquí te contamos qué esperar en cada uno, cuándo ir y qué reglas hay."
        ]
      },
      {
        "h": "Los Arcos de Mismaloya",
        "p": [
          "Son cinco islotes de granito frente a Mismaloya, a unos 12 km al sur de la ciudad. Están protegidos desde 1975 y desde 1984 son parque marino nacional, hoy a cargo de la CONANP. Junto a ellos está una de las zonas más profundas de toda la bahía.",
          "Es el snorkel más fácil de Puerto Vallarta: queda a pocos minutos en lancha desde la playa de Mismaloya, y también llegan tours desde el muelle de Los Muertos y paseos en paddle board. Se ven peces loro, peces ángel, ídolos moros, morenas, pulpos y, con suerte, rayas y tortugas; arriba, pelícanos, bobos y cormoranes.",
          "Para buzos hay sitios de varios niveles, desde inmersiones poco profundas hasta la pared del lado oeste, que es solo para buzos con experiencia."
        ]
      },
      {
        "h": "Islas Marietas",
        "p": [
          "Las Islas Marietas son parque nacional desde 2005 y reserva de la biosfera. Están a unos 6 km de Punta de Mita: desde ahí se llega en aprox. 15–20 minutos, y desde Marina Vallarta en aprox. una hora. Tienen arrecifes de coral, mucha vida marina y una enorme colonia de aves; ahí anida la colonia más grande del mundo de bobo café, y también se ve el bobo de patas azules.",
          "Hay dos tipos de visita: snorkel alrededor de las islas, sin bajar a tierra, o entrada a la Playa del Amor (la Playa Escondida), a la que se llega nadando por un túnel. La playa tiene cupo diario y solo entran operadores con permiso, así que confirma que tu tour la incluye. Para bucear se necesita certificación vigente e ir con instructor certificado."
        ]
      },
      {
        "h": "Majahuitas, Las Caletas y snorkel desde la orilla",
        "p": [
          "Majahuitas es una cala pequeña entre Quimixto y Yelapa, de agua clara y casi siempre tranquila. Solo se llega en barco y muchos tours de la costa sur paran aquí a hacer snorkel. Es muy buena para principiantes y para niños que ya saben nadar.",
          "Las Caletas, también en la costa sur, es donde se hacen muchos bautismos de buceo: aguas protegidas y poco profundas, buenas para una primera inmersión con instructor.",
          "Si prefieres no subirte a un barco, puedes hacer snorkel desde la orilla en Conchas Chinas con marea baja y en Playa Colomitos cuando el mar está en calma. En la guía de playas te contamos cómo llegar."
        ]
      },
      {
        "h": "Para buzos con experiencia: El Morro y mar abierto",
        "p": [
          "El Morro es una formación de roca en mar abierto, cerca de las Islas Marietas, con cuevas, túneles y paredes que bajan a unos 40 metros. Es para buzos con certificación avanzada: suele haber corriente y es de los mejores lugares de la bahía para ver mantarrayas gigantes, peces grandes y cardúmenes.",
          "Los operadores ofrecen otros sitios de mar abierto, como Los Anegados, con requisitos parecidos. Desde Punta de Mita o La Cruz de Huanacaxtle quedan más cerca que desde Puerto Vallarta."
        ]
      },
      {
        "h": "Cuándo ir: temporadas y visibilidad",
        "list": [
          "Se hace snorkel y se bucea todo el año.",
          "Agua más cálida: aprox. de julio a octubre, cerca de 28–30 °C. En invierno y primavera baja a unos 22–24 °C, y a veces menos; un traje corto de neopreno se agradece.",
          "Mar más calmado: aprox. de noviembre a mayo, la temporada favorita de muchos operadores para las Marietas.",
          "Visibilidad: cambia de una semana a otra por las corrientes, el plancton y las lluvias. En temporada de lluvias (aprox. de junio a octubre) los ríos enturbian la orilla, aunque mar adentro puede estar muy claro. En Los Arcos lo normal son aprox. 6 a 15 metros.",
          "De junio a noviembre es temporada de huracanes: si la Capitanía de Puerto cierra el puerto por mal tiempo, no sale ninguna embarcación."
        ],
        "tip": "De diciembre a marzo, bajo el agua a veces se escucha el canto de las ballenas jorobadas. Mete la cabeza, quédate quieto y escucha."
      },
      {
        "h": "Reglas en las áreas protegidas",
        "list": [
          "En las Islas Marietas toda actividad turística necesita permiso de la CONANP: ve siempre con un operador autorizado.",
          "Pregunta si el tour incluye la cuota de conservación del parque (en las áreas protegidas suele pagarse con un brazalete de la CONANP) o si se paga aparte.",
          "No toques ni pises el coral, no alimentes a los peces y no te lleves nada: ni conchas, ni piedras, ni animales.",
          "Usa bloqueador biodegradable o, mejor, una playera de licra; algunos operadores piden no usar lociones ni aerosoles.",
          "En las Marietas solo se desembarca en playas autorizadas, no se permite el alcohol dentro del parque y el chaleco salvavidas se usa cuando lo pide el guía.",
          "Para buceo autónomo: certificación vigente y siempre con instructor o guía certificado."
        ]
      },
      {
        "h": "Con operador o por tu cuenta",
        "p": [
          "A Los Arcos puedes ir casi por tu cuenta: tomas el camión a Mismaloya y contratas una lancha en la playa. Pregunta si incluye equipo y chaleco, o lleva tu propio visor. También hay tours de snorkel y de paddle board que salen de la ciudad con todo incluido.",
          "A las Marietas no se puede ir por tu cuenta: siempre es con operador autorizado. Compara de dónde sale, cuánta gente lleva el barco y si incluye la Playa del Amor.",
          "Para bucear, escoge un centro de buceo con instructores certificados, revisa el equipo y di la verdad sobre tu experiencia: los sitios profundos se asignan según tu certificación."
        ],
        "tip": "Después de bucear, espera aprox. 12 a 18 horas antes de volar o de subir a la sierra (San Sebastián del Oeste o Mascota): la altura también cuenta."
      }
    ],
    "related": {
      "title": "Tours de snorkel, buceo y lanchas",
      "categories": [
        "tours",
        "yates"
      ],
      "destinations": [
        "mismaloya",
        "islas-marietas",
        "majahuitas",
        "punta-de-mita"
      ]
    },
    "links": [
      {
        "label": "Islas Marietas",
        "href": "/destinos/islas-marietas"
      },
      {
        "label": "Mismaloya",
        "href": "/destinos/mismaloya"
      },
      {
        "label": "Majahuitas",
        "href": "/destinos/majahuitas"
      },
      {
        "label": "Tour a las Islas Marietas",
        "href": "/guias/tour-islas-marietas"
      },
      {
        "label": "Las mejores playas de Puerto Vallarta",
        "href": "/guias/mejores-playas-de-puerto-vallarta"
      },
      {
        "label": "Temporada de ballenas",
        "href": "/guias/temporada-de-ballenas"
      }
    ],
    "booking": false
  },
  {
    "slug": "jardin-botanico-de-vallarta",
    "section": "guias",
    "kind": "articulo",
    "kicker": "Orquídeas, selva y río al sur de la bahía",
    "title": "Jardín Botánico de Vallarta: qué ver y cómo llegar",
    "description": "Orquídeas, senderos en la selva y un río para nadar a menos de una hora de Puerto Vallarta. Cómo llegar en camión, taxi o tour y cuánto tiempo darle.",
    "photo": "el-tuito",
    "blocks": [
      {
        "p": [
          "Pasando Mismaloya y Boca de Tomatlán, la carretera 200 deja el mar y empieza a subir a la sierra rumbo a El Tuito. En el kilómetro 24, entre encinos y selva, está el Jardín Botánico de Vallarta, uno de los paseos más tranquilos y bonitos que puedes hacer desde Puerto Vallarta.",
          "Abrió en 2005, ya en el municipio de Cabo Corrientes, a unos 400 metros sobre el nivel del mar. Se sostiene con las entradas, las membresías y los donativos de sus visitantes, no con dinero de gobierno, y se ha ganado su fama: en 2022 la American Public Garden Association le dio su premio Garden of Excellence, el primero para un jardín fuera de Estados Unidos.",
          "No esperes un parque de ciudad con pasto cortado. Es un jardín metido en la selva seca del Pacífico, con invernaderos, senderos de tierra y un río de agua clara al fondo."
        ]
      },
      {
        "h": "Qué vas a ver",
        "list": [
          "Orquídeas: son la estrella. En el conservatorio de orquídeas y plantas nativas hay cientos de especies, muchas mexicanas, y varias se reproducen en el laboratorio del propio jardín. Casi en cualquier época hay alguna en flor.",
          "Invernaderos temáticos: cactáceas, begonias, rododendros tropicales y plantas de la selva, cada uno con su colección.",
          "Árboles nativos: colecciones de encinos y magnolias, dos grupos de los que México tiene muchísimas especies.",
          "Aves y mariposas: en el jardín se han registrado más de 230 especies de aves, así que vale la pena llevar binoculares o caminar con calma.",
          "La terraza del restaurante Hacienda de Oro, con vista al valle y a la sierra, buena para comer o tomar un café a media visita."
        ]
      },
      {
        "h": "Senderos y el río",
        "p": [
          "Además de los jardines cuidados, hay senderos que se meten en la selva y bajan al río Los Horcones. Algunos son cortos y planos; otros tienen subidas, piedras y raíces, así que conviene ir con zapato cerrado.",
          "Abajo, el río forma pozas donde la gente se mete a nadar buena parte del año, bajo su propio riesgo. En temporada de lluvias trae más agua y corriente: si se ve crecido, mejor solo mojarte los pies.",
          "A veces cierran algún sendero por lluvias o mantenimiento. Pregunta en la entrada cuáles están abiertos antes de empezar a caminar."
        ]
      },
      {
        "h": "Cómo llegar",
        "list": [
          "En camión: los camiones que van a El Tuito salen de la Zona Romántica, en la esquina de Carranza y Aguacate, aprox. cada media hora. El viaje dura unos 45 minutos; dile al chofer que te bajas en el Jardín Botánico y te deja en la entrada. Lleva efectivo y, de preferencia, cambio exacto.",
          "De regreso: el camión a Puerto Vallarta se toma del otro lado de la carretera, unos metros cuesta arriba de la entrada. Pasa con la misma frecuencia, pero puede venir lleno.",
          "En taxi o app: puedes llegar en taxi o pedir un auto por app, aunque para volver es difícil conseguir uno por app. En el jardín te pueden ayudar a llamar un taxi; acuerda la tarifa antes de subirte.",
          "En auto: son unos 35 minutos desde el centro por una carretera de curvas. El jardín tiene estacionamiento.",
          "En tour: hay tours con transporte desde tu hotel y la entrada incluida; algunos lo combinan con El Tuito. Es la opción más cómoda si no quieres pensar en camiones."
        ]
      },
      {
        "h": "Cuánto tiempo y cuándo ir",
        "p": [
          "Dale medio día. En unas 3 o 4 horas, aprox., alcanzas a ver el conservatorio y los invernaderos, bajar al río, darte un chapuzón y comer sin prisas. Si te gustan las plantas o las aves, se te puede ir el día completo.",
          "Llega temprano: hace menos calor y hay más pájaros activos. De diciembre a abril, aprox., es temporada seca, el clima está más fresco y hay más visitantes. De julio a octubre, aprox., todo está verde, el río va lleno y en la tarde suele llover.",
          "Fuera de la temporada alta suele cerrar un día a la semana, así que revisa su sitio oficial antes de ir."
        ],
        "tip": "Lleva traje de baño, una toalla chica, repelente, bloqueador, agua y zapatos que se puedan enlodar. En la sierra los moscos no perdonan, sobre todo en temporada de lluvias."
      },
      {
        "h": "Combínalo con la costa sur",
        "list": [
          "Boca de Tomatlán: el pueblito donde el río llega al mar, de camino de regreso. Buen lugar para comer mariscos o, si vas temprano, tomar una panga a Las Ánimas o Yelapa y dejar el jardín para otro día.",
          "Mismaloya: playa con vista a Los Arcos, a unos minutos de Boca, para cerrar la tarde con los pies en el agua.",
          "Tirolesas en la sierra: los parques de canopy de la zona, como Los Veranos, están en la misma sierra del sur y se pueden juntar con el jardín en un día de aventura.",
          "El Tuito: siguiendo la carretera hacia el sur llegas a este pueblo de casas rojas y blancas, famoso por su raicilla, sus quesos y su panela."
        ]
      }
    ],
    "related": {
      "title": "Planes en la costa sur",
      "categories": [
        "tours",
        "restaurantes"
      ],
      "destinations": [
        "boca-de-tomatlan",
        "mismaloya",
        "el-tuito"
      ]
    },
    "links": [
      {
        "label": "Boca de Tomatlán",
        "href": "/destinos/boca-de-tomatlan"
      },
      {
        "label": "Mismaloya",
        "href": "/destinos/mismaloya"
      },
      {
        "label": "El Tuito",
        "href": "/destinos/el-tuito"
      },
      {
        "label": "Cómo llegar a Yelapa",
        "href": "/guias/como-llegar-a-yelapa"
      }
    ],
    "booking": false
  },
  {
    "slug": "tortugas-marinas-en-puerto-vallarta",
    "section": "guias",
    "kind": "articulo",
    "kicker": "De julio a diciembre, aprox.",
    "title": "Tortugas marinas en Puerto Vallarta: temporada y liberaciones",
    "description": "Qué tortugas anidan en la Bahía de Banderas, cuándo es la temporada, dónde ver una liberación de crías y cómo portarte bien en la playa.",
    "photo": "nuevo-vallarta",
    "blocks": [
      {
        "p": [
          "Cada verano, de noche, las hembras de tortuga marina salen del mar a poner sus huevos en las playas de la Bahía de Banderas. Unos 45 días después, aprox., nacen las crías y corren hacia el agua. Ver a decenas de tortuguitas cruzar la arena al atardecer es de esas cosas que no se olvidan.",
          "También es un momento delicado. Las luces, los perros, la gente y el saqueo de nidos ponen en riesgo a las crías, por eso casi todos los huevos se cuidan en campamentos tortugueros. En México todas las tortugas marinas están protegidas: desde 1990 está prohibido capturarlas o tomar sus huevos, y hacerlo es un delito federal."
        ]
      },
      {
        "h": "Qué tortugas llegan a la bahía",
        "list": [
          "Golfina: es, por mucho, la que más anida en Puerto Vallarta y la Riviera Nayarit. Es pequeña, de caparazón gris verdoso, y la mayoría de las liberaciones que verás son de esta especie.",
          "Laúd: la tortuga más grande del mundo, con caparazón de piel en lugar de escamas. Sus nidos en la bahía son raros.",
          "Carey y tortuga prieta (o negra): también se han registrado, pero en muy pocos nidos."
        ]
      },
      {
        "h": "Cuándo es la temporada",
        "p": [
          "La anidación va más o menos de junio o julio a noviembre, y en la Riviera Nayarit algunos campamentos empiezan a patrullar desde mayo. Como los huevos tardan unos 45 días en eclosionar, las liberaciones van aprox. de julio a diciembre, con algunos nidos tardíos que todavía nacen en enero o febrero.",
          "Las liberaciones casi siempre son al atardecer, cuando la arena ya está fresca y hay menos aves que se coman a las crías. Es temporada de lluvias y calor húmedo, así que cuenta con algún aguacero y con moscos."
        ]
      },
      {
        "h": "Dónde ver una liberación",
        "list": [
          "Campamento Tortuguero Boca de Tomates: en la playa de Boca de Tomates, junto al aeropuerto y cerca de Marina Vallarta. Voluntarios patrullan la playa de noche para rescatar nidos y en temporada hacen liberaciones abiertas al público, con una plática corta. Viven de donativos.",
          "Nuevo Vallarta: sus playas largas reciben muchos nidos, hay campamento tortuguero y varios hoteles de la zona organizan liberaciones con campamentos autorizados. Si te hospedas ahí, pregunta en recepción.",
          "Playas de Puerto Vallarta: de Playa de Oro a Conchas Chinas se patrulla en temporada, y algunos hoteles de la Zona Hotelera hacen liberaciones con sus huéspedes.",
          "San Pancho: el Grupo Ecológico de la Costa Verde lleva muchos años protegiendo tortugas en la Riviera Nayarit, con programa de voluntarios y educación ambiental.",
          "Mayto: si vas más lejos, en la costa de Cabo Corrientes, ya fuera de la bahía, hay un campamento que trabaja desde 2005 y combina investigación con trabajo de la comunidad."
        ]
      },
      {
        "h": "Cómo sumarte a una liberación",
        "p": [
          "No hay un calendario fijo: todo depende de cuándo eclosionan los nidos. Lo más práctico es seguir las redes sociales del campamento o preguntar en tu hotel unos días antes, y confirmar el mismo día.",
          "Llega entre 30 y 45 minutos antes de la puesta de sol para escuchar la explicación y agarrar lugar. La entrada suele ser libre o con un donativo voluntario: si puedes, deja algo, porque con eso pagan patrullajes y material. Es un plan ideal con niños, sobre todo a partir de unos seis años.",
          "Si quieres hacer más, varios campamentos reciben voluntarios para patrullar de noche o cuidar el vivero. Solo las personas registradas y autorizadas pueden manipular tortugas, así que primero tienes que inscribirte con ellos."
        ],
        "tip": "Si en una playa te ofrecen cargar o liberar tortugas sin campamento ni personal identificado, mejor no: las crías solo deben manejarlas campamentos con permiso."
      },
      {
        "h": "Reglas en la playa",
        "list": [
          "Nada de luz blanca ni flash: desorienta a las crías y las aleja del mar. Si necesitas luz, que sea roja y apuntando al suelo.",
          "No toques a las crías ni pidas cargarlas. Deja que lleguen solas al agua, aunque se tarden.",
          "No te pongas repelente ni bloqueador en las manos justo antes de la liberación, y no lleves mascotas.",
          "Quédate detrás de la línea que marca el personal y no pises las zonas marcadas: puede haber nidos debajo.",
          "No fumes ni dejes basura en la arena.",
          "Si ves una tortuga poniendo huevos, no la molestes: apaga luces, aléjate unos diez metros y avisa al campamento más cercano, a los salvavidas o a la Profepa."
        ]
      }
    ],
    "related": {
      "title": "Tours y hoteles cerca de las playas de anidación",
      "categories": [
        "tours",
        "hoteles"
      ],
      "destinations": [
        "nuevo-vallarta",
        "marina-vallarta",
        "san-pancho"
      ]
    },
    "links": [
      {
        "label": "Nuevo Vallarta",
        "href": "/destinos/nuevo-vallarta"
      },
      {
        "label": "San Pancho",
        "href": "/destinos/san-pancho"
      },
      {
        "label": "Puerto Vallarta con niños",
        "href": "/guias/vallarta-con-ninos"
      },
      {
        "label": "Temporada de ballenas",
        "href": "/guias/temporada-de-ballenas"
      }
    ],
    "booking": true
  },
  {
    "slug": "fiestas-y-eventos-de-puerto-vallarta",
    "section": "guias",
    "kind": "articulo",
    "kicker": "Calendario",
    "title": "Fiestas y eventos de Puerto Vallarta, mes por mes",
    "description": "Peregrinaciones guadalupanas, ballenas, Semana Santa, Vallarta Pride, Fiestas de Mayo, el Grito, Día de Muertos y más: el año en Puerto Vallarta.",
    "photo": "templo-de-guadalupe",
    "blocks": [
      {
        "h": "Un año con pretexto para salir",
        "p": [
          "En Puerto Vallarta casi siempre hay algo que festejar. Unas fiestas son religiosas y llenan el centro de música y antojitos; otras son de naturaleza, como la llegada de las ballenas; y otras son puro gusto, como los festivales de comida o el Pride de mayo.",
          "Aquí va el calendario que se repite cada año. Te damos fechas aproximadas porque cambian un poco de un año a otro: antes de armar tu viaje, confirma el programa en las páginas oficiales de cada evento."
        ]
      },
      {
        "h": "Diciembre: Fiestas Guadalupanas",
        "p": [
          "Del 1 al 12 de diciembre el centro vive su fiesta más grande. Cada tarde, aprox. desde las 5 y hasta pasadas las 10 de la noche, salen peregrinaciones de barrios, escuelas, empresas y gremios que caminan por la calle Juárez hasta la Parroquia de Nuestra Señora de Guadalupe, la de la corona en la torre. Hay danzas con trajes prehispánicos, banda, mariachi y carros alegóricos.",
          "Alrededor de la parroquia y la plaza se ponen puestos de tamales, atole, tostadas y duritos, además de artesanías y flores. La noche del 11 al 12 se cantan las mañanitas a la Virgen, y el 12 sale la Peregrinación de los Favorecidos, la más numerosa. En 2018 el Gobierno de Jalisco reconoció estas fiestas como patrimonio cultural inmaterial del estado."
        ]
      },
      {
        "h": "De diciembre a abril: ballenas, Cuaresma y Semana Santa",
        "p": [
          "La temporada de ballenas jorobadas va aprox. de diciembre a marzo. Llegan a la bahía de Banderas a aparearse y tener a sus crías, y los paseos de avistamiento operan con permiso federal solo durante la temporada oficial, que suele cerrar a finales de marzo. Enero y febrero son buenos meses para verlas.",
          "Semana Santa cae en marzo o abril, según el año, y es la semana de vacaciones favorita de las familias mexicanas: playas llenas, mucho ambiente y hoteles que se agotan pronto. En esas mismas semanas de Cuaresma miles de peregrinos caminan hacia Talpa de Allende, en la sierra, para visitar a la Virgen del Rosario; es una de las peregrinaciones más grandes de Jalisco."
        ]
      },
      {
        "h": "Mayo: el mes más fiestero",
        "p": [
          "Vallarta Pride suele durar una semana en la segunda mitad de mayo, con desfile, conciertos, eventos culturales y fiestas en la playa; el desfile termina en la Zona Romántica y reúne a miles de personas de México y del extranjero.",
          "Casi al mismo tiempo arrancan las Fiestas de Mayo, la feria de la ciudad: conciertos de regional mexicano, juegos mecánicos, artesanías y comida típica de Jalisco, aprox. de mediados de mayo a inicios de junio; en los últimos años se ha puesto en un recinto junto al Centro Internacional de Convenciones. El 31 de mayo se celebra el aniversario de Puerto Vallarta, que es municipio desde 1918, con eventos en el centro.",
          "Mayo también trae el festival de danza folclórica Vallarta Azteca, a principios de mes, y el Restaurant Week, cuando decenas de restaurantes de la bahía ofrecen menús de tres tiempos a precio fijo, aprox. de mediados de mayo a junio."
        ]
      },
      {
        "h": "Septiembre: noche mexicana",
        "p": [
          "La noche del 15 de septiembre el presidente municipal da el Grito de Independencia desde la Presidencia Municipal, frente a la Plaza de Armas, aprox. a las 11 de la noche. El malecón se llena de familias, banderas y antojitos, y suele haber fuegos artificiales. La mañana del 16 hay ceremonia cívica y desfile por el centro.",
          "Es temporada baja y de lluvias, así que hay menos turismo y más ambiente local. Ten en cuenta que de junio a noviembre es temporada de huracanes en el Pacífico: revisa el pronóstico antes de viajar."
        ]
      },
      {
        "h": "Noviembre: Día de Muertos, chefs y pesca",
        "p": [
          "Del 31 de octubre al 2 de noviembre la ciudad pone altares en el centro y el malecón, hay desfile de catrinas y las familias visitan los panteones. Puerto Vallarta forma parte del Festival de las Almas de Jalisco y ha levantado en el malecón una catrina monumental que tuvo el récord Guinness como la más alta del mundo.",
          "A mediados de noviembre llega el Festival Gourmet International, que se hace cada año desde 1995: durante unos diez días, chefs invitados de varios países cocinan menús especiales en restaurantes de Puerto Vallarta y la Riviera Nayarit. Las cenas más buscadas se llenan, así que reserva con tiempo.",
          "Por esas mismas fechas el Club de Pesca de Puerto Vallarta organiza su Torneo Internacional de Pesca, con casi 70 ediciones, en Marina Vallarta. El marlín y el atún son las presas estrella; aunque no pesques, ver el pesaje en el muelle es todo un espectáculo."
        ]
      },
      {
        "h": "El calendario en corto",
        "list": [
          "Enero a marzo: ballenas jorobadas en la bahía (temporada aprox. de diciembre a marzo).",
          "Marzo o abril: Semana Santa y peregrinaciones a Talpa de Allende.",
          "Mayo: Vallarta Pride, Fiestas de Mayo, Vallarta Azteca, Restaurant Week y aniversario de la ciudad (31 de mayo).",
          "15 y 16 de septiembre: Grito de Independencia y desfile.",
          "31 de octubre al 2 de noviembre: Día de Muertos.",
          "Mediados de noviembre: Festival Gourmet International y Torneo Internacional de Pesca.",
          "1 al 12 de diciembre: Fiestas Guadalupanas."
        ]
      },
      {
        "tip": "Para Semana Santa, Vallarta Pride, el puente del Grito y las fiestas de fin de año reserva hotel con semanas de anticipación. Y durante las Fiestas Guadalupanas el centro se cierra al tráfico por las tardes: llega caminando o en taxi y deja el coche lejos."
      }
    ],
    "related": {
      "title": "Planea tu viaje",
      "categories": [
        "hoteles",
        "restaurantes",
        "tours"
      ],
      "destinations": [
        "centro",
        "zona-romantica",
        "marina-vallarta",
        "talpa-de-allende"
      ]
    },
    "links": [
      {
        "label": "Temporada de ballenas",
        "href": "/guias/temporada-de-ballenas"
      },
      {
        "label": "Puerto Vallarta LGBT+",
        "href": "/guias/vallarta-lgbt"
      },
      {
        "label": "Cuándo ir: clima por mes",
        "href": "/planea/cuando-ir"
      },
      {
        "label": "Talpa de Allende",
        "href": "/destinos/talpa-de-allende"
      },
      {
        "label": "Centro y Malecón",
        "href": "/destinos/centro"
      },
      {
        "label": "Semana Santa 2027",
        "href": "/guias/semana-santa-en-puerto-vallarta"
      },
      {
        "label": "Vallarta Pride 2027",
        "href": "/guias/vallarta-pride"
      },
      {
        "label": "Restaurant Week 2027",
        "href": "/guias/restaurant-week-puerto-vallarta"
      }
    ],
    "booking": true
  },
  {
    "slug": "raicilla-y-tequila",
    "section": "guias",
    "kind": "articulo",
    "kicker": "Destilados de la región",
    "title": "Raicilla y tequila: los destilados de Puerto Vallarta y la sierra",
    "description": "Qué es la raicilla, su denominación de origen, en qué se distingue del tequila y del mezcal, dónde se hace y cómo probarla con calma. Solo para adultos.",
    "photo": "el-tuito",
    "blocks": [
      {
        "p": [
          "Todo mundo conoce el tequila, pero en la costa y la sierra que rodean Puerto Vallarta hay otro destilado de agave con mucha historia: la raicilla. Durante generaciones se hizo en pequeñas tabernas familiares, casi a escondidas, y hoy tiene denominación de origen propia.",
          "Esta guía es para mayores de edad (en México, 18 años). La idea es probar despacio, conocer a quien lo hace y disfrutar sin excesos."
        ]
      },
      {
        "h": "Qué es la raicilla",
        "p": [
          "La raicilla es un destilado de agave de la Sierra Occidental y la costa de Jalisco. Se hace con varias especies de agave, pero nunca con el agave azul del tequila. Las más comunes son Agave maximiliana, Agave inaequidens, Agave angustifolia y Agave rhodacantha.",
          "El 28 de junio de 2019 se publicó en el Diario Oficial de la Federación la declaratoria de su Denominación de Origen. Solo puede llamarse raicilla la que se produce en 17 municipios: 16 de Jalisco, entre ellos Puerto Vallarta, Cabo Corrientes, Tomatlán, Mascota, San Sebastián del Oeste y Talpa de Allende, y uno de Nayarit, Bahía de Banderas.",
          "¿Y el nombre? Cuenta la historia popular que en la época colonial, cuando los destilados de agave estaban gravados o perseguidos, los productores lo llamaban \"raicilla\" para despistar a las autoridades. Es una bebida fuerte: por norma va de 35 a 55 % de alcohol, y muchas pasan de 45 %."
        ]
      },
      {
        "h": "Raicilla, tequila y mezcal: en qué se distinguen",
        "p": [
          "En sentido amplio, los tres son destilados de agave. La diferencia está en qué agave se usa, dónde se produce y cómo se hace, y cada uno tiene su propia denominación de origen."
        ],
        "list": [
          "Tequila: solo con Agave tequilana Weber variedad azul. Su denominación de origen existe desde 1974 y abarca todo Jalisco y algunos municipios de Guanajuato, Michoacán, Nayarit y Tamaulipas. La mayoría se hace a escala industrial.",
          "Mezcal: tiene su propia denominación de origen desde 1994, con Oaxaca como su estado más famoso. Se hace con muchos agaves y la piña suele cocerse en hornos bajo tierra, de ahí su sabor ahumado.",
          "Raicilla: agaves silvestres o de cultivo distintos al azul, producción pequeña y artesanal, y sabores que van de lo herbal y verde a lo frutal. Suele ser menos ahumada que el mezcal, aunque depende de cada productor."
        ]
      },
      {
        "h": "De costa y de sierra",
        "p": [
          "La denominación reconoce dos estilos. La raicilla de costa, de lugares como Cabo Corrientes y Tomatlán, suele hacerse con Agave angustifolia y Agave rhodacantha; la piña se cuece en hornos bajo tierra y muchas tabernas destilan en alambiques tipo filipino, hechos con troncos ahuecados de árbol.",
          "La raicilla de sierra, de Mascota, San Sebastián del Oeste y Talpa de Allende, usa sobre todo Agave maximiliana y Agave inaequidens, se cuece en hornos sobre la tierra y se destila en alambiques de cobre. Además del estilo, la etiqueta te dice la clase: joven o blanca, madurada en vidrio, reposada o añeja en madera, y abocada, cuando lleva otros ingredientes."
        ]
      },
      {
        "h": "Dónde se hace cerca de Puerto Vallarta",
        "p": [
          "El Tuito, cabecera de Cabo Corrientes, está aprox. a una hora al sur por la carretera 200 y es tierra de raicilla de costa; muchas tabernas están en ranchos alejados, así que lo más fácil es ir con alguien que conozca la zona.",
          "En la sierra, Mascota es la casa del Consejo Mexicano Promotor de la Raicilla, que a finales de noviembre organiza el Festival del Día Internacional de la Raicilla. San Sebastián del Oeste y Talpa de Allende también están dentro de la denominación: pregunta por raicilla local en sus tiendas del centro.",
          "Sin salir de la ciudad, el Festival de Raicilla Damajuana suele hacerse en marzo en la Isla del Río Cuale, con catas, coctelería y música en vivo. Y muchos restaurantes y bares de Puerto Vallarta ya tienen raicilla en su carta."
        ]
      },
      {
        "h": "Cómo probarla con calma",
        "list": [
          "Sírvela sola, a temperatura ambiente, en copita, caballito o jícara.",
          "Toma sorbos pequeños: primero huele, luego deja que se abra en la boca. No es para tomarse de golpe.",
          "Acompaña cada copa con agua y algo de comer.",
          "Compra botellas cerradas y etiquetadas, en tiendas establecidas o directo con el productor; evita destilados a granel de origen dudoso.",
          "Si vas a manejar, no tomes. En la sierra y la costa las carreteras tienen curvas: el que maneja, no prueba.",
          "No la recomendamos a menores de edad, embarazadas ni a quien toma medicamentos que no se llevan con el alcohol."
        ]
      },
      {
        "h": "Catas de tequila en Puerto Vallarta",
        "p": [
          "Si prefieres empezar por lo conocido, en el centro hay salas de cata donde un guía te explica las diferencias entre tequilas y te sirve varios para comparar; algunas incluyen también mezcal y raicilla. Otra opción son los tours por la ciudad que pasan a una destilería cercana para ver cómo se cuece y se destila el agave.",
          "En la etiqueta fíjate en dos cosas. \"100 % de agave\" quiere decir que todo el azúcar viene del agave azul; si solo dice \"tequila\", puede llevar otros azúcares. Y la clase: el blanco casi no reposa, el reposado pasa al menos dos meses en barrica de roble, el añejo al menos un año y el extra añejo al menos tres."
        ]
      },
      {
        "tip": "Si sales a El Tuito o a los pueblos de la sierra, compra tu botella y ábrela de regreso en el hotel. Así disfrutas el camino, apoyas al productor y nadie maneja después de tomar."
      }
    ],
    "related": {
      "title": "Para seguir explorando",
      "categories": [
        "tours",
        "restaurantes"
      ],
      "destinations": [
        "el-tuito",
        "mascota",
        "san-sebastian-del-oeste",
        "talpa-de-allende"
      ]
    },
    "links": [
      {
        "label": "El Tuito",
        "href": "/destinos/el-tuito"
      },
      {
        "label": "Mascota",
        "href": "/destinos/mascota"
      },
      {
        "label": "San Sebastián del Oeste",
        "href": "/destinos/san-sebastian-del-oeste"
      },
      {
        "label": "Ruta de Pueblos Mágicos de la sierra",
        "href": "/rutas/pueblos-magicos-de-la-sierra"
      },
      {
        "label": "Fiestas y eventos del año",
        "href": "/guias/fiestas-y-eventos-de-puerto-vallarta"
      }
    ],
    "booking": false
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
    links: [{ label: 'San Valentín 2027', href: '/guias/san-valentin-en-puerto-vallarta' }],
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
    links: [{ label: 'Zona Romántica', href: '/destinos/zona-romantica' }, { label: 'Vallarta Pride 2027', href: '/guias/vallarta-pride' }],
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
  {
    "slug": "donde-comer-en-puerto-vallarta",
    "section": "guias",
    "kind": "articulo",
    "kicker": "Tacos, mariscos y cocina de autor",
    "title": "Dónde comer en Puerto Vallarta: de la taquería a la cena especial",
    "description": "Dónde comer en Puerto Vallarta y la Riviera Nayarit: tacos al pastor, mariscos frente al mar, desayunos clásicos y cocina de autor, con cada lugar comprobado.",
    "photo": "tacos",
    "blocks": [
      {
        "p": [
          "En Puerto Vallarta se come bien a cualquier precio. La mayor parte de los restaurantes está en la Zona Romántica y el Centro, a unas cuadras del malecón y de Playa Los Muertos, pero la Riviera Nayarit tiene lo suyo: mariscos en Bucerías, la marina de La Cruz y la cocina de autor de San Pancho y Punta de Mita.",
          "Esta lista sale de nuestras fichas: cada lugar se comprobó en su sitio o sus redes. Los horarios y los precios cambian, así que revísalos en la ficha antes de ir."
        ]
      },
      {
        "h": "Tacos y comida barata",
        "places": [
          {
            "slug": "pancho-s-takos",
            "name": "Pancho's Takos",
            "text": "Tacos al pastor al carbón en Basilio Badillo desde 1989, con fila en la banqueta y pago solo en efectivo."
          },
          {
            "slug": "pepe-s-tacos",
            "name": "Pepe's Tacos",
            "text": "Taquería de esquina en la colonia 5 de Diciembre, de las pocas que siguen abiertas hasta la madrugada."
          },
          {
            "slug": "sonorita-olas-altas",
            "name": "Sonorita Olas Altas",
            "text": "Pastor, alambres y huaraches en la Zona Romántica, con hongos al pastor para quien no come carne."
          },
          {
            "slug": "mariscos-cisneros",
            "name": "Mariscos Cisneros",
            "text": "Marisquería de barrio en la parte alta de la Zona Romántica, donde comen mariscos los vecinos."
          },
          {
            "slug": "marys-sayulita",
            "name": "Mary's (Sayulita)",
            "text": "Fonda con tacos de pescado y camarón en tortilla hecha a mano, en el centro del pueblo."
          }
        ],
        "tip": "Los tacos se comen de noche: la mayoría de las taquerías abre en la tarde. Lleva efectivo, porque muchas no aceptan tarjeta."
      },
      {
        "h": "Mariscos con los pies en la arena",
        "places": [
          {
            "slug": "el-barracuda",
            "name": "El Barracuda",
            "text": "Tacos, ceviches y aguachiles estilo mercadito sobre Playa Camarones, de cara al atardecer."
          },
          {
            "slug": "tuna-azul",
            "name": "Tuna Azul",
            "text": "Atún fresco en tostadas, ceviches y aguachiles en una terraza de Olas Altas."
          },
          {
            "slug": "joe-jacks-fish-shack",
            "name": "Joe Jack's Fish Shack",
            "text": "Pescado y mariscos con terraza en la azotea, en Basilio Badillo desde 2005."
          },
          {
            "slug": "mar-y-sol-bucerias",
            "name": "Mar y Sol (Bucerías)",
            "text": "Pescado zarandeado, langosta y pulpo a las brasas bajo palapa frente al mar, de la misma familia desde 1993."
          },
          {
            "slug": "la-peska",
            "name": "La Peska (La Cruz)",
            "text": "Mariscos con vista a los barcos, en el club de yates de la marina de La Cruz de Huanacaxtle."
          },
          {
            "slug": "barracuda-san-pancho",
            "name": "Barracuda Cocina del Mar (San Pancho)",
            "text": "Tostadas de atún, ceviche verde y tacos de pescado en la calle principal del pueblo."
          }
        ]
      },
      {
        "h": "Desayunos",
        "places": [
          {
            "slug": "the-pancake-house",
            "name": "The Pancake House",
            "text": "Hot cakes y waffles en Basilio Badillo desde 1987; los fines de semana hay fila."
          },
          {
            "slug": "fredy-s-tucan",
            "name": "Fredy's Tucán",
            "text": "Desayunos mexicanos y americanos con pan de la casa, uno de los clásicos de la Zona Romántica."
          },
          {
            "slug": "la-palapa",
            "name": "La Palapa",
            "text": "Desayuno frente al mar en Playa Los Muertos, bajo la palapa que abrió en 1959."
          }
        ]
      },
      {
        "h": "Para una cena especial",
        "places": [
          {
            "slug": "cafe-des-artistes",
            "name": "Café des Artistes",
            "text": "La casa del chef Thierry Blouet en el Centro desde 1990: técnica francesa con ingredientes mexicanos."
          },
          {
            "slug": "tintoque",
            "name": "Tintoque",
            "text": "Menú de degustación de \"cocina de la bahía\" del chef Joel Ornelas, en una casona de la Zona Romántica."
          },
          {
            "slug": "la-leche",
            "name": "La Leche",
            "text": "Cocina de autor en un salón todo blanco de la Zona Hotelera, con una carta que cambia con el producto local."
          },
          {
            "slug": "le-kliff",
            "name": "Le Kliff",
            "text": "Cena bajo una palapa sobre un acantilado al sur de la ciudad, pensada para aniversarios y propuestas."
          },
          {
            "slug": "tuna-blanca",
            "name": "Tuna Blanca (Punta de Mita)",
            "text": "Mariscos de autor frente a la playa de El Anclote, también de Thierry Blouet."
          },
          {
            "slug": "ikan-cocina-marina",
            "name": "Ikan Cocina Marina (San Pancho)",
            "text": "Pescado de anzuelo y verduras de granjas cercanas en un local chico: conviene reservar."
          }
        ]
      },
      {
        "h": "Para variar",
        "places": [
          {
            "slug": "planeta-vegetariano",
            "name": "Planeta Vegetariano",
            "text": "Bufé vegetariano, casi todo vegano, a unas cuadras de la Parroquia de Guadalupe."
          },
          {
            "slug": "barcelona-tapas",
            "name": "Barcelona Tapas",
            "text": "Tapas y paella en una terraza con vista a la bahía, con flamenco algunas noches."
          },
          {
            "slug": "canto-modern-cantonese-bistro",
            "name": "Canto",
            "text": "Cocina cantonesa en la Zona Romántica, para descansar unos días de la comida mexicana."
          }
        ]
      }
    ],
    "related": {
      "title": "Más restaurantes de la bahía",
      "categories": [
        "restaurantes"
      ]
    },
    "links": [
      {
        "label": "Ruta del taco",
        "href": "/rutas/ruta-del-taco"
      },
      {
        "label": "Todos los restaurantes",
        "href": "/que-hacer/restaurantes"
      },
      {
        "label": "Zona Romántica",
        "href": "/destinos/zona-romantica"
      },
      {
        "label": "Restaurant Week 2027",
        "href": "/guias/restaurant-week-puerto-vallarta"
      }
    ],
    "booking": false
  }, // booking: false: varios lugares sirven alcohol y Booking prohíbe aparecer junto a eso
  {
    "slug": "vida-nocturna-en-puerto-vallarta",
    "section": "guias",
    "kind": "articulo",
    "kicker": "Antros, azoteas y cabaret",
    "title": "Vida nocturna en Puerto Vallarta: dónde salir de noche",
    "description": "Dónde salir de noche en Puerto Vallarta: los antros del malecón, bares en azoteas, coctelería, cerveza artesanal, rock en vivo, cabaret, bares LGBT+ y Sayulita.",
    "photo": "malecon-atardecer",
    "blocks": [
      {
        "p": [
          "La noche de Puerto Vallarta se reparte en dos zonas a diez minutos caminando: el malecón del Centro, con los antros grandes frente al mar, y la Zona Romántica, con azoteas, cervecerías, cabarets y la calle Lázaro Cárdenas, donde se juntan casi todos los bares LGBT+ de la ciudad. En la Riviera Nayarit, Sayulita es la que más se mueve de noche.",
          "Los lugares de esta lista se comprobaron en su sitio o sus redes. Los días de fiesta, los shows y los códigos de vestimenta cambian: revisa la ficha antes de ir."
        ]
      },
      {
        "h": "Bailar en el malecón",
        "places": [
          {
            "slug": "mandala-nightclub",
            "name": "Mandala",
            "text": "El antro de la fachada abierta a la bahía: DJ, mesas con servicio de botella y ropa casual arreglada."
          },
          {
            "slug": "la-vaquita",
            "name": "La Vaquita",
            "text": "Fiesta sin formalidades, con reguetón, hip hop y gente bailando en las mesas."
          },
          {
            "slug": "zoo-bar-y-nightclub",
            "name": "Zoo",
            "text": "Decoración de safari y ambiente casual, en la misma cuadra que los otros dos."
          },
          {
            "slug": "la-santa-vallarta",
            "name": "La Santa",
            "text": "En la Zona Hotelera y el más formal del grupo: abre viernes y sábado y se llena pasada la medianoche."
          }
        ],
        "tip": "La noche empieza tarde: los antros se llenan después de la medianoche. Para moverte de regreso, pide taxi o Uber en lugar de caminar por calles solas."
      },
      {
        "h": "Coctelería y mezcal",
        "places": [
          {
            "slug": "el-colibri-cocktail-bar",
            "name": "El Colibrí",
            "text": "Patio con plantas y velas tipo speakeasy, cócteles de autor con mezcal y raicilla."
          },
          {
            "slug": "bar-morelos",
            "name": "Bar Morelos",
            "text": "Mezcalería de dos pisos en el Centro que sigue abierta cuando el malecón ya se vació."
          }
        ]
      },
      {
        "h": "Azoteas con vista",
        "places": [
          {
            "slug": "the-top-sky-bar",
            "name": "The Top Sky Bar",
            "text": "En el piso 13 del Almar, con vista a la bahía y shows de drag."
          },
          {
            "slug": "ik-mixology-bar-y-cuisine",
            "name": "iK Mixology Bar",
            "text": "Cócteles de autor en la azotea del hotel Playa Los Arcos, frente a Playa Los Muertos."
          },
          {
            "slug": "twisted-palms-lounge",
            "name": "Twisted Palms",
            "text": "Martinis al gusto en una azotea tranquila cerca del río Cuale, para antes de cenar."
          }
        ]
      },
      {
        "h": "Cerveza artesanal y música en vivo",
        "places": [
          {
            "slug": "los-muertos-brewing",
            "name": "Los Muertos Brewing",
            "text": "La primera cervecería artesanal de Puerto Vallarta, de 2012, con pizza al horno de leña."
          },
          {
            "slug": "monzon-brewing-co",
            "name": "Monzón Brewing",
            "text": "Toda su cerveza hecha en casa desde 2017, con vuelos para probarlas."
          },
          {
            "slug": "roxy-rock-house",
            "name": "Roxy Rock House",
            "text": "Más de 20 años de rock: una banda en vivo cada noche."
          },
          {
            "slug": "garbo-piano-bar",
            "name": "Garbo Piano Bar",
            "text": "Piano en vivo, martinis y luz baja, más de platicar que de bailar."
          }
        ]
      },
      {
        "h": "Cabaret y bares LGBT+",
        "places": [
          {
            "slug": "the-palm-cabaret-and-bar",
            "name": "The Palm Cabaret",
            "text": "Drag cantado en vivo, musicales y comedia desde el año 2000, en una sala de unas 150 butacas."
          },
          {
            "slug": "la-noche-bar",
            "name": "La Noche",
            "text": "Tres pisos en Lázaro Cárdenas, con drag y un jardín en la azotea: buen lugar para empezar."
          },
          {
            "slug": "cc-slaughters",
            "name": "CC Slaughters",
            "text": "La pista grande de la calle, con show casi todas las noches; se llena tarde."
          },
          {
            "slug": "mantamar-beach-club",
            "name": "Mantamar Beach Club",
            "text": "Club de playa solo para adultos con DJ los fines de semana y fiestas de alberca en temporada."
          },
          {
            "slug": "blue-chairs-beach-club",
            "name": "Blue Chairs",
            "text": "El tramo de playa de la comunidad desde los noventa; al atardecer, la fiesta sube a la azotea."
          }
        ]
      },
      {
        "h": "Sayulita de noche",
        "places": [
          {
            "slug": "bar-don-pato",
            "name": "Bar Don Pato",
            "text": "Donde termina la noche del pueblo: cumbia, rock y DJ a unos pasos de la plaza."
          },
          {
            "slug": "latitude-20-sayulita",
            "name": "Latitude 20",
            "text": "Música al atardecer, karaoke y bandas en vivo, a una cuadra de la playa."
          },
          {
            "slug": "bar-miramar-sayulita",
            "name": "Bar Miramar",
            "text": "Margaritas de fruta fresca en la arena de Playa Norte para ver el atardecer."
          }
        ]
      }
    ],
    "related": {
      "title": "Más bares de la bahía",
      "categories": [
        "bares"
      ]
    },
    "links": [
      {
        "label": "Puerto Vallarta LGBT+",
        "href": "/guias/vallarta-lgbt"
      },
      {
        "label": "Todos los bares",
        "href": "/que-hacer/bares"
      },
      {
        "label": "Zona Romántica",
        "href": "/destinos/zona-romantica"
      }
    ],
    "booking": false
  }, // booking: false: bares (Booking prohíbe contenido de alcohol)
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
    links: [
      { label: 'Temporada de ballenas', href: '/guias/temporada-de-ballenas' },
      { label: 'San Valentín 2027', href: '/guias/san-valentin-en-puerto-vallarta' },
      { label: 'Semana Santa 2027', href: '/guias/semana-santa-en-puerto-vallarta' },
    ],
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
  {
    "slug": "supermercados-farmacias-y-emergencias",
    "section": "planea",
    "kicker": "Planea tu viaje",
    "title": "Supermercados, farmacias y emergencias en Puerto Vallarta",
    "description": "Dónde hacer la compra, farmacias 24 horas, hospitales con urgencias, números de emergencia, chip de celular, agua y propinas en Puerto Vallarta y la Riviera Nayarit.",
    "photo": "malecon-palmeras",
    "blocks": [
      {
        "p": [
          "Lo práctico para quien llega a un condominio o a una casa: dónde comprar, qué hacer si alguien se enferma y lo que conviene saber de dinero, teléfono y agua. Las sucursales y los servicios salen de los sitios de cada cadena y hospital (consultados en diciembre de 2026); los horarios cambian, así que revísalos antes de ir."
        ]
      },
      {
        "h": "Supermercados",
        "p": [
          "La Zona Romántica no tiene supermercado grande: ahí se compra en el mercado de la colonia Emiliano Zapata, en fruterías y en tiendas de abarrotes. Las tiendas grandes de Puerto Vallarta están en el corredor de las avenidas Francisco Villa y Francisco Medina Ascencio, entre Fluvial y la Zona Hotelera Norte, a 15 o 20 minutos en taxi del centro."
        ],
        "list": [
          "Fluvial y Zona Hotelera: La Comer Vallarta Fluvial (Av. Francisco Villa 1285), Costco (Fluvial 134), Walmart Supercenter (Av. Francisco Villa 1526 y Blvd. Francisco Medina Ascencio 2900), Sam's Club (Medina Ascencio 2880, para socios) y Soriana Híper (Plaza Caracol y Pitillal).",
          "Marina Vallarta: Soriana Híper Vallarta Marina, sobre Medina Ascencio.",
          "Nuevo Vallarta y Bahía de Banderas: Walmart Supercenter (Av. Tepic 430) y Sam's Club (carretera federal 200).",
          "Bucerías (Flamingos): La Comer Nuevo Vallarta y Soriana Híper, frente a frente sobre la carretera 200, al sur del pueblo.",
          "La Cruz, Punta de Mita, Sayulita y San Pancho no tienen supermercados de cadena: hay minisúpers, fruterías y los mercados de productores de cada semana. Para una compra grande, lo más cercano está en Bucerías."
        ],
        "tip": "Los mercados de los sábados en Olas Altas, del viernes en Sayulita o del domingo en La Cruz tienen pan, fruta, verdura y comida hecha. Están en el calendario de eventos."
      },
      {
        "h": "Farmacias 24 horas",
        "p": [
          "Farmacias Guadalajara publica cuáles de sus sucursales abren las 24 horas. En la zona turística:"
        ],
        "list": [
          "Zona Romántica: Insurgentes 261.",
          "Centro: Benito Juárez 569.",
          "Zona Hotelera: Blvd. Francisco Medina Ascencio 1951 y 2940 (esta, cerca de la Marina).",
          "Fluvial: Av. Fluvial 213 y Francisco Villa 1300.",
          "Nuevo Vallarta: Blvd. Nayarit 31.",
          "Bucerías (Flamingos): carretera federal Compostela–Puerto Vallarta 598.",
          "Sayulita, San Pancho, La Cruz y Punta de Mita no tienen Farmacias Guadalajara; hay farmacias locales con horario más corto. De noche, la más cercana está en Bucerías."
        ]
      },
      {
        "h": "Hospitales con urgencias",
        "list": [
          "Hospital CMQ City Center, en la Zona Romántica: urgencias abiertas las 24 horas.",
          "Hospital CMQ Premiere, Av. Francisco Villa 1749: urgencias abiertas las 24 horas.",
          "Hospital CMQ Riviera Nayarit: urgencias abiertas las 24 horas.",
          "Hospiten Puerto Vallarta (antes Amerimed), Blvd. Francisco Medina Ascencio 3970, en la Marina: hospital privado con área de urgencias.",
          "Públicos: el Hospital General de Zona 42 del IMSS (Medina Ascencio y Melchor Ocampo) y el Hospital Regional de Puerto Vallarta, de la Secretaría de Salud de Jalisco. Los dos tienen urgencias."
        ],
        "tip": "Los hospitales privados piden pago o una garantía con tarjeta al ingresar. Si tienes seguro de viaje, llama primero a tu aseguradora: muchas tienen convenio con hospitales de aquí."
      },
      {
        "h": "Números de emergencia",
        "list": [
          "911: policía, ambulancia y bomberos en todo México. Funciona aunque tu línea no esté registrada.",
          "078: Ángeles Verdes de la Secretaría de Turismo, ayuda en carretera y orientación para turistas, gratis.",
          "089: denuncia anónima, gratis y las 24 horas.",
          "Profeco (quejas como consumidor): 800 468 8722."
        ]
      },
      {
        "h": "Chip de celular",
        "p": [
          "Desde el 9 de enero de 2026, toda línea nueva en México se registra con una identificación; los extranjeros, con su pasaporte vigente. Sin registro, la línea solo puede llamar a emergencias. Si usas el roaming de tu compañía o una eSIM extranjera, no tienes que registrar nada.",
          "Telcel tiene dos centros de atención en Puerto Vallarta: en el centro comercial Galerías Vallarta y en Blvd. Francisco Medina Ascencio 1720. Lleva tu pasaporte."
        ]
      },
      {
        "h": "Agua",
        "p": [
          "El organismo del agua de Puerto Vallarta (SEAPAL) tiene certificada la calidad sanitaria de su red, pero el agua pasa por los tinacos y cisternas de cada edificio antes de llegar a la llave. Para tomar, usa agua embotellada, de garrafón o filtrada: pregunta en tu hotel o a tu anfitrión. Los garrafones de 20 litros se compran en el súper y en las purificadoras, y muchas los llevan a domicilio."
        ]
      },
      {
        "h": "Cajeros y dinero",
        "list": [
          "Usa cajeros dentro de bancos o de plazas comerciales, en lugares iluminados.",
          "El cajero tiene que mostrar la comisión en pantalla antes de que confirmes.",
          "No aceptes ayuda de desconocidos en el cajero, aunque te ofrezcan \"limpiar\" la tarjeta.",
          "Si una terminal o un cajero te ofrece cobrarte en tu moneda, elige pesos.",
          "Cambia dinero en bancos o casas de cambio establecidas, no en la calle."
        ]
      },
      {
        "h": "Propinas",
        "p": [
          "En México la propina es voluntaria: la Profeco recuerda que ningún negocio puede exigirla, fijar su monto ni cobrarla sin que tú estés de acuerdo. La costumbre en restaurantes y bares es dejar entre 10 y 15 % si te atendieron bien. Revisa que la cuenta no traiga ya un cargo por servicio."
        ]
      }
    ]
  },
  // Datos y fuentes de estas dos: docs/web/plan-temporada-alta.md. Llevan fechas de 2027: cambiarlas cada año.
  {
    slug: 'san-valentin-en-puerto-vallarta',
    section: 'guias',
    kind: 'articulo',
    kicker: 'Del 12 al 14 de febrero de 2027',
    title: 'San Valentín en Puerto Vallarta 2027: planes en pareja',
    description: 'El 14 de febrero de 2027 cae en domingo. Cenas con show, velero al atardecer, ballenas y en qué zona hospedarse en Puerto Vallarta.',
    photo: 'atardecer-bahia',
    blocks: [
      {
        p: [
          'En 2027 el 14 de febrero cae en domingo y no es puente: el fin de semana va del viernes 12 al domingo 14. Es temporada seca, con unos 28 °C de día y 17 °C de noche, y las ballenas jorobadas siguen en la bahía.',
          'También es temporada alta de invierno. Aparta primero el hotel y la cena del domingo; lo demás se acomoda alrededor.',
        ],
      },
      {
        h: 'Cenas con show ese fin de semana',
        list: [
          'Marc Dupré en Mozzamare, Nuevo Nayarit, domingo 14: puertas a las 17:30, cena a las 19:00 y concierto a las 20:00. Se vende con cena o solo el concierto.',
          'LUDÕ, cena con espectáculo: viernes 12 a las 19:00, sábado 13 a las 17:00 y a las 20:45, y domingo 14 a las 19:00.',
        ],
      },
      {
        h: 'De día, en pareja',
        list: [
          'Ver ballenas: la temporada autorizada termina el 23 de marzo y febrero es de los mejores meses. Los paseos de la mañana suelen tener el mar más tranquilo.',
          'Navegar en velero al atardecer. En esas fechas el sol se mete poco antes de las 19:00.',
          'Pasar el día en Yelapa o Las Ánimas, playas a las que se llega en lancha.',
          'Caminar el Malecón, del centro a la Zona Romántica, cuando baja el sol.',
        ],
      },
      {
        h: 'Un fin de semana, en orden',
        list: [
          'Viernes: llegada, paseo por el Malecón y cena cerca del hotel.',
          'Sábado: ballenas en la mañana, playa en la tarde y cena con show.',
          'Domingo: desayuno sin prisa, playa o spa, velero al atardecer y cena.',
        ],
      },
      {
        h: 'En qué zona quedarse',
        list: [
          'Zona Romántica: para ir a pie a la playa y a cenar. Es la más animada de noche.',
          'Centro: calles empedradas, vistas a la bahía y el Malecón a unos pasos.',
          'Conchas Chinas y la costa sur: más silencio y playas chicas. Vas a necesitar taxi.',
          'Nuevo Vallarta: hoteles grandes frente a una playa larga. Es lo práctico si van al concierto de Mozzamare.',
        ],
      },
      { tip: 'Si van a cenar a Nuevo Nayarit y se hospedan en Puerto Vallarta, dejen apartado el regreso: son zonas distintas y esa noche habrá más gente pidiendo auto.' },
    ],
    faqs: [
      { q: '¿El 14 de febrero de 2027 es puente?', a: 'No. Cae en domingo y el lunes 15 es laborable. El puente de febrero es antes, del 30 de enero al 1 de febrero.' },
      { q: '¿Hay ballenas en San Valentín?', a: 'Sí. La temporada autorizada para verlas en la Bahía de Banderas va del 8 de diciembre de 2026 al 23 de marzo de 2027.' },
      { q: '¿Qué clima hace en febrero en Puerto Vallarta?', a: 'Alrededor de 28 °C de día y 17 °C de noche, casi sin lluvia. Lleven algo ligero para la noche, sobre todo si van en barco.' },
      { q: '¿Hay un evento del Ayuntamiento por San Valentín?', a: 'Al 29 de diciembre de 2026 no encontramos ninguno anunciado para 2027. Si sale, lo agregamos aquí.' },
    ],
    related: { title: 'Hoteles para ese fin de semana', categories: ['hoteles'], destinations: ['zona-romantica', 'centro', 'mismaloya', 'nuevo-vallarta'] },
    links: [
      { label: 'Puerto Vallarta en pareja', href: '/guias/vallarta-en-pareja' },
      { label: 'Temporada de ballenas', href: '/guias/temporada-de-ballenas' },
      { label: 'Dónde hospedarse', href: '/guias/donde-hospedarse-en-puerto-vallarta' },
      { label: 'Luna de miel', href: '/guias/luna-de-miel' },
    ],
    booking: true,
  },
  {
    slug: 'semana-santa-en-puerto-vallarta',
    section: 'guias',
    kind: 'articulo',
    kicker: 'Del 22 de marzo al 4 de abril de 2027',
    title: 'Semana Santa en Puerto Vallarta 2027: fechas y playas',
    description: 'Fechas de Semana Santa y Pascua 2027 en Puerto Vallarta: qué tan lleno se pone, qué playas escoger, reglas, viacrucis y cuándo reservar.',
    photo: 'bahia-de-banderas',
    blocks: [
      {
        p: [
          'En 2027 la Semana Santa va del lunes 22 al domingo 28 de marzo, y la de Pascua del 29 de marzo al 4 de abril. Las escuelas vuelven el lunes 5 de abril. Los días más llenos suelen ser de Jueves Santo a Domingo de Resurrección, del 25 al 28 de marzo.',
          'Como referencia, en 2026 Puerto Vallarta reportó entre 75 y 80 % de ocupación hotelera y Nuevo Nayarit alrededor de 92 %. Hay lugar si apartas con tiempo; lo que se acaba primero son los hoteles chicos y los que están frente al mar.',
        ],
      },
      {
        h: 'Qué días conviene ir',
        list: [
          'Para ver ballenas: llega antes del martes 23 de marzo, el último día de la temporada autorizada.',
          'Para ver las procesiones: jueves 25 y viernes 26.',
          'Para menos gente: la semana de Pascua, de lunes a jueves.',
        ],
      },
      {
        h: 'Qué playa escoger',
        list: [
          'Los Muertos y Camarones: las más céntricas y las que más se llenan.',
          'Conchas Chinas y las playas de la costa sur: más chicas, con poco lugar para estacionarse. Conviene ir temprano y en camión o taxi.',
          'Las Ánimas, Majahuitas y Yelapa: se llega en lancha. Pregunta la hora del último regreso antes de subirte.',
          'Nuevo Vallarta y Bucerías: arena larga, con más espacio para familias.',
          'Playa Escondida, en las Islas Marietas: solo con operador autorizado y con cupo diario. Cierra lunes y martes, así que no abre el 22 ni el 23 de marzo.',
        ],
      },
      {
        h: 'Reglas en la playa',
        p: ['Cada año el Ayuntamiento refuerza la vigilancia; en 2026 puso 28 guardavidas en 23 playas. Las reglas de 2027 todavía no se publican. Estas son las que se han aplicado en otros años:'],
        list: ['No acampar ni quedarse de noche en la arena.', 'No llevar envases de vidrio.', 'No hacer fogatas ni usar asadores.', 'No meter vehículos a la playa.', 'Respetar las banderas y a los guardavidas.'],
      },
      {
        h: 'Viacrucis y procesiones',
        p: ['El programa de 2027 no ha salido. En 2026 fue así, y sirve para darse una idea:'],
        list: [
          'Domingo de Ramos: procesión a las 19:30, del Faro a la parroquia de Guadalupe.',
          'Jueves Santo: misa a las 19:00 en la parroquia de Guadalupe y vigilia hasta la medianoche.',
          'Viernes Santo: viacrucis a las 10:00 en El Pitillal y en el Malecón, y a las 11:00 en el centro. Por la noche, a las 20:00, la Marcha del Silencio.',
        ],
      },
      {
        h: 'Si vienes por carretera',
        list: [
          'Desde Guadalajara, las filas más conocidas se hacen en las casetas de Amado Nervo y Plan de Barrancas.',
          'Sal de madrugada o entre semana, y evita el regreso del domingo 28 de marzo y del 4 de abril.',
          'En el centro y la Zona Romántica cuesta estacionarse. Deja el coche en el hotel y muévete a pie, en camión o en taxi.',
        ],
      },
      { tip: 'Aparta hotel y tours con semanas de anticipación, y escoge una tarifa que se pueda cancelar por si cambian tus planes.' },
    ],
    faqs: [
      { q: '¿Cuándo es Semana Santa en 2027?', a: 'Del lunes 22 al domingo 28 de marzo. El Jueves Santo es el 25 y el Viernes Santo, el 26. Las vacaciones escolares terminan el viernes 2 de abril y las clases vuelven el lunes 5.' },
      { q: '¿Se llena mucho Puerto Vallarta en Semana Santa?', a: 'Sí, sobre todo de jueves a domingo y en las playas del centro. En 2026 la ocupación hotelera reportada fue de 75 a 80 %.' },
      { q: '¿Todavía hay ballenas en Semana Santa?', a: 'En 2027, solo al principio: la temporada autorizada termina el martes 23 de marzo.' },
      { q: '¿Qué clima hace en Semana Santa?', a: 'A finales de marzo hace unos 29 °C de día y 17 °C de noche, casi sin lluvia.' },
      { q: '¿Se puede acampar en las playas de Puerto Vallarta?', a: 'En los operativos de otros años no se ha permitido acampar ni quedarse de noche en la arena. Las reglas de 2027 aún no se publican.' },
    ],
    related: { title: 'Hoteles en la bahía', categories: ['hoteles'] },
    links: [
      { label: 'Las mejores playas', href: '/guias/mejores-playas-de-puerto-vallarta' },
      { label: 'Puerto Vallarta con niños', href: '/guias/vallarta-con-ninos' },
      { label: 'Dónde hospedarse', href: '/guias/donde-hospedarse-en-puerto-vallarta' },
      { label: 'Cómo llegar', href: '/planea/como-llegar' },
    ],
    booking: true,
  },
  // Estas dos no llevan el año en la dirección: se actualizan cada vez. Fuentes y cuándo revisarlas: docs/web/plan-temporada-alta.md.
  {
    slug: 'vallarta-pride',
    section: 'guias',
    kind: 'articulo',
    kicker: 'Mayo de 2027, fecha por anunciarse',
    title: 'Vallarta Pride 2027: qué se sabe y cómo es la semana',
    description: 'La fecha de Vallarta Pride 2027 aún no es oficial. Cómo fue el programa de 2026, por dónde pasa el desfile y en qué zona quedarse en Puerto Vallarta.',
    photo: 'arcos-malecon',
    blocks: [
      {
        p: [
          'Vallarta Pride es la semana del orgullo LGBT+ de Puerto Vallarta. Se hace cada mayo, con desfile, actividades en la calle y en la playa, y fiestas por la noche. La de 2026 fue la edición 13, del 17 al 24 de mayo.',
          'Al 31 de diciembre de 2026 el organizador no ha anunciado las fechas de 2027. Otras páginas ya ponen días, pero no coinciden entre ellas y ninguna es la oficial. En cuanto salga, la ponemos aquí.',
        ],
      },
      {
        h: 'Cómo fue la semana en 2026',
        list: [
          'Domingo 17: izamiento de la bandera y marcha contra la homofobia.',
          'Lunes 18: Pet Parade, el desfile con mascotas.',
          'Martes 19: recorrido de arte.',
          'Miércoles 20: Pink Dinner, la cena de gala.',
          'Jueves 21: desfile en la tarde y Block Party en la calle Lázaro Cárdenas.',
          'Viernes 22: Drag Derby en la calle Púlpito.',
          'Sábado 23: juegos en la playa y kermés en el Parque Lázaro Cárdenas.',
          'Domingo 24: carrera Rainbow Run en el Malecón.',
        ],
      },
      {
        h: 'El desfile',
        p: [
          'En 2026 fue el jueves a las 16:00. Salió de frente al estadio, en la Zona Hotelera, y siguió por el Malecón. Es gratis verlo desde la banqueta.',
          'Ese día es mejor moverse a pie. Lleva agua y gorra: en mayo el día ronda los 30 °C.',
        ],
      },
      {
        h: 'En qué zona quedarse',
        list: [
          'Zona Romántica: casi todo queda a pie. También es donde hay más ruido de noche.',
          'Centro: a unos minutos caminando y sobre la ruta del desfile.',
          'Conchas Chinas: más tranquila, hacia el sur. Se llega en taxi.',
          'Zona Hotelera: hoteles de playa, cerca de donde salió el desfile en 2026.',
        ],
      },
      { tip: 'Si compras el vuelo antes de que se anuncie la fecha, busca una tarifa que permita cambios. Con el hotel, igual: que se pueda cancelar.' },
    ],
    faqs: [
      { q: '¿Cuándo es Vallarta Pride 2027?', a: 'Todavía no hay fecha oficial. Se hace en mayo; en 2026 fue del 17 al 24. Revisado el 31 de diciembre de 2026 en vallartapride.org.' },
      { q: '¿Cuánto cuesta?', a: 'El organizador dice que muchas actividades son gratuitas. Las cenas y las fiestas en bares y clubes suelen llevar boleto aparte.' },
      { q: '¿Dónde sale el programa oficial?', a: 'En vallartapride.org y en su Instagram, @vallartaprideofficial.' },
      { q: '¿Hay algo LGBT+ antes de mayo?', a: 'Sí. BeefDip es del 24 al 31 de enero y FairyLand, del 11 al 14 de marzo de 2027. Los dos están en nuestro calendario de eventos.' },
    ],
    related: { title: 'Lugares LGBT+ friendly', lgbt: true },
    links: [
      { label: 'Puerto Vallarta LGBT+', href: '/guias/vallarta-lgbt' },
      { label: 'Zona Romántica', href: '/destinos/zona-romantica' },
      { label: 'Calendario de eventos', href: '/eventos' },
    ],
    booking: false, // habla de fiestas y bares
  },
  {
    slug: 'restaurant-week-puerto-vallarta',
    section: 'guias',
    kind: 'articulo',
    kicker: 'Mayo y junio, fecha por anunciarse',
    title: 'Restaurant Week 2027 en Puerto Vallarta: qué se sabe',
    description: 'Las fechas de Restaurant Week 2027 aún no se anuncian. Cómo funciona, qué precios tuvo en 2026, qué restaurantes participaron y cómo reservar.',
    photo: 'pescado-zarandeado',
    blocks: [
      {
        p: [
          'Restaurant Week reúne a restaurantes de Puerto Vallarta y la Riviera Nayarit con un menú de tres tiempos a precio fijo. Sirve para probar varias de las cocinas conocidas de la bahía gastando menos. La organiza la revista Vallarta Lifestyles.',
          'En 2026 fue del 15 de mayo al 10 de junio, con 51 restaurantes. Al 31 de diciembre de 2026 las fechas de 2027 no se han anunciado.',
        ],
      },
      {
        h: 'Cómo funciona',
        list: [
          'Cada restaurante arma un menú con entrada, plato fuerte y postre, y tres opciones en cada tiempo.',
          'En 2026 hubo tres precios por persona, según el restaurante: 495, 575 y 690 pesos.',
          'El precio no incluye bebidas ni propina.',
          'No hay boleto ni registro: se reserva directo con cada restaurante.',
        ],
      },
      {
        h: 'Algunos que participaron en 2026',
        places: [
          { slug: 'cafe-des-artistes', name: 'Café des Artistes', text: 'Alta cocina franco-mexicana en el Centro, abierta desde 1990.' },
          { slug: 'trio-restaurante', name: 'Trio', text: 'Cocina mediterránea en tres niveles, a unas cuadras del Malecón.' },
          { slug: 'barcelona-tapas', name: 'Barcelona Tapas', text: 'Tapas y paella en la loma del Centro, con vista a la bahía.' },
          { slug: 'daiquiri-dicks', name: 'Daiquiri Dick’s', text: 'Frente a Playa Los Muertos, en la Zona Romántica.' },
          { slug: 'joe-jacks-fish-shack', name: 'Joe Jack’s Fish Shack', text: 'Pescados y mariscos en Basilio Badillo, con terraza.' },
          { slug: 'raices-resto-bar', name: 'Raíces', text: 'Cocina a la leña en una casa antigua de la Zona Romántica.' },
          { slug: 'la-leche', name: 'La Leche', text: 'Cocina de autor en la Zona Hotelera, con carta que cambia según el producto.' },
          { slug: 'la-casa-by-thierry-blouet', name: 'La Casa by Thierry Blouet', text: 'Cocina franco-mexicana en Bucerías.' },
        ],
      },
      {
        h: 'Para escoger bien',
        list: [
          'Compara el menú con la carta: conviene más donde cenar normalmente cuesta bastante más que el precio fijo.',
          'Reserva con días de anticipación, sobre todo viernes y sábado, y di que vas por el menú de Restaurant Week.',
          'Si vas a Bucerías o a Nuevo Vallarta desde Puerto Vallarta, calcula también el taxi de regreso.',
        ],
      },
      { tip: 'La lista de restaurantes cambia cada año. La de 2027 saldrá en restaurantweekpv.com, con el menú de cada uno.' },
    ],
    faqs: [
      { q: '¿Cuándo es Restaurant Week 2027?', a: 'Todavía no se anuncia. En 2026 fue del 15 de mayo al 10 de junio. Revisado el 31 de diciembre de 2026 en restaurantweekpv.com.' },
      { q: '¿Cuánto cuesta el menú?', a: 'En 2026 costó 495, 575 o 690 pesos por persona, sin bebidas ni propina. Los precios de 2027 no se han publicado.' },
      { q: '¿Hay que comprar boleto?', a: 'No. Se reserva directo con el restaurante y se paga ahí.' },
      { q: '¿Participan restaurantes de Nayarit?', a: 'Sí. En 2026 hubo de los dos lados de la bahía, también en Bucerías.' },
    ],
    related: { title: 'Más restaurantes de la bahía', categories: ['restaurantes'] },
    links: [
      { label: 'Dónde comer', href: '/guias/donde-comer-en-puerto-vallarta' },
      { label: 'Ruta del taco', href: '/rutas/ruta-del-taco' },
      { label: 'Calendario de eventos', href: '/eventos' },
    ],
    booking: false, // restaurantes que sirven alcohol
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
    faqs: a.faqs && (en.faqs ?? a.faqs),
  };
}

/** Las guías destacadas de la portada (web y app). */
export const FEATURED_GUIDES = ['temporada-de-ballenas', 'tour-islas-marietas'];

export function articlesIn(section: Article['section'], lang: Lang = 'es'): Article[] {
  return ARTICLES.filter((a) => a.section === section).map((a) => localize(a, lang));
}

/** Guías, rutas y páginas de "Planea" que hablan de un destino (lo enlazan, lo listan en `related` o tienen una parada ahí). */
export function articlesAbout(destination: string, lang: Lang = 'es', max = 3): Article[] {
  const path = `/destinos/${destination}`;
  return ARTICLES.filter(
    (a) =>
      a.links?.some((l) => l.href === path) ||
      a.related?.destinations?.includes(destination) ||
      a.stops?.some((s) => s.destination === destination),
  )
    .slice(0, max)
    .map((a) => localize(a, lang));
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
