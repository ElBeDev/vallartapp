// Lo que la gente busca de un evento y no cabe en su descripción: cartel, boletos, dónde es, cómo llegar y dónde dormir.
// Solo para los eventos que ya aparecen mucho en Google (docs/web/analitica.md). Sale en /eventos/[slug] y como FAQPage.
// Cada dato con su fuente en data/eventos/. Lo que el organizador no ha publicado se dice así, no se deduce.
import type { Lang } from './i18n';

export type EventDetail = {
  /** Título y descripción para Google (sin la marca). */
  seo: { title: string; description: string };
  lineup?: { title: string; names: string[] };
  faqs: { q: string; a: string }[];
  /** Rutas en español; el enlace sale en el idioma de la página. */
  links: { label: string; href: string }[];
  /** El buscador de hoteles abre Booking. Solo si ni el evento ni sus textos hablan de fiesta o alcohol (regla de Booking);
   *  sin él, abre Expedia o no sale (lib/hoteles-evento.ts). */
  stay?: boolean;
  /** Día en que se revisaron los datos (AAAA-MM-DD). Va en la página y en el sitemap. */
  reviewed: string;
};

const LIFE_FEST_NAMES = ['Anuel AA', 'Luis R Conriquez', 'Neton Vega', 'Víctor Mendivil', 'Gera MX', 'El Bogueto', 'Rey Quinto', 'Omar Camacho', 'Kevin AMF', 'Alan Arrieta', 'Uzielito Mix', 'Alex Torres', 'Mirandita León', 'Joel de la P', 'Lobo66', 'Ian Córdova'];

const FAIRYLAND_NAMES = ['Aluna', 'Barbara Tucker', 'David Harness', 'Tedd Patterson', 'Harry Romero', 'Ralphi Rosario', 'Russell Small (Freemasons)', 'Moto Blanco', 'Joi Cardwell', 'Abel', 'GSP', 'The Illustrious Blacks'];

