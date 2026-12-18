// Descripción para Google y preguntas frecuentes de los destinos (lib/destinations.ts). Salen en
// /destinos/[slug] y como datos estructurados FAQPage. Se escribieron a partir de lo que la gente busca
// en Search Console (dic 2026). Los datos de transporte y reglas se corroboraron el 17 dic 2026 (fuentes
// en docs/web/destinos-seo.md); los horarios y tarifas cambian, por eso no se ponen precios.
// La versión en inglés está en lib/en/destination-faqs-en.ts, con las mismas claves y el mismo orden.

import type { Lang } from './i18n';
import { DESTINATION_SEO_EN } from './en/destination-faqs-en';

export type Faq = { q: string; a: string };
export type DestinationSeo = {
  /** Descripción para Google (140–160 caracteres). */
  description: string;
  faqs: Faq[];
};

export const DESTINATION_SEO: Record<string, DestinationSeo> = {
  'islas-marietas': {
    description: 'Cómo visitar las Islas Marietas: desde dónde salen los tours, cómo se entra a la Playa Escondida, cupo, qué llevar y dónde hospedarte cerca.',
    faqs: [
      {
        q: '¿Hay hoteles en las Islas Marietas?',
        a: 'No. Las Islas Marietas son un parque nacional deshabitado: no hay hoteles y no se puede dormir ni acampar en ellas. Para quedar cerca, hospédate en Punta de Mita, a 15 o 20 minutos en lancha, o en Nuevo Vallarta, La Cruz de Huanacaxtle o Bucerías, a menos de una hora.',
      },
      {
        q: '¿Se puede ir a las Islas Marietas por cuenta propia?',
        a: 'No. Solo se visitan con operadores que tienen permiso del parque, en tour compartido o en lancha privada. Algunos tours cobran aparte el brazalete del parque nacional; pregúntalo antes de pagar.',
      },
      {
        q: '¿Cómo se entra a la Playa Escondida (Playa del Amor)?',
        a: 'Nadando por un túnel de roca, con chaleco salvavidas y casco, en grupos pequeños y por poco tiempo. Tiene un cupo de 116 personas al día y suele abrir de miércoles a domingo, así que no todos los tours la incluyen: confirma que el tuyo tenga la entrada del día. Los operadores ponen además límites de edad.',
      },
      {
        q: '¿Desde dónde salen los tours y cuánto se tarda en llegar?',
        a: 'Desde Punta de Mita el trayecto es de unos 15 a 20 minutos. Desde Nuevo Vallarta y La Cruz de Huanacaxtle, entre 45 minutos y una hora, y desde Marina Vallarta alrededor de una hora, casi siempre en tours de día completo con comida.',
      },
      {
        q: '¿Qué hay que llevar?',
        a: 'Bloqueador biodegradable (es obligatorio en el parque), traje de baño puesto, toalla, pastilla para el mareo si la necesitas y efectivo para propinas. De diciembre a marzo es temporada de ballena jorobada y es común verlas en el camino.',
      },
    ],
  },
  'punta-de-mita': {
    description: 'Guía de Punta de Mita: cómo llegar desde Puerto Vallarta en auto o camión, la playa pública de El Anclote, surf y las lanchas a las Islas Marietas.',
    faqs: [
      {
        q: '¿Cómo llegar a Punta de Mita desde Puerto Vallarta?',
        a: 'En auto son 50 a 60 minutos hacia el norte por la carretera 200 y la carretera a Punta de Mita. En transporte público salen camiones de las líneas Compostela y ATM desde la central de autobuses y desde la parada de Walmart y Sam’s Club, cerca del aeropuerto; tardan entre una hora y hora y media según las paradas, y se paga en efectivo. También hay taxi y Uber.',
      },
      {
        q: '¿Punta de Mita es solo para hoteles de lujo?',
        a: 'No. Además de los resorts, tiene un pueblo con playa pública (El Anclote), restaurantes de mariscos frente al mar y escuelas de surf. Se puede ir a pasar el día sin hospedarse en un hotel.',
      },
      {
        q: '¿Se puede ir a las Islas Marietas desde Punta de Mita?',
        a: 'Sí, y es el trayecto más corto: unos 15 a 20 minutos en lancha desde su muelle. Por eso es la mejor salida si te mareas en barco o si solo quieres un tour de medio día.',
      },
      {
        q: '¿Punta de Mita tiene la misma hora que Puerto Vallarta?',
        a: 'Sí. Punta de Mita está en Nayarit, en el municipio de Bahía de Banderas, que usa la misma hora que Puerto Vallarta (la del centro de México).',
      },
    ],
  },
  sayulita: {
    description: 'Guía de Sayulita, Pueblo Mágico de surf: cómo llegar desde Puerto Vallarta en camión o en auto, playas tranquilas, qué hacer y cuándo ir.',
    faqs: [
      {
        q: '¿Cómo llegar a Sayulita desde Puerto Vallarta?',
        a: 'En auto son 50 a 60 minutos por la carretera 200 hacia Tepic. En camión, busca el de la línea Compostela (blanco con verde), que sale de la central de autobuses y pasa por la parada de Walmart y Sam’s Club, cerca del aeropuerto. Pasa cada 15 o 20 minutos de la mañana a la noche, tarda alrededor de una hora y se paga en efectivo.',
      },
      {
        q: '¿Sayulita es buena para aprender surf?',
        a: 'Sí. La ola de la playa principal es amable para principiantes y hay muchas escuelas que rentan tabla y dan clases de una o dos horas.',
      },
      {
        q: '¿Cuál es la playa más tranquila de Sayulita?',
        a: 'Playa de los Muertos, a la que se llega caminando por el panteón al sur del pueblo, y Playa Carricitos, al norte. Las dos tienen menos gente que la playa principal.',
      },
      {
        q: '¿Hace falta auto para moverse en Sayulita?',
        a: 'No. El pueblo se recorre a pie y se puede rentar un carrito de golf para ir a las playas cercanas. El auto sirve si quieres conocer San Pancho, Lo de Marcos o Punta de Mita el mismo día.',
      },
      {
        q: '¿Sayulita es Pueblo Mágico?',
        a: 'Sí, desde 2015. Pasó de pueblo de pescadores a uno de los destinos de surf más conocidos del Pacífico mexicano.',
      },
    ],
  },
  'nuevo-vallarta': {
    description: 'Qué es Nuevo Vallarta y cómo llegar: playas, marina, resorts todo incluido y tortugas, a 15 minutos del aeropuerto de Puerto Vallarta, ya en Nayarit.',
    faqs: [
      {
        q: '¿Nuevo Vallarta es parte de Puerto Vallarta?',
        a: 'No. Nuevo Vallarta está en Nayarit, al cruzar el río Ameca, en el municipio de Bahía de Banderas. Es una zona de resorts, canales, marinas y campos de golf distinta de la ciudad de Puerto Vallarta, que está en Jalisco.',
      },
      {
        q: '¿Qué tan lejos está Nuevo Vallarta del aeropuerto?',
        a: 'Unos 15 minutos en auto por la carretera 200 hacia el norte. Al centro de Puerto Vallarta son unos 25 a 40 minutos, según el tráfico.',
      },
      {
        q: '¿Nuevo Vallarta tiene otra hora que Puerto Vallarta?',
        a: 'No. Aunque está en Nayarit, el municipio de Bahía de Banderas usa la misma hora que Puerto Vallarta. La que cambia es la del resto de Nayarit, como Rincón de Guayabitos, que tiene una hora menos.',
      },
      {
        q: '¿Qué hacer en Nuevo Vallarta?',
        a: 'Hospedarte en un todo incluido con niños, salir de la marina a ver ballenas (de diciembre a marzo) o a las Islas Marietas, liberar tortugas en temporada y jugar golf. Bucerías, con su malecón y sus mariscos, queda a 15 minutos.',
      },
    ],
  },
  bucerias: {
    description: 'Guía de Bucerías: cómo llegar desde Puerto Vallarta, qué hacer, mariscos frente al mar, kitesurf y galerías en este pueblo de la Riviera Nayarit.',
    faqs: [
      {
        q: '¿Cómo llegar a Bucerías desde Puerto Vallarta?',
        a: 'En auto son unos 35 minutos por la carretera 200 hacia el norte. En camión, toma uno de las líneas Compostela o ATM con letrero a Bucerías o a Punta de Mita, en la central de autobuses o en la parada de Walmart y Sam’s Club, cerca del aeropuerto.',
      },
      {
        q: '¿Bucerías está en Puerto Vallarta?',
        a: 'No. Bucerías es un pueblo de Nayarit, en el municipio de Bahía de Banderas, del otro lado del río Ameca. Tiene la misma hora que Puerto Vallarta.',
      },
      {
        q: '¿Qué hacer en Bucerías?',
        a: 'Comer mariscos con los pies en la arena, caminar su playa larga, ver o aprender kitesurf por la tarde, cuando sube el viento, y recorrer el mercado de artesanías y las galerías del centro.',
      },
      {
        q: '¿Bucerías es buena opción para hospedarse?',
        a: 'Sí, si buscas un pueblo tranquilo con playa y restaurantes a pie, más barato que Nuevo Vallarta y a media hora del aeropuerto. Hay hoteles pequeños, departamentos y casas de renta.',
      },
    ],
  },
  guayabitos: {
    description: 'Cómo llegar a Rincón de Guayabitos desde Puerto Vallarta en camión o en auto, su hora distinta, la Isla del Coral y su playa de aguas calmas para niños.',
    faqs: [
      {
        q: '¿Cómo llegar a Rincón de Guayabitos desde Puerto Vallarta?',
        a: 'En auto es alrededor de hora y media por la carretera 200 hacia Tepic, pasando La Peñita. En camión salen de la central de autobuses de Puerto Vallarta las líneas que van hacia Tepic, como Pacífico, varias veces por hora; tardan entre una hora y cuarto y hora y media. Confirma en taquilla que el camión pare en Guayabitos.',
      },
      {
        q: '¿Guayabitos tiene otra hora que Puerto Vallarta?',
        a: 'Sí. Rincón de Guayabitos está en el municipio de Compostela, que usa la hora del Pacífico: una hora menos que Puerto Vallarta y que Nuevo Vallarta. Tenlo en cuenta para el check-in, los tours y el regreso al aeropuerto.',
      },
      {
        q: '¿Guayabitos es bueno para ir con niños?',
        a: 'Sí, es su fuerte. La bahía es de aguas calmas y poco profundas, ideal para nadar con niños, y está llena de hoteles y bungalows familiares frente a la playa.',
      },
      {
        q: '¿Cómo se llega a la Isla del Coral?',
        a: 'En lancha desde la playa de Guayabitos; las salidas se contratan ahí mismo con los lancheros. En la isla se hace snorkel y se pasa el día en la playa.',
      },
    ],
  },
  'las-animas': {
    description: 'Cómo llegar a Playa Las Ánimas: panga desde Boca de Tomatlán o el muelle de Los Muertos, el sendero costero y a qué hora sale la última lancha.',
    faqs: [
      {
        q: '¿Cómo llegar a Playa Las Ánimas?',
        a: 'Solo por mar o a pie: no hay carretera. Lo más fácil es tomar la panga en Boca de Tomatlán, que tarda de 15 a 20 minutos. También salen lanchas del muelle de Playa Los Muertos, en la Zona Romántica (de 30 a 40 minutos, con menos salidas), y hay un sendero costero desde Boca que se camina en hora y media a dos horas, pasando por Playa Colomitos.',
      },
      {
        q: '¿Hasta qué hora hay lanchas de regreso?',
        a: 'Las pangas de regreso a Boca de Tomatlán pueden dejar de salir hacia las 5 de la tarde. Pregunta la hora de la última al llegar y no la dejes para el final.',
      },
      {
        q: '¿Qué hacer en Las Ánimas?',
        a: 'Comer pescado en una de sus palapas, nadar, rentar paddle o kayak y hacer snorkel. Desde ahí también salen pangas a Quimixto y Majahuitas.',
      },
    ],
  },
  'boca-de-tomatlan': {
    description: 'Cómo llegar a Boca de Tomatlán desde Puerto Vallarta y qué hacer: pangas a Las Ánimas, Quimixto y Yelapa, el sendero a Colomitos y las pozas del río.',
    faqs: [
      {
        q: '¿Cómo llegar a Boca de Tomatlán?',
        a: 'En el camión con letrero "Boca" que sale de la Zona Romántica hacia el sur, o en taxi o Uber por la carretera 200. Son unos 30 minutos desde el centro de Puerto Vallarta.',
      },
      {
        q: '¿A dónde se puede ir en lancha desde Boca de Tomatlán?',
        a: 'Es el muelle de las playas sin carretera de la costa sur: Las Ánimas (de 15 a 20 minutos), Quimixto, Majahuitas y Yelapa. Las pangas salen seguido durante el día y se paga en efectivo.',
      },
      {
        q: '¿Se puede caminar de Boca de Tomatlán a Las Ánimas?',
        a: 'Sí. El sendero costero sale de Boca, pasa por Playa Colomitos y llega a Las Ánimas en hora y media a dos horas. Lleva agua y calzado cerrado, y regresa en panga si no quieres volver a pie.',
      },
    ],
  },
  'la-cruz-de-huanacaxtle': {
    description: 'Cómo llegar a La Cruz de Huanacaxtle desde Puerto Vallarta y qué hacer: su marina, el mercado del domingo, pescado fresco y salidas a ver ballenas.',
    faqs: [
      {
        q: '¿Cómo llegar a La Cruz de Huanacaxtle desde Puerto Vallarta?',
        a: 'En auto son unos 40 minutos hacia el norte por la carretera 200 y la carretera a Punta de Mita. En camión, toma uno de las líneas Compostela o ATM con rumbo a Punta de Mita en la central de autobuses o en la parada de Walmart y Sam’s Club, cerca del aeropuerto, y pide bajar en La Cruz.',
      },
      {
        q: '¿Qué hacer en La Cruz de Huanacaxtle?',
        a: 'Ir al mercado del domingo en la marina, comprar pescado fresco en el muelle de pescadores, comer mariscos y salir a pescar, a ver ballenas (de diciembre a marzo) o a las Islas Marietas.',
      },
      {
        q: '¿La Cruz tiene la misma hora que Puerto Vallarta?',
        a: 'Sí. Está en el municipio de Bahía de Banderas, en Nayarit, que usa la misma hora que Puerto Vallarta.',
      },
    ],
  },
};

export function destinationSeo(slug: string, lang: Lang = 'es'): DestinationSeo | undefined {
  if (lang === 'en') return DESTINATION_SEO_EN[slug] ?? DESTINATION_SEO[slug];
  return DESTINATION_SEO[slug];
}
