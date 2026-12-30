// Descripción para Google y preguntas frecuentes de los destinos (lib/destinations.ts). Salen en
// /destinos/[slug] y como datos estructurados FAQPage. Se escribieron a partir de lo que la gente busca
// en Search Console (dic 2026). Los datos de transporte y reglas se corroboraron el 17 dic 2026 (fuentes
// en docs/web/destinos-seo.md); los horarios y tarifas cambian, por eso no se ponen precios.
// La versión en inglés está en lib/en/destination-faqs-en.ts, con las mismas claves y el mismo orden.

import type { Lang } from './i18n';
import { DESTINATION_SEO_EN } from './en/destination-faqs-en';

export type Faq = { q: string; a: string };
export type DestinationSeo = {
  /** Título para Google, si el general ("qué hacer, dónde dormir y cómo llegar") no dice lo que la gente busca. */
  title?: string;
  /** Descripción para Google (140–160 caracteres). */
  description: string;
  faqs: Faq[];
};

export const DESTINATION_SEO: Record<string, DestinationSeo> = {
  'islas-marietas': {
    title: 'Islas Marietas: tours, Playa Escondida y hoteles cerca',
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
  'zona-romantica': {
    description: 'Qué es la Zona Romántica de Puerto Vallarta y qué hacer: Playa Los Muertos y su muelle, galerías, restaurantes, vida nocturna y lanchas a la costa sur.',
    faqs: [
      {
        q: '¿Qué es la Zona Romántica de Puerto Vallarta?',
        a: 'Es el barrio viejo de Puerto Vallarta, al sur del río Cuale: la colonia Emiliano Zapata. Tiene calles angostas con restaurantes, galerías, bares y hoteles boutique, y termina en Playa Los Muertos. Es el centro de la vida LGBT+ de la bahía.',
      },
      {
        q: '¿Qué hacer en la Zona Romántica?',
        a: 'Ver el atardecer desde el muelle de Los Muertos, recorrer las galerías y el parque Lázaro Cárdenas, cenar y salir por la calle Olas Altas y tomar en el muelle la lancha a Yelapa o Las Ánimas.',
      },
      {
        q: '¿Hace falta auto para quedarse en la Zona Romántica?',
        a: 'No. Es de los lugares más caminables de la costa: al centro y al malecón se llega a pie cruzando el río Cuale, y de aquí salen los camiones a Mismaloya, Boca de Tomatlán y El Tuito. Del aeropuerto son unos 25 minutos en taxi.',
      },
    ],
  },
  mismaloya: {
    description: 'Dónde está Mismaloya y qué hacer: la playa de "La noche de la iguana", snorkel en Los Arcos, hoteles cercanos y cómo llegar desde Puerto Vallarta.',
    faqs: [
      {
        q: '¿Dónde está Mismaloya?',
        a: 'Es una ensenada del municipio de Puerto Vallarta, unos 12 kilómetros al sur del centro por la carretera 200 a Barra de Navidad. Ahí desemboca el río Mismaloya y enfrente están Los Arcos.',
      },
      {
        q: '¿Cómo llegar a Mismaloya?',
        a: 'En el camión con letrero "Mismaloya" o "Boca", que sale de Basilio Badillo y Constitución, en la Zona Romántica, o en taxi o Uber. Son unos 20 minutos desde el centro.',
      },
      {
        q: '¿Qué hoteles hay en Mismaloya?',
        a: 'Sobre la playa está el Barceló Puerto Vallarta, todo incluido. En la misma costa, entre Punta Negra y Mismaloya, están Garza Blanca, Hotel Mousai, Grand Park Royal y el Hilton Vallarta Riviera. Todos quedan lejos del centro: se llega en taxi o en el camión de la carretera.',
      },
      {
        q: '¿Qué hacer en Mismaloya?',
        a: 'Snorkel, buceo y kayak en Los Arcos, comer pescado en las palapas de la playa, subir río arriba a los parques de tirolesa y ver el lugar donde John Huston filmó "La noche de la iguana" en 1963.',
      },
    ],
  },
  yelapa: {
    description: 'Cómo llegar a Yelapa desde Puerto Vallarta en panga, la cascada del pueblo, dónde dormir en cabañas y hotelitos, y qué llevar a este pueblo sin carretera.',
    faqs: [
      {
        q: '¿Cómo llegar a Yelapa?',
        a: 'Solo por mar: no hay carretera. Hay pangas colectivas desde Boca de Tomatlán (unos 30 a 45 minutos) y desde el muelle de Playa Los Muertos, en la Zona Romántica (unos 45 a 60 minutos), además de tours de día completo. Las pangas se pagan en efectivo.',
      },
      {
        q: '¿Se puede dormir en Yelapa?',
        a: 'Sí. Hay hotelitos, cabañas y casas de renta en el pueblo y frente a la playa. Quedarse una noche permite ver el pueblo sin los tours del día.',
      },
      {
        q: '¿Cómo se llega a la cascada de Yelapa?',
        a: 'Caminando desde el pueblo por un camino empedrado entre casas. Al pie hay una poza para nadar.',
      },
      {
        q: '¿Qué llevar a Yelapa?',
        a: 'Efectivo, porque casi nada acepta tarjeta, traje de baño, calzado para caminar y algo de abrigo si regresas en la tarde. Y deja espacio para el pay que venden en la playa: de coco, de nuez o de limón.',
      },
    ],
  },
  quimixto: {
    description: 'Cómo llegar a Quimixto, el pueblo sin carretera de la costa sur: pangas desde Boca de Tomatlán, la cascada a pie o a caballo y dónde hospedarse.',
    faqs: [
      {
        q: '¿Hay hoteles en Quimixto?',
        a: 'Pocos y pequeños. Frente al mar están Amaca Beach Retreat, un hotel boutique de 15 habitaciones y dos villas, y Xinalani, un retiro de yoga y bienestar con habitaciones y casitas entre la selva y la playa. La mayoría de la gente va solo por el día.',
      },
      {
        q: '¿Hay vuelos a Quimixto?',
        a: 'No: Quimixto no tiene aeropuerto ni carretera. Se vuela a Puerto Vallarta y de ahí se toma una panga desde Boca de Tomatlán (unos 20 minutos) o un tour desde la ciudad.',
      },
      {
        q: '¿Cómo se llega a la cascada de Quimixto?',
        a: 'Está a poco más de un kilómetro y medio del pueblo. Se sube caminando por las calles empedradas y la orilla del río, o a caballo; al pie hay un restaurante y una poza para nadar.',
      },
    ],
  },
  majahuitas: {
    description: 'Qué es Playa Majahuitas y cómo llegar: la cala de snorkel entre Quimixto y Yelapa, solo por mar, y qué pasó con el hotel Majahuitas Resort.',
    faqs: [
      {
        q: '¿Sigue abierto el hotel Majahuitas Resort?',
        a: 'No. El hotel de la cala cerró cuando la comunidad indígena dueña del terreno no le renovó el arrendamiento, según anunció el propio hotel. Hoy no hay dónde pasar la noche en Majahuitas: se visita por el día en tour o en panga.',
      },
      {
        q: '¿Cómo llegar a Playa Majahuitas?',
        a: 'Solo por mar: en panga o taxi acuático desde Boca de Tomatlán o el muelle de Playa Los Muertos, o en los tours de barco que combinan Majahuitas y Yelapa.',
      },
      {
        q: '¿Qué hacer en Majahuitas?',
        a: 'Snorkel y kayak entre rocas, pequeñas cuevas y arrecifes con peces de colores. Hay muy pocos servicios, así que lleva agua y algo de comer si vas por tu cuenta.',
      },
    ],
  },
  'lo-de-marcos': {
    description: 'Guía de Lo de Marcos, Nayarit: hospedaje en bungalows y casas, su playa y las calas cercanas, qué hacer y cómo llegar desde Puerto Vallarta.',
    faqs: [
      {
        q: '¿Dónde hospedarse en Lo de Marcos?',
        a: 'Lo típico son los bungalows con cocina y las casas de renta, muchos a una o dos cuadras de la playa, pensados para familias y grupos. No hay hoteles grandes frente al mar; para un resort, Sayulita y Punta de Mita quedan a menos de una hora.',
      },
      {
        q: '¿Qué hacer en Lo de Marcos?',
        a: 'Pasar el día en su playa larga y tranquila, comer pescado asado a la leña en las enramadas y buscar las calas de Los Venados, entre cerros y rocas, a pocos minutos del pueblo. San Pancho y Sayulita quedan cerca para salir a cenar.',
      },
      {
        q: '¿Cómo llegar a Lo de Marcos desde Puerto Vallarta?',
        a: 'En auto es poco más de una hora por la carretera 200 hacia Tepic, unos 20 minutos después de San Pancho. En camión, las líneas que van al norte por la 200 pasan por la entrada del pueblo; pregunta en taquilla si paran en Lo de Marcos.',
      },
      {
        q: '¿Lo de Marcos tiene la misma hora que Puerto Vallarta?',
        a: 'Sí. Lo de Marcos está en el municipio de Bahía de Banderas, que usa la misma hora que Puerto Vallarta. Más al norte, en Rincón de Guayabitos, ya es una hora menos.',
      },
    ],
  },
  'san-pancho': {
    description: 'Guía de San Pancho (San Francisco, Nayarit): cómo llegar desde Puerto Vallarta, su playa, el mercado artesanal de los martes y qué hacer.',
    faqs: [
      {
        q: '¿San Pancho y San Francisco son el mismo lugar?',
        a: 'Sí. El nombre oficial del pueblo es San Francisco, en el municipio de Bahía de Banderas, Nayarit; todos le dicen San Pancho. Está a unos 10 minutos al norte de Sayulita.',
      },
      {
        q: '¿Cómo llegar a San Pancho desde Puerto Vallarta?',
        a: 'En auto es alrededor de una hora por la carretera 200 hacia Tepic. En camión, busca los de la línea Compostela con letrero a San Pancho; se toman en la central de autobuses o cruzando el puente peatonal frente al aeropuerto, y tardan de una hora a hora y media.',
      },
      {
        q: '¿Se puede nadar en la playa de San Pancho?',
        a: 'Con cuidado: el mar rompe con fuerza cerca de la orilla, así que es mejor para caminar, ver el atardecer y para surfistas con experiencia que para nadar con niños. En temporada hay liberaciones de tortugas en la arena.',
      },
      {
        q: '¿Cuándo es el mercado de San Pancho?',
        a: 'El mercado artesanal es los martes, de noviembre a abril, en la Plaza del Sol del centro del pueblo. Revisa las fechas de esta temporada en el calendario de eventos.',
      },
    ],
  },
  'el-tuito': {
    description: 'Cómo llegar a El Tuito desde Puerto Vallarta en camión o en auto y qué hacer: raicilla, quesos y la puerta a las playas de Mayto y Tehuamixtle.',
    faqs: [
      {
        q: '¿Cómo llegar a El Tuito desde Puerto Vallarta?',
        a: 'En auto son unos 50 minutos por la carretera 200 al sur, pasando Boca de Tomatlán y el Jardín Botánico. En camión, los de letrero "El Tuito" salen de la calle Aguacate, en la Zona Romántica, más o menos cada media hora a una hora, y tardan alrededor de una hora y diez minutos.',
      },
      {
        q: '¿Qué hacer en El Tuito?',
        a: 'Probar raicilla de productores locales, comprar quesos, panela y pan de la región y caminar su plaza. Es la cabecera de Cabo Corrientes y la puerta a las playas de Mayto y Tehuamixtle.',
      },
      {
        q: '¿Se puede ir a El Tuito y regresar el mismo día?',
        a: 'Sí, es un paseo de medio día. Se puede combinar con el Jardín Botánico de Vallarta, que queda en el camino. Para seguir a Mayto o Tehuamixtle conviene quedarse una noche.',
      },
    ],
  },
  'talpa-de-allende': {
    description: 'Cómo llegar a Talpa de Allende desde Puerto Vallarta por Mascota, en auto o en camión, y qué hacer en este Pueblo Mágico de la Virgen del Rosario.',
    faqs: [
      {
        q: '¿Cómo llegar a Talpa de Allende desde Puerto Vallarta?',
        a: 'Por la carretera de la sierra que pasa por Mascota, unos 125 a 135 kilómetros. En auto son alrededor de tres horas con paradas. En camión, la línea ATM sale de una terminal pequeña en la colonia Versalles, con pocas salidas al día, y tarda de tres a cuatro horas; el último de regreso sale de Talpa por la tarde, así que revisa el horario antes de ir.',
      },
      {
        q: '¿Qué hacer en Talpa de Allende?',
        a: 'Visitar la basílica de Nuestra Señora del Rosario de Talpa, uno de los santuarios más visitados de México, comprar los dulces de chicle y de frutas y subir al mirador de la Cruz de Romero. Se puede combinar con Mascota y San Sebastián del Oeste.',
      },
      {
        q: '¿Talpa es Pueblo Mágico?',
        a: 'Sí. Es uno de los tres Pueblos Mágicos de la sierra cercana a Puerto Vallarta, junto con Mascota y San Sebastián del Oeste.',
      },
      {
        q: '¿Cuándo hay más gente en Talpa?',
        a: 'En Semana Santa y en las fiestas de la Virgen, cuando llegan miles de peregrinos, muchos a pie. Si buscas calma, ve entre semana fuera de esas fechas.',
      },
    ],
  },
  centro: {
    description: 'Guía del centro de Puerto Vallarta: cómo llegar al malecón desde el aeropuerto y los hoteles, qué ver, el Templo de Guadalupe y el río Cuale.',
    faqs: [
      {
        q: '¿Cómo llegar al malecón de Puerto Vallarta?',
        a: 'Desde el aeropuerto son unos 20 minutos en taxi o Uber. Desde Marina Vallarta y la Zona Hotelera pasan seguido camiones por la avenida Francisco Medina Ascencio que van al centro, y desde la Zona Romántica se llega caminando, cruzando el río Cuale.',
      },
      {
        q: '¿El centro de Puerto Vallarta es lo mismo que "Old Town"?',
        a: 'No del todo. En inglés muchos le dicen Old Town a la Zona Romántica, al sur del río Cuale. El centro histórico, con el malecón y el Templo de Guadalupe, está al norte del río. Están pegados y se recorren juntos a pie.',
      },
      {
        q: '¿Qué ver en el centro de Puerto Vallarta?',
        a: 'Caminar el malecón al atardecer entre esculturas al aire libre, subir al Templo de Nuestra Señora de Guadalupe y al mirador del Cerro de La Cruz, comprar artesanía en el Mercado Municipal del río Cuale y pasear por la Isla del Río Cuale. Del 1 al 12 de diciembre las peregrinaciones llenan las calles cada tarde.',
      },
    ],
  },
  'zona-hotelera': {
    description: 'Qué es la Zona Hotelera de Puerto Vallarta: la diferencia entre norte y sur, sus playas, los hoteles frente al mar y cómo ir al centro en camión.',
    faqs: [
      {
        q: '¿Qué es la Zona Hotelera de Puerto Vallarta?',
        a: 'Es la franja de playa entre Marina Vallarta y el centro, a lo largo de la avenida Francisco Medina Ascencio. Ahí están muchos de los hoteles grandes y todo incluido, como el Sheraton Buganvilias, el Fiesta Americana y el Krystal, con plazas comerciales cerca.',
      },
      {
        q: '¿Cuál es la diferencia entre la Zona Hotelera Norte y la Sur?',
        a: 'La Norte es la de esta página: entre la Marina y el centro, plana y cerca del aeropuerto. La Sur está al otro lado de la ciudad, al sur de la Zona Romántica, sobre la carretera a Barra de Navidad hasta Mismaloya: hoteles en ladera con vista al mar, más lejos del aeropuerto.',
      },
      {
        q: '¿Las playas de la Zona Hotelera son buenas para nadar?',
        a: 'En general sí. Playa de Oro, entre la Terminal Marítima y el río Pitillal, tiene olas casi siempre suaves, ha tenido Bandera Azul y ofrece kayak, parasail y motos acuáticas. Las playas son abiertas y largas, buenas para caminar al atardecer.',
      },
      {
        q: '¿Cómo ir de la Zona Hotelera al centro?',
        a: 'En los camiones de la avenida Francisco Medina Ascencio que van al centro, que pasan seguido y cuestan unos cuantos pesos, o en taxi o Uber en 10 a 15 minutos.',
      },
    ],
  },
  'marina-vallarta': {
    description: 'Guía de Marina Vallarta: su playa y sus hoteles, el malecón de los yates, Puerto Mágico y los tours en barco a las Marietas y a ver ballenas.',
    faqs: [
      {
        q: '¿Marina Vallarta tiene playa?',
        a: 'Sí, del lado del mar, frente a sus hoteles grandes, como el Westin, el Marriott, Velas Vallarta y el Meliá. El malecón de la marina, con sus restaurantes, da a los yates y no a la playa.',
      },
      {
        q: '¿Qué tours en barco salen de Marina Vallarta?',
        a: 'Muchos: a las Islas Marietas (alrededor de una hora de trayecto), a Las Caletas, de avistamiento de ballenas de diciembre a marzo, de pesca deportiva, veleros al atardecer y renta de yates. Revisa el punto de salida de tu tour, porque algunos salen de Puerto Mágico, junto a la Terminal Marítima.',
      },
      {
        q: '¿Qué tan lejos está Marina Vallarta del aeropuerto y del centro?',
        a: 'Está a unos 5 minutos del aeropuerto. Al centro son unos 20 minutos en taxi o en los camiones de la avenida Francisco Medina Ascencio.',
      },
    ],
  },
  'san-sebastian-del-oeste': {
    description: 'Cómo llegar a San Sebastián del Oeste desde Puerto Vallarta en auto o en tour, su altura y clima, qué hacer y dónde dormir en este Pueblo Mágico.',
    faqs: [
      {
        q: '¿Cómo llegar a San Sebastián del Oeste desde Puerto Vallarta?',
        a: 'En auto son de hora y media a dos horas por la carretera a Mascota, de montaña y con curvas. Sin auto, lo más práctico es un tour de día completo desde Puerto Vallarta, que incluye el recorrido por el pueblo, una finca de café y comida.',
      },
      {
        q: '¿A qué altura está San Sebastián del Oeste y qué clima hace?',
        a: 'A casi 1,500 metros sobre el nivel del mar, entre bosque de pino y encino. Hace fresco todo el año y frío en las noches de invierno: lleva suéter aunque en la costa haga calor.',
      },
      {
        q: '¿Qué hacer en San Sebastián del Oeste?',
        a: 'Recorrer sus calles empedradas y casonas de la época minera, tomar café de altura de las fincas locales, visitar una hacienda y una mina antigua, probar raicilla y subir al Cerro de la Bufa, desde donde en días claros se ve la bahía.',
      },
      {
        q: '¿Se puede dormir en San Sebastián del Oeste?',
        a: 'Sí. Hay hoteles pequeños y casas de huéspedes en el pueblo, como Hacienda Caudillos, de ocho habitaciones. Quedarse una noche permite verlo sin prisa y combinarlo con Mascota al día siguiente.',
      },
    ],
  },
  mascota: {
    description: 'Qué hacer en Mascota, Pueblo Mágico de la sierra de Jalisco: el Templo de la Preciosa Sangre, el río Mascota y cómo llegar desde Puerto Vallarta.',
    faqs: [
      {
        q: '¿Qué hacer en Mascota?',
        a: 'Pasear entre las ruinas del Templo de la Preciosa Sangre, que nunca se terminó y hoy es jardín, conocer el río Mascota y sus columnas de basalto, recorrer las presas de los alrededores y comer en la plaza de armas, rodeada de casas de adobe.',
      },
      {
        q: '¿Cómo llegar a Mascota desde Puerto Vallarta?',
        a: 'En auto son unas dos horas y media por la carretera de la sierra, pasando por el entronque a San Sebastián del Oeste. En camión, la línea ATM sale de una terminal pequeña en la colonia Versalles con pocas salidas al día y sigue hasta Talpa.',
      },
      {
        q: '¿Se pueden visitar Mascota, Talpa y San Sebastián en un viaje?',
        a: 'Sí, son los tres Pueblos Mágicos de esa sierra y quedan en la misma carretera. Lo cómodo es dormir una o dos noches: Talpa está a unos 40 minutos de Mascota.',
      },
    ],
  },
};

export function destinationSeo(slug: string, lang: Lang = 'es'): DestinationSeo | undefined {
  if (lang === 'en') return DESTINATION_SEO_EN[slug] ?? DESTINATION_SEO[slug];
  return DESTINATION_SEO[slug];
}