const DETAILS: Record<string, Record<Lang, EventDetail>> = {
  'life-fest-puerto-vallarta-2027': {
    es: {
      seo: {
        title: 'Life Fest Puerto Vallarta 2027: cartel, boletos y dónde es',
        description: 'Life Fest es el domingo 31 de enero de 2027, frente al mar. Cartel completo con Anuel AA, precio de los boletos, dónde es, cómo llegar y dónde dormir.',
      },
      lineup: { title: 'Cartel de Life Fest 2027', names: LIFE_FEST_NAMES },
      faqs: [
        { q: '¿Cuándo es Life Fest Puerto Vallarta 2027?', a: 'El domingo 31 de enero de 2027. Es un solo día.' },
        { q: '¿Dónde es Life Fest?', a: 'En el Terreno de Pensiones del Estado (IPEJAL), en la Zona Hotelera de Puerto Vallarta, frente al mar. Queda entre Playa Camarones y Playa Las Glorias, enfrente de la Unidad Deportiva Agustín Flores Contreras.' },
        { q: '¿Cuánto cuestan los boletos de Life Fest 2027?', a: 'El General está en $1,600 y el VIP en $2,400 pesos, más un cargo por servicio que se ve antes de pagar. Son los precios publicados al 29 de diciembre de 2026 y se venden por fases, así que pueden cambiar.' },
        { q: '¿Qué incluye el boleto VIP?', a: 'Lo mismo que el General, más una zona más cerca del escenario, entrada por Fast Pass y baños aparte. El cupo es limitado.' },
        { q: '¿Dónde se compran los boletos oficiales?', a: 'En tickets.vallartalifefest.com. Es el enlace que tiene el festival en su Instagram, @lifefestmx. Nosotros no vendemos boletos.' },
        { q: '¿A qué hora empieza Life Fest?', a: 'La página oficial de boletos todavía no dice la hora de entrada ni a qué hora toca cada artista. Revísalo en @lifefestmx unos días antes.' },
        { q: '¿Cómo se llega al festival?', a: 'Está sobre la avenida Francisco Medina Ascencio, la que une el aeropuerto con el centro. Pasan los camiones que van al centro y también llegas en taxi o Uber. Si te quedas cerca, conviene ir caminando.' },
        { q: '¿Dónde dormir para ir a Life Fest?', a: 'En la Zona Hotelera quedas a un lado. El centro también está cerca. Enero es temporada alta en Puerto Vallarta: aparta con tiempo.' },
      ],
      links: [
        { label: 'La Zona Hotelera', href: '/destinos/zona-hotelera' },
        { label: 'Hoteles en Puerto Vallarta', href: '/que-hacer/hoteles' },
        { label: 'Cómo llegar a Puerto Vallarta', href: '/planea/como-llegar' },
      ],
      reviewed: '2026-12-29',
    },
    en: {
      seo: {
        title: 'Life Fest Puerto Vallarta 2027: lineup, tickets and venue',
        description: 'Life Fest is on Sunday, January 31, 2027, right on the beach. Full lineup with Anuel AA, ticket prices, where it is, how to get there and where to stay.',
      },
      lineup: { title: 'Life Fest 2027 lineup', names: LIFE_FEST_NAMES },
      faqs: [
        { q: 'When is Life Fest Puerto Vallarta 2027?', a: 'Sunday, January 31, 2027. It is a one-day festival.' },
        { q: 'Where is Life Fest?', a: 'At the Terreno de Pensiones del Estado (IPEJAL), on the oceanfront in Puerto Vallarta’s Hotel Zone. It sits between Playa Camarones and Playa Las Glorias, across from the Agustín Flores Contreras sports complex.' },
        { q: 'How much are Life Fest 2027 tickets?', a: 'General is $1,600 MXN and VIP is $2,400 MXN, plus a service fee shown before you pay. These are the prices published as of December 29, 2026. Tickets are sold in phases, so they may change.' },
        { q: 'What does the VIP ticket include?', a: 'Everything in General, plus an area closer to the stage, Fast Pass entry and separate restrooms. VIP space is limited.' },
        { q: 'Where can I buy official tickets?', a: 'At tickets.vallartalifefest.com, the link on the festival’s Instagram profile, @lifefestmx. We do not sell tickets.' },
        { q: 'What time does Life Fest start?', a: 'The official ticket page does not list a door time or set times yet. Check @lifefestmx a few days before.' },
        { q: 'How do I get to the festival?', a: 'It is on Avenida Francisco Medina Ascencio, the road between the airport and downtown. City buses to downtown run along it, and taxis and Uber get there too. If you stay nearby, walking is easiest.' },
        { q: 'Where should I stay for Life Fest?', a: 'The Hotel Zone puts you right next to it, and downtown is close too. January is high season in Puerto Vallarta, so book early.' },
      ],
      links: [
        { label: 'The Hotel Zone', href: '/destinos/zona-hotelera' },
        { label: 'Hotels in Puerto Vallarta', href: '/que-hacer/hoteles' },
        { label: 'Getting to Puerto Vallarta', href: '/planea/como-llegar' },
      ],
      reviewed: '2026-12-29',
    },
  },
  'creactiva-fest-2027': {
    es: {
      seo: {
        title: 'Creactiva Fest 2027 en Puerto Vallarta: horario, talleres y sede',
        description: 'Creactiva Fest es el sábado 16 de enero de 2027, de 11:00 a 20:00, en la Biblioteca Los Mangos. Entrada libre: talleres, charlas, bazar y cómo llegar.',
      },
      faqs: [
        { q: '¿Cuándo es Creactiva Fest 2027?', a: 'El sábado 16 de enero de 2027, de 11:00 a 20:00. Es la primera edición.' },
        { q: '¿Dónde es?', a: 'En la explanada del Centro Cultural Biblioteca Los Mangos, en la avenida Francisco Villa, en Puerto Vallarta.' },
        { q: '¿Cuánto cuesta?', a: 'La entrada es libre. No se ha publicado si algún taller pide registro o cuota: pregúntalo en Instagram, en @creactivafest.' },
        { q: '¿Qué hay en el programa?', a: 'Talleres de poesía infantil, dibujo, grabado, fanzine y creatividad; tres charlas, con Editorial Garrobo, Máx Montalbán y el Dr. Alderete, que cierra; micrófono abierto, cumbia, y un bazar con comida. Hay además un pasaporte con premios para quien recorre las actividades.' },
        { q: '¿Se puede ir con niños?', a: 'Sí hay algo para ellos: el taller de poesía infantil. La hora de cada actividad todavía no se publica.' },
      ],
      links: [
        { label: 'Centro y Malecón', href: '/destinos/centro' },
        { label: 'Puerto Vallarta con niños', href: '/guias/vallarta-con-ninos' },
        { label: 'Cómo moverse', href: '/planea/moverse' },
      ],
      stay: true,
      reviewed: '2026-12-29',
    },
    en: {
      seo: {
        title: 'Creactiva Fest 2027, Puerto Vallarta: hours, workshops and venue',
        description: 'Creactiva Fest is Saturday, January 16, 2027, 11 am to 8 pm, at the Los Mangos library. Free entry: workshops, talks, a bazaar and how to get there.',
      },
      faqs: [
        { q: 'When is Creactiva Fest 2027?', a: 'Saturday, January 16, 2027, from 11 am to 8 pm. It is the first edition.' },
        { q: 'Where is it?', a: 'On the esplanade of the Biblioteca Los Mangos Cultural Center, on Avenida Francisco Villa in Puerto Vallarta.' },
        { q: 'How much does it cost?', a: 'Entry is free. Whether any workshop needs sign-up or a fee has not been published: ask on Instagram, at @creactivafest.' },
        { q: 'What is on the program?', a: 'Workshops in children’s poetry, drawing, printmaking, fanzines and creativity; three talks, with Editorial Garrobo, Máx Montalbán and Dr. Alderete, who closes; an open mic, cumbia, and a bazaar with food. There is also a passport with prizes for visiting the activities.' },
        { q: 'Is it good for kids?', a: 'There is something for them: the children’s poetry workshop. The time of each activity has not been published yet.' },
      ],
      links: [
        { label: 'Downtown and the Malecón', href: '/destinos/centro' },
        { label: 'Puerto Vallarta with kids', href: '/guias/vallarta-con-ninos' },
        { label: 'Getting around', href: '/planea/moverse' },
      ],
      stay: true,
      reviewed: '2026-12-29',
    },
  },
  'beefdip-bear-week-2027': {
    es: {
      seo: {
        title: 'BeefDip 2027 en Puerto Vallarta: fechas, pase y fiestas',
        description: 'BeefDip Bear Week es del 24 al 31 de enero de 2027 en Puerto Vallarta. Cuánto cuesta el dog tag, qué incluye, sedes de las fiestas y dónde quedarse.',
      },
      faqs: [
        { q: '¿Cuándo es BeefDip 2027?', a: 'Del domingo 24 al domingo 31 de enero de 2027.' },
        { q: '¿Cuánto cuesta el pase?', a: 'El pase se llama dog tag. En la tienda oficial, al 29 de diciembre de 2026, el Silver está en 290 dólares canadienses y el Gold en 310, los dos como preventa. El Gold agrega el paseo en barco. No hay cambios ni devoluciones y es para mayores de 18.' },
        { q: '¿Dónde se compra?', a: 'En beefdip.com. No se manda por correo: se recoge en Puerto Vallarta.' },
        { q: '¿Dónde son las fiestas?', a: 'De día, sobre todo en las albercas de Blue Chairs y Hotel Delfin, en la Zona Romántica. De noche hay en CC Slaughters, en Lázaro Cárdenas 254, y en Eagle PV, en Lázaro Cárdenas 525: las siete noches de Eagle van incluidas en el pase.' },
        { q: '¿Es lo mismo que Mantamar Bear Week?', a: 'No. Mantamar Bear Week es otro evento, del 25 al 31 de enero, con su propio boleto. El pase de BeefDip no lo cubre.' },
        { q: '¿En qué zona conviene quedarse?', a: 'En la Zona Romántica: casi todas las sedes quedan a pie. Es temporada alta y dos semanas bear al mismo tiempo, así que aparta pronto.' },
      ],
      links: [
        { label: 'Mantamar Bear Week', href: '/eventos/mantamar-bear-week-2027' },
        { label: 'Puerto Vallarta LGBT+', href: '/guias/vallarta-lgbt' },
        { label: 'La Zona Romántica', href: '/destinos/zona-romantica' },
      ],
      reviewed: '2026-12-29',
    },
    en: {
      seo: {
        title: 'BeefDip 2027 Puerto Vallarta: dates, dog tag price and parties',
        description: 'BeefDip Bear Week is January 24–31, 2027 in Puerto Vallarta. What the dog tag costs and includes, where the parties are and which area to stay in.',
      },
      faqs: [
        { q: 'When is BeefDip 2027?', a: 'Sunday, January 24 to Sunday, January 31, 2027.' },
        { q: 'How much is the pass?', a: 'The pass is called a dog tag. On the official shop, as of December 29, 2026, Silver is 290 Canadian dollars and Gold is 310, both at early-bird prices. Gold adds the boat cruise. Sales are final and it is 18+.' },
        { q: 'Where do I buy it?', a: 'At beefdip.com. It is not mailed: you pick it up in Puerto Vallarta.' },
        { q: 'Where are the parties?', a: 'By day, mostly at the Blue Chairs and Hotel Delfin pools, in the Zona Romántica. At night, at CC Slaughters, Lázaro Cárdenas 254, and Eagle PV, Lázaro Cárdenas 525: the seven Eagle nights are included in the pass.' },
        { q: 'Is it the same as Mantamar Bear Week?', a: 'No. Mantamar Bear Week is a separate event, January 25–31, with its own ticket. The BeefDip pass does not cover it.' },
        { q: 'Which area should I stay in?', a: 'The Zona Romántica: almost every venue is within walking distance. It is high season with two bear weeks at once, so book early.' },
      ],
      links: [
        { label: 'Mantamar Bear Week', href: '/eventos/mantamar-bear-week-2027' },
        { label: 'LGBT+ Puerto Vallarta', href: '/guias/vallarta-lgbt' },
        { label: 'The Romantic Zone', href: '/destinos/zona-romantica' },
      ],
      reviewed: '2026-12-29',
    },
  },
  'mantamar-bear-week-2027': {
    es: {
      seo: {
        title: 'Mantamar Bear Week 2027: fechas, boletos y horario',
        description: 'Mantamar Bear Week es del 25 al 31 de enero de 2027 en Puerto Vallarta: siete fiestas de alberca. Precio del pase, horario, edad mínima y dónde es.',
      },
      faqs: [
        { q: '¿Cuándo es Mantamar Bear Week 2027?', a: 'Del lunes 25 al domingo 31 de enero de 2027, de 10:00 a 20:00.' },
        { q: '¿Cuánto cuesta?', a: 'En Eventbrite los boletos van desde 136.60 dólares, con cargos, al 29 de diciembre de 2026. La página ya avisa que quedan pocos. No hay cambios ni devoluciones.' },
        { q: '¿Qué incluye el pase?', a: 'La entrada a las siete fiestas de alberca de la semana. Las marcas y los DJs todavía están por anunciarse.' },
        { q: '¿Dónde es?', a: 'En Mantamar Beach Club, Malecón 169, frente a Playa Los Muertos, en la Zona Romántica.' },
        { q: '¿Hay edad mínima?', a: 'Sí: es para mayores de 18 años.' },
        { q: '¿Sirve el pase de BeefDip?', a: 'No. Son dos eventos distintos en la misma semana y cada uno vende el suyo.' },
      ],
      links: [
        { label: 'BeefDip Bear Week', href: '/eventos/beefdip-bear-week-2027' },
        { label: 'Puerto Vallarta LGBT+', href: '/guias/vallarta-lgbt' },
        { label: 'La Zona Romántica', href: '/destinos/zona-romantica' },
      ],
      reviewed: '2026-12-29',
    },
    en: {
      seo: {
        title: 'Mantamar Bear Week 2027: dates, tickets and hours',
        description: 'Mantamar Bear Week is January 25–31, 2027 in Puerto Vallarta: seven pool parties. Pass price, hours, minimum age and where it is.',
      },
      faqs: [
        { q: 'When is Mantamar Bear Week 2027?', a: 'Monday, January 25 to Sunday, January 31, 2027, from 10 am to 8 pm.' },
        { q: 'How much is it?', a: 'On Eventbrite, tickets start at US$136.60 with fees, as of December 29, 2026. The page already says few are left. There are no refunds or cancellations.' },
        { q: 'What does the pass include?', a: 'Entry to the week’s seven pool parties. Brands and DJs are still to be announced.' },
        { q: 'Where is it?', a: 'At Mantamar Beach Club, Malecón 169, on Los Muertos Beach in the Zona Romántica.' },
        { q: 'Is there a minimum age?', a: 'Yes, it is 18+.' },
        { q: 'Does the BeefDip pass work here?', a: 'No. They are two separate events in the same week, and each sells its own.' },
      ],
      links: [
        { label: 'BeefDip Bear Week', href: '/eventos/beefdip-bear-week-2027' },
        { label: 'LGBT+ Puerto Vallarta', href: '/guias/vallarta-lgbt' },
        { label: 'The Romantic Zone', href: '/destinos/zona-romantica' },
      ],
      reviewed: '2026-12-29',
    },
  },
  'campeonato-internacional-charro-vallarta-2027': {
    es: {
      seo: {
        title: 'Campeonato Charro Vallarta 2027: fechas, boletos y dónde es',
        description: 'El Campeonato Internacional Charro es del 28 al 31 de enero de 2027 en Puerto Vallarta. Dónde está el lienzo, qué se sabe de los boletos y cómo llegar.',
      },
      faqs: [
        { q: '¿Cuándo es el Campeonato Charro Vallarta 2027?', a: 'Del jueves 28 al domingo 31 de enero de 2027, según la página del propio campeonato.' },
        { q: '¿Dónde es?', a: 'En el Lienzo Charro Miguel “Prieto” Ibarría, en Villa Las Flores, tierra adentro. Queda cerca del Centro Internacional de Convenciones, no en la playa: lo práctico es ir en taxi, Uber o auto.' },
        { q: '¿Cuánto cuestan los boletos?', a: 'Los de 2027 todavía no se publican. En 2026 costaron 200 pesos el jueves y el viernes, y 250 el sábado y el domingo; los menores de 12 años entraron gratis.' },
        { q: '¿A qué hora son las charreadas?', a: 'El horario de 2027 está por anunciarse. En 2026, el viernes y el sábado hubo a las 11:00, 14:00, 17:00 y 20:00, y las finales fueron el domingo a las 13:00 y a las 17:00.' },
        { q: '¿Dónde se avisa el programa?', a: 'En Facebook, en la página Campeonato Charro Vallarta 2027, y en Instagram, en @campeonatocharropv.' },
        { q: '¿Qué se ve en una charreada?', a: 'Equipos de charros en suertes a caballo y con reata, y escaramuzas: grupos de mujeres que montan a galope en coreografías. Vienen equipos de México y de Estados Unidos.' },
      ],
      links: [
        { label: 'Puerto Vallarta con niños', href: '/guias/vallarta-con-ninos' },
        { label: 'Cómo moverse', href: '/planea/moverse' },
        { label: 'Dónde hospedarse', href: '/guias/donde-hospedarse-en-puerto-vallarta' },
      ],
      stay: true,
      reviewed: '2026-12-29',
    },
    en: {
      seo: {
        title: 'Charro Vallarta 2027 rodeo championship: dates, tickets, venue',
        description: 'The International Charro Championship is January 28–31, 2027 in Puerto Vallarta. Where the arena is, what is known about tickets and how to get there.',
      },
      faqs: [
        { q: 'When is the 2027 Charro Championship in Puerto Vallarta?', a: 'Thursday, January 28 to Sunday, January 31, 2027, according to the championship’s own page.' },
        { q: 'Where is it?', a: 'At the Lienzo Charro Miguel “Prieto” Ibarría, in Villa Las Flores, inland. It is near the International Convention Center, not on the beach, so go by taxi, Uber or car.' },
        { q: 'How much are tickets?', a: '2027 prices have not been published yet. In 2026 they were 200 pesos on Thursday and Friday and 250 on Saturday and Sunday, and children under 12 got in free.' },
        { q: 'What time are the events?', a: 'The 2027 schedule is still to be announced. In 2026 there were rounds at 11 am, 2, 5 and 8 pm on Friday and Saturday, and the finals were on Sunday at 1 and 5 pm.' },
        { q: 'Where will the program be posted?', a: 'On Facebook, on the Campeonato Charro Vallarta 2027 page, and on Instagram, at @campeonatocharropv.' },
        { q: 'What do you see at a charreada?', a: 'Teams of charros in riding and roping events, and escaramuzas: teams of women riding choreographed patterns at a gallop. Teams come from Mexico and the United States.' },
      ],
      links: [
        { label: 'Puerto Vallarta with kids', href: '/guias/vallarta-con-ninos' },
        { label: 'Getting around', href: '/planea/moverse' },
        { label: 'Where to stay', href: '/guias/donde-hospedarse-en-puerto-vallarta' },
      ],
      stay: true,
      reviewed: '2026-12-29',
    },
  },
  'festival-ceviche-aguachile-2027': {
    es: {
      seo: {
        title: 'Festival del Ceviche y Aguachile 2027: fecha, horario y entrada',
        description: 'El Festival del Ceviche y Aguachile de Puerto Vallarta es el domingo 31 de enero de 2027, de 12:00 a 21:00. Entrada libre: dónde es y qué se sabe.',
      },
      faqs: [
        { q: '¿Cuándo es el Festival del Ceviche y Aguachile 2027?', a: 'El domingo 31 de enero de 2027, de 12:00 a 21:00, según la página del festival.' },
        { q: '¿Cuánto cuesta la entrada?', a: 'Es libre. Los platillos se pagan aparte y sus precios no se han publicado.' },
        { q: '¿Dónde es?', a: 'En Parque Parota, en la Zona Hotelera, sobre la lateral de la avenida Francisco Medina Ascencio.' },
        { q: '¿No se había cancelado?', a: 'Se canceló la edición del 26 de julio de 2026 y el festival se pasó a 2027. La fecha nueva es la del 31 de enero.' },
        { q: '¿Qué hay?', a: 'Más de 40 variedades de ceviche y aguachile, música en vivo y concurso de cocina. La lista de restaurantes y el programa musical todavía no salen.' },
        { q: '¿Es el mismo día que Life Fest?', a: 'Sí, los dos son el 31 de enero y los dos están en la Zona Hotelera. Calcula más tiempo para moverte en taxi o camión.' },
      ],
      links: [
        { label: 'Life Fest 2027', href: '/eventos/life-fest-puerto-vallarta-2027' },
        { label: 'Dónde comer en Puerto Vallarta', href: '/guias/donde-comer-en-puerto-vallarta' },
        { label: 'La Zona Hotelera', href: '/destinos/zona-hotelera' },
      ],
      reviewed: '2026-12-29',
    },
    en: {
      seo: {
        title: 'Ceviche and Aguachile Festival 2027, Puerto Vallarta: date, hours',
        description: 'Puerto Vallarta’s Ceviche and Aguachile Festival is Sunday, January 31, 2027, noon to 9 pm. Free entry: where it is and what is known so far.',
      },
      faqs: [
        { q: 'When is the 2027 Ceviche and Aguachile Festival?', a: 'Sunday, January 31, 2027, from noon to 9 pm, according to the festival’s page.' },
        { q: 'How much is entry?', a: 'It is free. Food is paid for separately, and prices have not been published.' },
        { q: 'Where is it?', a: 'At Parque Parota, in the Hotel Zone, on the side road of Avenida Francisco Medina Ascencio.' },
        { q: 'Wasn’t it canceled?', a: 'The July 26, 2026 edition was canceled and the festival moved to 2027. The new date is January 31.' },
        { q: 'What is there?', a: 'More than 40 kinds of ceviche and aguachile, live music and a cooking contest. The restaurant list and music lineup are not out yet.' },
        { q: 'Is it the same day as Life Fest?', a: 'Yes, both are on January 31 and both are in the Hotel Zone. Allow extra time to get around by taxi or bus.' },
      ],
      links: [
        { label: 'Life Fest 2027', href: '/eventos/life-fest-puerto-vallarta-2027' },
        { label: 'Where to eat in Puerto Vallarta', href: '/guias/donde-comer-en-puerto-vallarta' },
        { label: 'The Hotel Zone', href: '/destinos/zona-hotelera' },
      ],
      reviewed: '2026-12-29',
    },
  },
  'fairyland-music-festival-2027': {
    es: {
      seo: {
        title: 'FairyLand 2027 en Puerto Vallarta: cartel, boletos y horario',
        description: 'FairyLand Music Festival es del 11 al 14 de marzo de 2027 en Mantamar, Puerto Vallarta. Cartel, precio de los pases y las cabañas, horario y dónde es.',
      },
      lineup: { title: 'Cartel de FairyLand 2027', names: FAIRYLAND_NAMES },
      faqs: [
        { q: '¿Cuándo es FairyLand 2027?', a: 'Del jueves 11 al domingo 14 de marzo de 2027.' },
        { q: '¿Cuánto cuesta el pase?', a: 'El de cuatro días se vendía en 205 dólares más cargos hasta el 31 de diciembre de 2026, con entrada a todos los shows y a la alberca de Mantamar. El precio desde enero no se había publicado cuando revisamos: míralo en Eventbrite. No hay devoluciones.' },
        { q: '¿Hay zona VIP?', a: 'Sí. Las cabañas VIP costaban 250 dólares el jueves y 500 el viernes, sábado o domingo, y la mesa Centurion, 1,000 dólares el sábado o el domingo, más cargos.' },
        { q: '¿Dónde es?', a: 'En Mantamar Beach Club, Malecón 169, frente a Playa Los Muertos, en la Zona Romántica.' },
        { q: '¿A qué hora empieza?', a: 'Las fuentes no coinciden: el hotel sede dice de 11:00 a 20:00 y la prensa local, de 12:00 a 22:00, con fiestas después en One Six One. El horario por día todavía no sale.' },
        { q: '¿Dónde conviene quedarse?', a: 'En la Zona Romántica, para ir y volver a pie. Marzo es temporada alta: aparta con tiempo.' },
      ],
      links: [
        { label: 'Puerto Vallarta LGBT+', href: '/guias/vallarta-lgbt' },
        { label: 'La Zona Romántica', href: '/destinos/zona-romantica' },
        { label: 'Vida nocturna', href: '/guias/vida-nocturna-en-puerto-vallarta' },
      ],
      reviewed: '2026-12-29',
    },
    en: {
      seo: {
        title: 'FairyLand 2027 Puerto Vallarta: lineup, passes and hours',
        description: 'FairyLand Music Festival is March 11–14, 2027 at Mantamar, Puerto Vallarta. Lineup, pass and cabana prices, hours and where it is.',
      },
      lineup: { title: 'FairyLand 2027 lineup', names: FAIRYLAND_NAMES },
      faqs: [
        { q: 'When is FairyLand 2027?', a: 'Thursday, March 11 to Sunday, March 14, 2027.' },
        { q: 'How much is the pass?', a: 'The four-day pass was US$205 plus fees until December 31, 2026, with entry to every show and the Mantamar pool. The price from January had not been published when we checked, so look on Eventbrite. There are no refunds.' },
        { q: 'Is there a VIP area?', a: 'Yes. VIP cabanas were US$250 on Thursday and US$500 on Friday, Saturday or Sunday, and the Centurion table was US$1,000 on Saturday or Sunday, plus fees.' },
        { q: 'Where is it?', a: 'At Mantamar Beach Club, Malecón 169, on Los Muertos Beach in the Zona Romántica.' },
        { q: 'What time does it start?', a: 'Sources disagree: the host hotel says 11 am to 8 pm, and local press says noon to 10 pm, with after-parties at One Six One. The day-by-day schedule is not out yet.' },
        { q: 'Where should I stay?', a: 'In the Zona Romántica, so you can walk there and back. March is high season, so book early.' },
      ],
      links: [
        { label: 'LGBT+ Puerto Vallarta', href: '/guias/vallarta-lgbt' },
        { label: 'The Romantic Zone', href: '/destinos/zona-romantica' },
        { label: 'Nightlife', href: '/guias/vida-nocturna-en-puerto-vallarta' },
      ],
      reviewed: '2026-12-29',
    },
  },
  'puerto-vallarta-college-challenge-2027': {
    es: {
      seo: {
        title: 'Puerto Vallarta College Challenge 2027: fechas, equipos y boletos',
        description: 'Softbol universitario del 11 al 13 y del 16 al 20 de febrero de 2027 en Puerto Vallarta: equipos por semana, horarios, precio del pase y dónde es.',
      },
      lineup: { title: 'Equipos de 2027', names: ['Kansas', 'Purdue', 'Central Arkansas', 'North Dakota State', 'Duke', 'Miami (Ohio)', 'Tarleton State', 'UConn', 'Cal State Fullerton'] },
      faqs: [
        { q: '¿Cuándo es el Puerto Vallarta College Challenge 2027?', a: 'En dos partes: del jueves 11 al sábado 13 de febrero y del martes 16 al sábado 20 de febrero de 2027. El 14 y el 15 no hay juegos.' },
        { q: '¿Qué equipos juegan cada semana?', a: 'Del 11 al 13: Kansas, Purdue, Central Arkansas y North Dakota State. Del 16 al 18: Duke y Miami (Ohio). Del 16 al 19: Tarleton State. Del 18 al 20: UConn y Cal State Fullerton.' },
        { q: '¿A qué hora son los juegos?', a: '11 de febrero: 10:00, 13:00 y 16:00. Día 12: 10:00, 13:00, 16:00 y 19:00. Día 13: 13:00, 16:00 y 19:00. Día 16: 13:00, 16:00 y 19:00. Día 17: 13:00 y 16:00. Día 18: 10:00, 13:00, 16:00 y 19:00. Día 19: 16:00 y 19:00. Día 20: doble juego de Cal State Fullerton y UConn desde las 16:00. El torneo avisa que el calendario puede moverse.' },
        { q: '¿Cuánto cuestan los boletos?', a: 'El pase por día está en $40 y el de todo el torneo en $100. La página oficial no dice la moneda, pero todo apunta a que son dólares. Los residentes locales con credencial de residencia pagan 20 pesos por día y los menores de 12 años entran gratis. No hay reembolsos.' },
        { q: '¿Dónde se compran?', a: 'En pvcollegechallenge.com. La venta en línea cierra unas dos semanas antes; después se compran en la entrada, en efectivo o con tarjeta. Los lugares no son numerados y la puerta abre una hora antes del primer juego.' },
        { q: '¿Dónde es?', a: 'En el campo Nancy Almaraz, en Ecuador 1566, colonia Lázaro Cárdenas, dentro de la Unidad Deportiva Agustín Flores Contreras. Está a unos siete minutos a pie del hotel Sheraton Buganvilias, al sur de la Zona Hotelera.' },
      ],
      links: [
        { label: 'La Zona Hotelera', href: '/destinos/zona-hotelera' },
        { label: 'Puerto Vallarta con niños', href: '/guias/vallarta-con-ninos' },
        { label: 'Cómo moverse', href: '/planea/moverse' },
      ],
      stay: true,
      reviewed: '2026-12-29',
    },
    en: {
      seo: {
        title: 'Puerto Vallarta College Challenge 2027: schedule and tickets',
        description: 'College softball in Puerto Vallarta, February 11–13 and 16–20, 2027: teams by week, game times, pass prices, where the field is and where to stay.',
      },
      lineup: { title: '2027 teams', names: ['Kansas', 'Purdue', 'Central Arkansas', 'North Dakota State', 'Duke', 'Miami (Ohio)', 'Tarleton State', 'UConn', 'Cal State Fullerton'] },
      faqs: [
        { q: 'When is the 2027 Puerto Vallarta College Challenge?', a: 'It runs in two parts: Thursday, February 11 to Saturday, February 13, and Tuesday, February 16 to Saturday, February 20, 2027. There are no games on February 14 and 15.' },
        { q: 'Which teams play each week?', a: 'February 11–13: Kansas, Purdue, Central Arkansas and North Dakota State. February 16–18: Duke and Miami (Ohio). February 16–19: Tarleton State. February 18–20: UConn and Cal State Fullerton.' },
        { q: 'What time are the games?', a: 'February 11: 10 am, 1 pm and 4 pm. February 12: 10 am, 1, 4 and 7 pm. February 13: 1, 4 and 7 pm. February 16: 1, 4 and 7 pm. February 17: 1 and 4 pm. February 18: 10 am, 1, 4 and 7 pm. February 19: 4 and 7 pm. February 20: a Cal State Fullerton–UConn doubleheader from 4 pm. The tournament notes that the schedule may change.' },
        { q: 'How much are tickets?', a: 'A day pass is $40 and a tournament pass is $100. The official page does not name the currency, but everything points to US dollars. Part-time foreign residents with a rental receipt pay $10 or 200 pesos a day, and children 12 and under get in free. Tickets are non-refundable.' },
        { q: 'Where can I buy them?', a: 'At pvcollegechallenge.com. Online sales close about two weeks before; after that you buy at the gate, with cash or card. Seating is general admission and the gate opens an hour before the first game.' },
        { q: 'Where is it played?', a: 'At Nancy Almaraz Field, Ecuador 1566, in the Lázaro Cárdenas neighborhood, inside the Agustín Flores Contreras sports complex. It is about a seven-minute walk from the Sheraton Buganvilias, at the south end of the Hotel Zone.' },
      ],
      links: [
        { label: 'The Hotel Zone', href: '/destinos/zona-hotelera' },
        { label: 'Puerto Vallarta with kids', href: '/guias/vallarta-con-ninos' },
        { label: 'Getting around', href: '/planea/moverse' },
      ],
      stay: true,
      reviewed: '2026-12-29',
    },
  },
  'peacock-gala-jardin-botanico-2027': {
    es: {
      seo: {
        title: 'Peacock Gala 2027 en Puerto Vallarta: boletos, horario y programa',
        description: 'La gala del Jardín Botánico de Vallarta es el sábado 20 de febrero de 2027. Precio del boleto y de las mesas, programa, qué ponerse y cómo llegar.',
      },
      faqs: [
        { q: '¿Cuándo es la Peacock Gala 2027?', a: 'El sábado 20 de febrero de 2027, de 17:00 a 21:00. El jardín avisa que puede seguir más tarde si la gente se queda a bailar.' },
        { q: '¿Cuánto cuesta el boleto?', a: '3,800 pesos por persona, o 3,600 para miembros del jardín. Las mesas de diez cuestan 48,000 pesos (45,000 para miembros) o 64,000 en la zona de mejor vista (60,000 para miembros). El transporte de ida y vuelta desde la Zona Romántica son 400 pesos más. Precios al 29 de diciembre de 2026.' },
        { q: '¿Dónde se compra?', a: 'En la página del evento en vbgardens.org. El cupo es limitado. Para dudas, el jardín da el WhatsApp +52 322 137 1890.' },
        { q: '¿Qué incluye?', a: 'Cena inspirada en la Época de Oro del cine mexicano, con barra libre, jazz de Brenda Gaviño, artistas en vivo, películas mudas, concurso del mejor vestido, subasta y baile con la banda Monaco.' },
        { q: '¿Cómo hay que ir vestido?', a: 'El tema es el Hollywood de los años veinte y treinta: sugieren dorado, plateado, perlas y plumas. No dicen que sea obligatorio.' },
        { q: '¿Cómo se llega y cómo se regresa?', a: 'El jardín está en el km 24 de la carretera a Barra de Navidad, a unos 35 minutos de la Zona Romántica. De regreso no se puede pedir Uber desde ahí: conviene pagar el transporte de la gala o dejar arreglada la vuelta antes de ir.' },
      ],
      links: [
        { label: 'Guía del Jardín Botánico', href: '/guias/jardin-botanico-de-vallarta' },
        { label: 'La Zona Romántica', href: '/destinos/zona-romantica' },
        { label: 'Cómo moverse', href: '/planea/moverse' },
      ],
      reviewed: '2026-12-29',
    },
    en: {
      seo: {
        title: 'Peacock Gala 2027, Vallarta Botanical Garden: tickets and program',
        description: 'The Vallarta Botanical Garden gala is Saturday, February 20, 2027. Ticket and table prices, program, what to wear and how to get there and back.',
      },
      faqs: [
        { q: 'When is the 2027 Peacock Gala?', a: 'Saturday, February 20, 2027, from 5 to 9 pm. The garden says it may go later if people stay for the dancing.' },
        { q: 'How much are tickets?', a: '3,800 pesos per person, or 3,600 for garden members. Tables of ten are 48,000 pesos (45,000 for members), or 64,000 for the best placement (60,000 for members). The round-trip shuttle from the Romantic Zone is another 400 pesos. Prices as of December 29, 2026.' },
        { q: 'Where do I buy them?', a: 'On the event page at vbgardens.org. Space is limited. For questions, the garden lists WhatsApp +52 322 137 1890.' },
        { q: 'What is included?', a: 'Dinner inspired by Mexico’s Golden Age of cinema with open bar, jazz by Brenda Gaviño, live performers, silent films, a best-dressed contest, a live auction and dancing to the band Monaco.' },
        { q: 'What should I wear?', a: 'The theme is 1920s and 30s Hollywood: gold, silver, pearls and feathers are suggested. Nothing says it is required.' },
        { q: 'How do I get there and back?', a: 'The garden is at km 24 on the road to Barra de Navidad, about 35 minutes from the Romantic Zone. You cannot call an Uber from there, so pay for the gala shuttle or arrange your ride back in advance.' },
      ],
      links: [
        { label: 'Botanical Garden guide', href: '/guias/jardin-botanico-de-vallarta' },
        { label: 'The Romantic Zone', href: '/destinos/zona-romantica' },
        { label: 'Getting around', href: '/planea/moverse' },
      ],
      reviewed: '2026-12-29',
    },
  },
  'wesmex-regata-internacional-2027': {
    es: {
      seo: {
        title: 'Regata WesMex 2027 en Nuevo Vallarta: fechas, clases y programa',
        description: 'WesMex es del 25 al 28 de febrero de 2027 en el Vallarta Yacht Club. Programa por día, clases, costo de inscripción y desde dónde ver las velas.',
      },
      faqs: [
        { q: '¿Cuándo es la regata WesMex 2027?', a: 'Del jueves 25 al domingo 28 de febrero de 2027. Es la edición 21.' },
        { q: '¿Cuál es el programa?', a: 'Registro el 24 y 25 de febrero, de 10:00 a 17:00. El 25 hay regata por equipos de Optimist a las 12:00 y práctica de ILCA y 420 a las 13:00. Del 26 al 28 las regatas empiezan a las 12:00. La premiación es el domingo 28 a las 18:30, en la playa de Paradise Village.' },
        { q: '¿Qué clases compiten?', a: 'Optimist, ILCA y 420. Es etapa del circuito nacional de Optimist y campeonato nacional de ILCA.' },
        { q: '¿Cuánto cuesta inscribirse?', a: 'Hasta el 12 de febrero: 1,900 pesos en Optimist e ILCA para quien viene de fuera, 2,900 para veleristas del Vallarta Yacht Club y La Cruz, y 3,800 en 420. Después sube 500 pesos. Incluye almuerzo y cena del 26 al 28. Se hace en wesmexregatta.org.' },
        { q: '¿Se puede ver sin competir?', a: 'El club la anuncia abierta al público y no publica cobro por mirar. Las Optimist navegan frente a Paradise Village y las ILCA y 420 frente a Flamingos, así que las velas se ven desde la playa.' },
        { q: '¿Dónde es?', a: 'En el Vallarta Yacht Club, Paseo de los Cocoteros 55, en Nuevo Vallarta (Nuevo Nayarit), junto a la marina de Paradise Village.' },
      ],
      links: [
        { label: 'Nuevo Vallarta', href: '/destinos/nuevo-vallarta' },
        { label: 'Hoteles todo incluido', href: '/guias/hoteles-todo-incluido' },
        { label: 'Cómo llegar', href: '/planea/como-llegar' },
      ],
      stay: true,
      reviewed: '2026-12-29',
    },
    en: {
      seo: {
        title: 'WesMex Regatta 2027 in Nuevo Vallarta: dates, classes, schedule',
        description: 'WesMex runs February 25–28, 2027 at the Vallarta Yacht Club. Day-by-day schedule, classes, entry fees and where to watch the sails from shore.',
      },
      faqs: [
        { q: 'When is the 2027 WesMex regatta?', a: 'Thursday, February 25 to Sunday, February 28, 2027. It is the 21st edition.' },
        { q: 'What is the schedule?', a: 'Check-in is February 24 and 25, from 10 am to 5 pm. On the 25th there is Optimist team racing at noon and an ILCA and 420 practice race at 1 pm. From the 26th to the 28th, racing starts at noon. Prize-giving is Sunday the 28th at 6:30 pm on the beach at Paradise Village.' },
        { q: 'Which classes race?', a: 'Optimist, ILCA and 420. It is a stage of the Mexican Optimist circuit and the ILCA national championship.' },
        { q: 'How much does it cost to enter?', a: 'Until February 12: 1,900 pesos in Optimist and ILCA for visiting sailors, 2,900 for Vallarta Yacht Club and La Cruz sailors, and 3,800 in 420. After that it goes up by 500 pesos. Lunch and dinner from the 26th to the 28th are included. Register at wesmexregatta.org.' },
        { q: 'Can I watch without racing?', a: 'The club lists it as open to the public and publishes no charge for watching. Optimists sail off Paradise Village and the ILCA and 420 classes off Flamingos, so you can see the sails from the beach.' },
        { q: 'Where is it?', a: 'At the Vallarta Yacht Club, Paseo de los Cocoteros 55, in Nuevo Vallarta (Nuevo Nayarit), next to the Paradise Village marina.' },
      ],
      links: [
        { label: 'Nuevo Vallarta', href: '/destinos/nuevo-vallarta' },
        { label: 'All-inclusive resorts', href: '/guias/hoteles-todo-incluido' },
        { label: 'Getting there', href: '/planea/como-llegar' },
      ],
      stay: true,
      reviewed: '2026-12-29',
    },
  },
  'puerto-vallarta-utmb-2027': {
    es: {
      seo: {
        title: 'UTMB Puerto Vallarta 2027: fechas, distancias y horarios de salida',
        description: 'Puerto Vallarta by UTMB es del 4 al 6 de marzo de 2027. Hora y lugar de salida de 81K, 53K, 37K, 20K y 5K, entrega de números y dónde ver la meta.',
      },
      faqs: [
        { q: '¿Cuándo es el UTMB Puerto Vallarta 2027?', a: 'Del jueves 4 al sábado 6 de marzo de 2027. El jueves es la inauguración, a las 13:00; se corre el viernes y el sábado.' },
        { q: '¿A qué hora y de dónde sale cada distancia?', a: 'Viernes 5: Hikuri 81K a las 00:00 y Nakawé 53K a las 4:00, las dos desde el Malecón. Sábado 6: Haramara 37K a las 5:00 y Pata Salada 5K a las 7:30, desde el Malecón; Ereno 20K sale en tres grupos, a las 6:45, 7:00 y 7:15, desde Canopy River.' },
        { q: '¿Cómo se llega a la salida de 20K?', a: 'La organización tiene transporte para corredores desde el Malecón, el sábado a las 5:45.' },
        { q: '¿Cuánto desnivel y cuánto tiempo hay?', a: '81K: 3,900 metros de subida y 20 horas y media de límite. 53K: 2,500 metros y 13 horas y media. 37K: 1,600 metros y 9 horas. 20K: 1,050 metros y 5 horas y media. 5K: 200 metros y 2 horas y media.' },
        { q: '¿Dónde y cuándo se recoge el número?', a: 'En la expo de la Plaza Lázaro Cárdenas, el jueves y el viernes de 12:00 a 18:00.' },
        { q: '¿Dónde se ve la llegada?', a: 'La meta está en el Malecón, junto a Los Arcos. La organización calcula que los primeros lleguen el viernes hacia las 8:30 (81K) y las 10:45 (53K), y el sábado entre las 8:00 y las 8:30 en 5K, 37K y 20K.' },
        { q: '¿Cómo es la inscripción?', a: 'En puerto-vallarta.utmb.world, con un registro para mexicanos en pesos y otro internacional en dólares. Revisa ahí el costo y si queda lugar en tu distancia.' },
      ],
      links: [
        { label: 'Centro y Malecón', href: '/destinos/centro' },
        { label: 'Dónde hospedarse', href: '/guias/donde-hospedarse-en-puerto-vallarta' },
        { label: 'Cómo llegar', href: '/planea/como-llegar' },
      ],
      stay: true,
      reviewed: '2026-12-29',
    },
    en: {
      seo: {
        title: 'Puerto Vallarta by UTMB 2027: dates, distances and start times',
        description: 'Puerto Vallarta by UTMB is March 4–6, 2027. Start times and places for the 81K, 53K, 37K, 20K and 5K, bib pickup and where to watch the finish.',
      },
      faqs: [
        { q: 'When is Puerto Vallarta by UTMB 2027?', a: 'Thursday, March 4 to Saturday, March 6, 2027. The opening ceremony is Thursday at 1 pm; the races are on Friday and Saturday.' },
        { q: 'When and where does each distance start?', a: 'Friday the 5th: Hikuri 81K at midnight (00:00) and Nakawé 53K at 4 am, both on the Malecón. Saturday the 6th: Haramara 37K at 5 am and Pata Salada 5K at 7:30 am, on the Malecón; Ereno 20K starts in three waves, at 6:45, 7:00 and 7:15 am, at Canopy River.' },
        { q: 'How do I get to the 20K start?', a: 'The organizers run transport for athletes from the Malecón on Saturday at 5:45 am.' },
        { q: 'How much climbing is there, and what are the time limits?', a: '81K: 3,900 meters of climbing and a 20.5-hour limit. 53K: 2,500 meters and 13.5 hours. 37K: 1,600 meters and 9 hours. 20K: 1,050 meters and 5.5 hours. 5K: 200 meters and 2.5 hours.' },
        { q: 'Where and when is bib pickup?', a: 'At the expo in Plaza Lázaro Cárdenas, Thursday and Friday from noon to 6 pm.' },
        { q: 'Where can I watch the finish?', a: 'The finish line is on the Malecón, next to Los Arcos. Organizers expect the first runners on Friday at about 8:30 am (81K) and 10:45 am (53K), and on Saturday between 8:00 and 8:30 am in the 5K, 37K and 20K.' },
        { q: 'How do I register?', a: 'At puerto-vallarta.utmb.world, with one form for Mexican runners in pesos and an international one in US dollars. Check there for the fee and whether your distance still has space.' },
      ],
      links: [
        { label: 'Downtown and the Malecón', href: '/destinos/centro' },
        { label: 'Where to stay', href: '/guias/donde-hospedarse-en-puerto-vallarta' },
        { label: 'Getting there', href: '/planea/como-llegar' },
      ],
      stay: true,
      reviewed: '2026-12-29',
    },
  },
  'banderas-bay-regatta-2027': {
    es: {
      seo: {
        title: 'Banderas Bay Regatta 2027: programa, inscripción y dónde verla',
        description: 'La regata de Bahía de Banderas es del 16 al 20 de marzo de 2027 en Nuevo Vallarta. Programa por día, desfile de barcos, premiación y costo de inscripción.',
      },
      faqs: [
        { q: '¿Cuándo es la Banderas Bay Regatta 2027?', a: 'Del martes 16 al sábado 20 de marzo de 2027. El 16 es el registro y la inauguración en tierra; los barcos salen al agua desde el 17.' },
        { q: '¿Cuál es el programa?', a: 'Martes 16: registro de 14:00 a 17:00, junta de capitanes a las 17:30 e inauguración a las 18:30, en el Vallarta Yacht Club. Miércoles 17: desfile de barcos a las 14:00 y regata de práctica a las 14:30. Del 18 al 20: regatas de 12:00 a 17:00. Sábado 20: premiación en la playa de Paradise Village.' },
        { q: '¿Desde dónde se ve?', a: 'Las salidas suelen ser frente a los hoteles Marival o Flamingos, cerca de la orilla, así que las velas se alcanzan a ver desde la playa de Nuevo Vallarta. No hay una zona para el público.' },
        { q: '¿Cuánto cuesta inscribir un barco?', a: '150 dólares, o 125 hasta el 15 de febrero. Anotarse como tripulante voluntario no cuesta. Todo se hace en banderasbayregatta.com.' },
        { q: '¿Se puede ir a la premiación?', a: 'Hay boletos de 45 dólares, y de 50 desde el 19 de marzo, con cena, música en vivo y fuegos artificiales. El programa la pone de 18:00 a 22:00 y la página de boletos, de 19:00 a 23:00: confirma la hora al comprar.' },
        { q: '¿Dónde es?', a: 'En el Vallarta Yacht Club, Paseo de los Cocoteros 55, en Nuevo Vallarta (Nuevo Nayarit), junto a la marina de Paradise Village.' },
      ],
      links: [
        { label: 'Nuevo Vallarta', href: '/destinos/nuevo-vallarta' },
        { label: 'La Cruz de Huanacaxtle', href: '/destinos/la-cruz-de-huanacaxtle' },
        { label: 'Yates y lanchas', href: '/que-hacer/yates' },
      ],
      reviewed: '2026-12-29',
    },
    en: {
      seo: {
        title: 'Banderas Bay Regatta 2027: schedule, entry and where to watch',
        description: 'The Banderas Bay Regatta is March 16–20, 2027 in Nuevo Vallarta. Day-by-day schedule, boat parade, awards night, entry fee and where to watch.',
      },
      faqs: [
        { q: 'When is the 2027 Banderas Bay Regatta?', a: 'Tuesday, March 16 to Saturday, March 20, 2027. The 16th is check-in and the kick-off on land; boats are on the water from the 17th.' },
        { q: 'What is the schedule?', a: 'Tuesday the 16th: check-in from 2 to 5 pm, skippers’ meeting at 5:30 pm and kick-off at 6:30 pm, at the Vallarta Yacht Club. Wednesday the 17th: boat parade at 2 pm and practice race at 2:30 pm. The 18th to the 20th: racing from noon to 5 pm. Saturday the 20th: awards on the beach at Paradise Village.' },
        { q: 'Where can I watch from?', a: 'Starts are usually off the Marival or Flamingos resorts, close to shore, so you can see the sails from the beach in Nuevo Vallarta. There is no designated spectator area.' },
        { q: 'How much does it cost to enter a boat?', a: 'US$150, or US$125 until February 15. Signing up as volunteer crew is free. Everything is done at banderasbayregatta.com.' },
        { q: 'Can I go to the awards night?', a: 'Tickets are US$45, or US$50 from March 19, with dinner, live music and fireworks. The schedule says 6 to 10 pm and the ticket page says 7 to 11 pm, so confirm the time when you buy.' },
        { q: 'Where is it?', a: 'At the Vallarta Yacht Club, Paseo de los Cocoteros 55, in Nuevo Vallarta (Nuevo Nayarit), next to the Paradise Village marina.' },
      ],
      links: [
        { label: 'Nuevo Vallarta', href: '/destinos/nuevo-vallarta' },
        { label: 'La Cruz de Huanacaxtle', href: '/destinos/la-cruz-de-huanacaxtle' },
        { label: 'Yachts and boats', href: '/que-hacer/yates' },
      ],
      reviewed: '2026-12-29',
    },
  },
  'vallarta-fest-de-voleibol-2027': {
    es: {
      seo: {
        title: 'Vallarta Fest de Voleibol 2027: fechas, sede e inscripción',
        description: 'Primer Vallarta Fest de Voleibol: del 19 al 21 de marzo de 2027 en la API de Puerto Vallarta. Categorías, costo por equipo, fecha límite y dónde dormir.',
      },
      faqs: [
        { q: '¿Cuándo es el Vallarta Fest de Voleibol 2027?', a: 'Del viernes 19 al domingo 21 de marzo de 2027. Es la primera edición.' },
        { q: '¿Dónde se juega?', a: 'En las instalaciones de la API (Administración Portuaria Integral) de Puerto Vallarta, en el bulevar Francisco Medina Ascencio km 4.5, junto a la terminal marítima. Es voleibol de sala, no de playa.' },
        { q: '¿Cómo se inscribe un equipo?', a: 'Cuesta 1,200 pesos por equipo y se cierra el lunes 15 de marzo de 2027. La convocatoria completa, con la forma de pago y el contacto, está en la página de Facebook Vallarta Fest Voleibol.' },
        { q: '¿Qué categorías hay?', a: 'Infantil mixto (nacidos en 2015 y 2016) y Sub 13, Sub 15, Sub 17, Sub 19 y Sub 21, femenil y varonil. Las varoniles se abren con un mínimo de ocho equipos.' },
        { q: '¿A qué hora son los partidos y cuánto cuesta entrar?', a: 'Al 29 de diciembre de 2026 no se ha publicado el horario ni si se cobra la entrada al público.' },
        { q: '¿Dónde conviene dormir?', a: 'En Marina Vallarta o en la Zona Hotelera: las dos quedan junto al puerto. El torneo termina un día antes de que empiece la Semana Santa (22 al 28 de marzo), así que aparta con tiempo.' },
      ],
      links: [
        { label: 'Marina Vallarta', href: '/destinos/marina-vallarta' },
        { label: 'La Zona Hotelera', href: '/destinos/zona-hotelera' },
        { label: 'Cómo llegar', href: '/planea/como-llegar' },
      ],
      stay: true,
      reviewed: '2026-12-29',
    },
    en: {
      seo: {
        title: 'Vallarta Volleyball Fest 2027: dates, venue and registration',
        description: 'The first Vallarta Volleyball Fest is March 19–21, 2027 at Puerto Vallarta’s port facilities. Categories, team fee, deadline, venue and where to stay.',
      },
      faqs: [
        { q: 'When is the 2027 Vallarta Volleyball Fest?', a: 'Friday, March 19 to Sunday, March 21, 2027. It is the first edition.' },
        { q: 'Where is it played?', a: 'At the port authority (API) facilities in Puerto Vallarta, at Boulevard Francisco Medina Ascencio km 4.5, next to the cruise terminal. It is indoor volleyball, not beach volleyball.' },
        { q: 'How does a team register?', a: 'It costs 1,200 pesos per team and closes on Monday, March 15, 2027. The full rules, payment details and contact are on the Vallarta Fest Voleibol Facebook page, in Spanish.' },
        { q: 'What are the categories?', a: 'Mixed children (born in 2015 and 2016), and girls’ and boys’ U13, U15, U17, U19 and U21. Boys’ categories need at least eight teams to open.' },
        { q: 'What time are the matches, and is there an entry fee?', a: 'As of December 29, 2026, neither the match times nor any public entry fee has been published.' },
        { q: 'Where should I stay?', a: 'Marina Vallarta or the Hotel Zone: both are next to the port. The tournament ends the day before Holy Week starts (March 22–28), so book early.' },
      ],
      links: [
        { label: 'Marina Vallarta', href: '/destinos/marina-vallarta' },
        { label: 'The Hotel Zone', href: '/destinos/zona-hotelera' },
        { label: 'Getting there', href: '/planea/como-llegar' },
      ],
      stay: true,
      reviewed: '2026-12-29',
    },
  },
  'banderas-bay-music-festival-2027': {
    es: {
      seo: {
        title: 'Banderas Bay Music Festival 2027: horario, boletos y bandas',
        description: 'Del 4 al 6 de febrero de 2027 en Los Arroyos Verdes, Bucerías. A qué hora toca cada banda, cuánto cuesta el boleto por día y cómo llegar.',
      },
      lineup: { title: 'Bandas de 2027', names: ['The Paperboys', 'Locarno', 'David Jacobs-Strain & Bob Beach', 'The Blue Sky Iguanas'] },
      faqs: [
        { q: '¿Cuándo es el Banderas Bay Music Festival 2027?', a: 'Del jueves 4 al sábado 6 de febrero de 2027. Las puertas abren a las 15:30 y la música va de 17:00 a 22:00.' },
        { q: '¿A qué hora toca cada banda?', a: 'Igual los tres días: The Blue Sky Iguanas de 17:00 a 17:50, The Paperboys de 18:05 a 19:15, David Jacobs-Strain con Bob Beach de 19:30 a 20:30 y Locarno de 20:45 a 22:00. Cada día cambian de canciones.' },
        { q: '¿Cuánto cuesta el boleto?', a: 'En línea, 43 dólares por día. El boleto impreso, que se vende en Bucerías, cuesta 800 pesos por día. No hay pase de tres días ni reembolsos. Son los precios publicados al 31 de diciembre de 2026.' },
        { q: '¿Se puede comprar en la entrada?', a: 'Solo si quedan, desde las 16:00. El festival avisa que casi siempre se agotan: son 300 asientos.' },
        { q: '¿Dónde es y cómo se llega?', a: 'En Los Arroyos Verdes, avenida Estaciones 1099, en Bucerías. El festival no pone transporte: se llega en taxi, en auto por aplicación o en coche.' },
        { q: '¿Pueden ir niños?', a: 'Desde los 12 años. No se permiten perros ni comida de fuera, y la alberca está cerrada porque ahí se monta el escenario.' },
      ],
      links: [
        { label: 'Bucerías', href: '/destinos/bucerias' },
        { label: 'Cómo moverse', href: '/planea/moverse' },
        { label: 'Cómo llegar a Puerto Vallarta', href: '/planea/como-llegar' },
      ],
      reviewed: '2026-12-31',
    },
    en: {
      seo: {
        title: 'Banderas Bay Music Festival 2027: set times and tickets',
        description: 'February 4–6, 2027 at Los Arroyos Verdes in Bucerías. Set times for each band, ticket price per day and how to get there.',
      },
      lineup: { title: '2027 bands', names: ['The Paperboys', 'Locarno', 'David Jacobs-Strain & Bob Beach', 'The Blue Sky Iguanas'] },
      faqs: [
        { q: 'When is the Banderas Bay Music Festival 2027?', a: 'Thursday, February 4 to Saturday, February 6, 2027. Gates open at 3:30 pm and music runs from 5 to 10 pm.' },
        { q: 'What time does each band play?', a: 'The same on all three days: The Blue Sky Iguanas 5:00–5:50 pm, The Paperboys 6:05–7:15 pm, David Jacobs-Strain and Bob Beach 7:30–8:30 pm, and Locarno 8:45–10:00 pm. Set lists change each day.' },
        { q: 'How much are tickets?', a: 'US$43 per day online. Printed tickets sold in Bucerías are 800 pesos per day. There is no three-day pass and no refunds. Prices as published on December 31, 2026.' },
        { q: 'Can I buy tickets at the gate?', a: 'Only if any are left, from 4 pm. The festival says it generally sells out: there are 300 seats.' },
        { q: 'Where is it and how do I get there?', a: 'At Los Arroyos Verdes, Avenida Estaciones 1099, Bucerías. The festival does not run a shuttle, so come by taxi, ride app or car.' },
        { q: 'Can kids go?', a: 'From age 12. Dogs and outside food are not allowed, and the pool is closed because the stage is set up there.' },
      ],
      links: [
        { label: 'Bucerías', href: '/destinos/bucerias' },
        { label: 'Getting around', href: '/planea/moverse' },
        { label: 'Getting to Puerto Vallarta', href: '/planea/como-llegar' },
      ],
      reviewed: '2026-12-31',
    },
  },
  'soleita-festival-2027': {
    es: {
      seo: {
        title: 'Soleita Festival 2027 en Sayulita: fechas, pases y sede',
        description: 'Soleita es del 22 al 25 de abril de 2027, en Sayulita y Monkey Mountain. Horario, transporte oficial, edad mínima y qué falta por anunciar.',
      },
      faqs: [
        { q: '¿Cuándo es Soleita Festival 2027?', a: 'Del jueves 22 al domingo 25 de abril de 2027. Como la música termina a las 6:00, la última noche acaba el lunes 26 por la mañana.' },
        { q: '¿Dónde es?', a: 'El jueves en Sayulita, en una sede que se confirma más cerca de la fecha. De viernes a domingo, en Monkey Mountain, en Litibú, a unos 25 minutos en coche de Sayulita.' },
        { q: '¿Quién toca?', a: 'El cartel de 2027 no se ha anunciado. El programa completo sale dos semanas antes del festival.' },
        { q: '¿Cómo se compran los pases?', a: 'En soleitafestival.com o en su página de Ticket Tailor, en dólares. El hospedaje se paga aparte. No hay reembolsos y el cupo es de 400 personas.' },
        { q: '¿Hay transporte a Monkey Mountain?', a: 'Sí, entre Sayulita y la sede: 10 dólares por día o 30 por los tres días. Se puede salir y volver a entrar con la pulsera.' },
        { q: '¿Hay edad mínima?', a: 'Sí, 18 años, con identificación oficial.' },
      ],
      links: [
        { label: 'Sayulita', href: '/destinos/sayulita' },
        { label: 'Del aeropuerto a tu hotel', href: '/planea/traslados' },
        { label: 'Playas de la Riviera Nayarit', href: '/guias/mejores-playas-riviera-nayarit' },
      ],
      reviewed: '2026-12-31',
    },
    en: {
      seo: {
        title: 'Soleita Festival 2027, Sayulita: dates, passes and venues',
        description: 'Soleita runs April 22–25, 2027 in Sayulita and at Monkey Mountain. Hours, official shuttle, minimum age and what is still to be announced.',
      },
      faqs: [
        { q: 'When is Soleita Festival 2027?', a: 'Thursday, April 22 to Sunday, April 25, 2027. Music ends at 6 am, so the last night finishes on Monday morning, April 26.' },
        { q: 'Where is it?', a: 'Thursday is in Sayulita, at a venue to be confirmed closer to the date. Friday to Sunday is at Monkey Mountain in Litibú, about 25 minutes by car from Sayulita.' },
        { q: 'Who is playing?', a: 'The 2027 lineup has not been announced. The full schedule comes out two weeks before the festival.' },
        { q: 'How do I buy a pass?', a: 'At soleitafestival.com or on its Ticket Tailor page, in US dollars. Lodging is sold separately. There are no refunds, and capacity is 400 people.' },
        { q: 'Is there a shuttle to Monkey Mountain?', a: 'Yes, from Sayulita: US$10 per day or US$30 for all three days. You can leave and come back in with your wristband.' },
        { q: 'Is there a minimum age?', a: 'Yes, 18, with government-issued ID.' },
      ],
      links: [
        { label: 'Sayulita', href: '/destinos/sayulita' },
        { label: 'Airport to your hotel', href: '/planea/traslados' },
        { label: 'Riviera Nayarit beaches', href: '/guias/mejores-playas-riviera-nayarit' },
      ],
      reviewed: '2026-12-31',
    },
  },
  'three-hens-and-a-rooster-market-2026-2027': {
    es: {
      seo: {
        title: 'Three Hens and a Rooster: el mercado de los sábados en Isla Cuale',
        description: 'Cada sábado de 9:00 a 13:00 en la Isla del Río Cuale, Puerto Vallarta, hasta finales de febrero de 2027. Qué venden y cómo combinarlo.',
      },
      faqs: [
        { q: '¿Qué días abre?', a: 'Los sábados de 9:00 a 13:00. La temporada va del 5 de diciembre de 2026 a finales de febrero de 2027.' },
        { q: '¿Dónde está?', a: 'En la Isla del Río Cuale, entre el Centro y la Zona Romántica. Se llega a pie desde el Malecón.' },
        { q: '¿Qué se vende?', a: 'Pan y repostería, textiles mexicanos hechos a mano, plantas tropicales y artesanía de la región.' },
        { q: '¿Se puede ir con perro?', a: 'Sí, aceptan mascotas.' },
        { q: '¿Hay otro mercado el sábado?', a: 'Sí, el Olas Altas Farmers Market, en el Parque Lázaro Cárdenas de la Zona Romántica, también los sábados por la mañana. Se pueden visitar los dos a pie.' },
      ],
      links: [
        { label: 'Centro y Malecón', href: '/destinos/centro' },
        { label: 'Zona Romántica', href: '/destinos/zona-romantica' },
        { label: 'Puerto Vallarta pet friendly', href: '/guias/pet-friendly' },
      ],
      stay: true,
      reviewed: '2026-12-31',
    },
    en: {
      seo: {
        title: 'Three Hens and a Rooster Market, Puerto Vallarta: Saturday hours',
        description: 'Every Saturday, 9 am to 1 pm, on Isla Cuale in Puerto Vallarta, through late February 2027. What is for sale and what to pair it with.',
      },
      faqs: [
        { q: 'When is it open?', a: 'Saturdays, 9 am to 1 pm. The season runs from December 5, 2026 to late February 2027.' },
        { q: 'Where is it?', a: 'On Isla del Río Cuale, between downtown and the Zona Romántica. You can walk there from the Malecón.' },
        { q: 'What is for sale?', a: 'Bread and baked goods, handmade Mexican textiles, tropical plants and regional crafts.' },
        { q: 'Can I bring my dog?', a: 'Yes, pets are welcome.' },
        { q: 'Is there another Saturday market?', a: 'Yes, the Olas Altas Farmers Market at Lázaro Cárdenas Park in the Zona Romántica, also on Saturday mornings. You can do both on foot.' },
      ],
      links: [
        { label: 'Downtown and the Malecón', href: '/destinos/centro' },
        { label: 'The Romantic Zone', href: '/destinos/zona-romantica' },
        { label: 'Pet-friendly Puerto Vallarta', href: '/guias/pet-friendly' },
      ],
      stay: true,
      reviewed: '2026-12-31',
    },
  },
};

export const eventDetail = (slug: string, lang: Lang): EventDetail | undefined => DETAILS[slug]?.[lang];
