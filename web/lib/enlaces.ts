// Enlaces de afiliado que no son de un lugar de la base: tours, traslados, autos y búsquedas de hoteles.
// Es el equivalente de la tabla affiliate_links de Tequis. Cada uno sale por /ir/x/<clave>, que agrega
// el afiliado con la plantilla AFFILIATE_<PLATAFORMA> (lib/afiliados.ts).
//
// Todas las URLs se comprobaron el 6 dic 2026 (abriendo la página o en el buscador de la propia
// plataforma); detalle y fuentes en docs/web/plan-afiliados.md. Si una plataforma quita un tour, su
// enlace cae en una página de error de ellos: revisar estas URLs cada 3 meses, en el navegador (Viator
// y Civitatis bloquean a los scripts). 7 dic 2026: los 6 de Viator se abrieron en el navegador; el de
// Marietas daba 404 porque Viator le cambió el código (2736SEA → 2736SEA_WILD). 23 dic 2026: todas las
// URLs en español, y las de Civitatis y Suntransfers en inglés, se abrieron en el navegador y siguen bien.
//
// Orden de preferencia en cada lista: Civitatis (cuenta ya activa, en español, 8 %; 12 % en traslados
// hasta el 31 ene 2027) → GetYourGuide (cuenta activa, 8 %) → Viator (cuenta activa, 8 %; es donde vende
// Vallarta Adventures). Nunca Booking junto a contenido de bares o alcohol (regla de Booking).
import type { Platform } from './afiliados';
import { LINKS_EN } from './en/enlaces-en';
import type { Lang } from './i18n';

export type OutLink = {
  platform: Platform;
  url: string;
  label: string;
  /** Línea chica arriba del título (por defecto, la plataforma). */
  kicker?: string;
  note?: string;
  /** Texto del botón (por defecto "Ver en <plataforma>"). */
  cta?: string;
};

const CIV = 'https://www.civitatis.com/es';
const GYG = 'https://www.getyourguide.com/es-mx/puerto-vallarta-l265';
const VIA = 'https://www.viator.com/es-MX/tours/Puerto-Vallarta';

export const LINKS: Record<string, OutLink> = {
  // ── Civitatis ──
  'civ-pv': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/`, label: 'Todos los tours en Puerto Vallarta', note: 'Más de 50 actividades en español.', cta: 'Ver tours en Civitatis' },
  'civ-riviera-nayarit': { platform: 'civitatis', url: `${CIV}/riviera-nayarit/`, label: 'Tours desde la Riviera Nayarit', note: 'Salidas desde Nuevo Vallarta, Bucerías y Punta de Mita.', cta: 'Ver tours en Civitatis' },
  'civ-traslados': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/traslados/`, label: 'Traslado privado del aeropuerto', kicker: 'Civitatis', note: 'Reserva en español, del aeropuerto a tu hotel.', cta: 'Reservar traslado' },
  'civ-marietas-catamaran': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/excursion-islas-marietas-catamaran/`, label: 'Islas Marietas en catamarán', note: 'Desde Puerto Vallarta, con snorkel.' },
  'civ-playa-amor': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/excursion-playa-amor/`, label: 'Excursión a la Playa del Amor', note: 'Islas Marietas con entrada a la playa escondida.' },
  'civ-marietas-lancha': { platform: 'civitatis', url: `${CIV}/riviera-nayarit/excursion-islas-marietas-lancha/`, label: 'Islas Marietas en lancha', note: 'Desde la Riviera Nayarit: el trayecto más corto.' },
  'civ-yelapa-majahuitas': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/excursion-majahuitas-yelapa/`, label: 'Yelapa y Majahuitas', note: 'Día en barco por la costa sur.' },
  'civ-ballenas': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/avistamiento-ballenas-puerto-vallarta/`, label: 'Avistamiento de ballenas', note: 'Temporada de diciembre a marzo.' },
  'civ-san-sebastian': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/excursion-san-sebastian-oeste/`, label: 'Excursión a San Sebastián del Oeste', note: 'Pueblo Mágico de la sierra, día completo.' },
  'civ-sayulita': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/excursion-sayulita-san-pancho/`, label: 'Sayulita y San Pancho', note: 'Excursión de un día por la Riviera Nayarit.' },
  'civ-canopy-veranos': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/tour-aventura-selva-vallarta/`, label: 'Tirolesas en la selva', note: 'Canopy Los Veranos, en la sierra del sur.' },
  'civ-canopy-river': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/tour-aventura-canopy-river/`, label: 'Canopy River', note: 'Tirolesas y aventura en el río.' },
  'civ-tacos': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/tour-tacos-mexicanos-puerto-vallarta/`, label: 'Tour nocturno de tacos', note: 'Taquerías de barrio con guía local.' },
  'civ-gastronomico': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/tour-gastronomico-puerto-vallarta/`, label: 'Tour gastronómico', note: 'La cocina de Puerto Vallarta a pie.' },
  'civ-visita-guiada': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/visita-guiada-puerto-vallarta/`, label: 'Visita guiada por el centro', note: 'Centro histórico y malecón con guía.' },
  'civ-caletas': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/excursion-caletas/`, label: 'Excursión a Las Caletas', note: 'Playa privada en la costa sur, día completo.' },
  'civ-snorkel-arcos': { platform: 'civitatis', url: "https://www.civitatis.com/es/puerto-vallarta/snorkel-arcos-mismaloya/", label: "Snorkel en Los Arcos de Mismaloya", note: "Lancha, equipo y guía en el parque marino." },
  'civ-senderismo-colomitos': { platform: 'civitatis', url: "https://www.civitatis.com/es/puerto-vallarta/senderismo-playas-escondidas-snorkel-colomitos/", label: "Senderismo a Colomitos con snorkel", note: "Sendero de la costa sur desde Boca de Tomatlán, con guía." },
  'civ-paddle-arcos': { platform: 'civitatis', url: "https://www.civitatis.com/es/puerto-vallarta/paddle-surf-snorkel-arcos-mismaloya/", label: "Paddle surf y snorkel en Los Arcos", note: "Remas hasta los islotes y nadas entre peces." },
  'civ-buceo-caletas': { platform: 'civitatis', url: "https://www.civitatis.com/es/puerto-vallarta/bautismo-buceo-caletas/", label: "Bautismo de buceo en Las Caletas", note: "Tu primera inmersión con instructor, sin certificación." },
  'civ-jardin-botanico': { platform: 'civitatis', url: "https://www.civitatis.com/es/puerto-vallarta/tour-jardin-botanico-vallarta/", label: "Tour al Jardín Botánico", note: "Con recogida en el hotel y entrada incluida." },
  'civ-degustacion-tequila': { platform: 'civitatis', url: "https://www.civitatis.com/es/puerto-vallarta/degustacion-tequila-puerto-vallarta/", label: "Degustación de tequila", note: "Cata guiada de 4 tequilas en el centro, solo mayores de 18." },
  'civ-tour-tequila-mismaloya': { platform: 'civitatis', url: "https://www.civitatis.com/es/puerto-vallarta/tour-puerto-vallarta-mismaloya/", label: "Puerto Vallarta y Mismaloya + destilería de tequila", note: "Tour de día completo con visita a una destilería." },
  // ── GetYourGuide ──
  'gyg-pv': { platform: 'getyourguide', url: `${GYG}/`, label: 'Tours en Puerto Vallarta', note: 'Catálogo completo con cancelación flexible.', cta: 'Ver en GetYourGuide' },
  'gyg-marietas': { platform: 'getyourguide', url: `${GYG}/desde-puerto-vallarta-viaje-de-esnorquel-a-las-islas-marietas-t415673/`, label: 'Snorkel en las Islas Marietas', note: 'Desde Puerto Vallarta.' },
  'gyg-yelapa': { platform: 'getyourguide', url: `${GYG}/puerto-vallarta-tour-a-yelapa-y-majahuitas-t687986/`, label: 'Tour a Yelapa y Majahuitas' },
  'gyg-ballenas': { platform: 'getyourguide', url: `${GYG}/puerto-vallarta-crucero-de-avistamiento-de-ballenas-t335466/`, label: 'Crucero para ver ballenas' },
  'gyg-san-sebastian': { platform: 'getyourguide', url: `${GYG}/desde-puerto-vallarta-san-sebastian-del-oeste-con-comida-t277637/`, label: 'San Sebastián del Oeste con comida' },
  'gyg-sayulita': { platform: 'getyourguide', url: `${GYG}/desde-puerto-vallarta-san-pancho-y-sayulita-t277667/`, label: 'San Pancho y Sayulita' },
  'gyg-canopy': { platform: 'getyourguide', url: `${GYG}/canopy-zipline-en-puerto-vallarta-las-mejores-tirolesas-de-pv-t615256/`, label: 'Tirolesas en Puerto Vallarta' },
  'gyg-tacos': { platform: 'getyourguide', url: `${GYG}/puerto-vallarta-tour-de-aventura-de-tacos-por-la-noche-t258292/`, label: 'Tacos por la noche' },
  'gyg-ritmos': { platform: 'getyourguide', url: `${GYG}/ritmos-de-la-noche-cena-espectaculo-en-puerto-vallarta-t43635/`, label: 'Ritmos de la Noche', note: 'Cena y espectáculo en Las Caletas.' },
  // ── Viator (Vallarta Adventures vende aquí) ──
  'via-pv': { platform: 'viator', url: 'https://www.viator.com/es-MX/Puerto-Vallarta/d630-ttd', label: 'Tours en Puerto Vallarta', note: 'Incluye los de Vallarta Adventures.', cta: 'Ver en Viator' },
  'via-marietas-va': { platform: 'viator', url: `${VIA}/Marietas-Islands-Cavern-Swim-and-Snorkel-Cruise-from-Puerto-Vallarta/d630-2736SEA_WILD`, label: 'Islas Marietas con Vallarta Adventures', note: 'Crucero con kayak y snorkel en las islas.' },
  'via-yelapa-va': { platform: 'viator', url: `${VIA}/Yelapa-and-Majahuitas-Day-Tour-from-Puerto-Vallarta/d630-2736SEA_YEL`, label: 'Yelapa y Majahuitas con Vallarta Adventures' },
  'via-caletas-va': { platform: 'viator', url: `${VIA}/Las-Caletas-Day-Tour-from-Puerto-Vallarta/d630-2736SEA_LAS`, label: 'Las Caletas con Vallarta Adventures' },
  'via-ritmos-va': { platform: 'viator', url: `${VIA}/Puerto-Vallarta-Sunset-Cruise-and-Candlelight-Dinner-Show/d630-2736SEA_RHY`, label: 'Crucero al atardecer y cena show', note: 'Rhythms of the Night, de Vallarta Adventures.' },
  'via-san-sebastian-va': { platform: 'viator', url: `${VIA}/San-Sebastian-Tour-from-Puerto-Vallarta/d630-2736CE_LAND`, label: 'San Sebastián con Vallarta Adventures' },
  // ── Traslados y autos ──
  'sun-pvr': { platform: 'suntransfers', url: 'https://www.suntransfers.com/es/aeropuerto-de-puerto-vallarta', label: 'Traslado del aeropuerto', kicker: 'Suntransfers', note: 'Privado o compartido, precio cerrado.', cta: 'Cotizar traslado' },
  'booking-traslados': { platform: 'booking', url: 'https://www.booking.com/things-to-do/city/mx/puerto-vallarta/travel-and-transportation-services/airport-and-hotel-transfers.es.html', label: 'Traslados aeropuerto–hotel', kicker: 'Booking.com', note: 'Si ya reservaste el hotel en Booking.', cta: 'Ver traslados' },
  'dc-pvr': { platform: 'discovercars', url: 'https://www.discovercars.com/es/mexico/puerto-vallarta/pvr', label: 'Renta de autos en el aeropuerto', kicker: 'Discover Cars', note: 'Compara todas las arrendadoras del aeropuerto.', cta: 'Comparar autos' },
  'expedia-autos-pvr': { platform: 'expedia', url: 'https://www.expedia.mx/carsearch?locn=PVR', label: 'Autos en el aeropuerto', kicker: 'Expedia', note: 'Otra forma de comparar precios.', cta: 'Ver autos' },
  // ── Hoteles en Expedia, por zona ──
  'expedia-pv': { platform: 'expedia', url: 'https://www.expedia.mx/Hotel-Search?regionId=180016', label: 'Hoteles en Puerto Vallarta', kicker: 'Expedia', cta: 'Comparar en Expedia' },
  'expedia-nuevo-vallarta': { platform: 'expedia', url: 'https://www.expedia.mx/Hotel-Search?regionId=500691', label: 'Hoteles en Nuevo Vallarta', kicker: 'Expedia', cta: 'Comparar en Expedia' },
  'expedia-sayulita': { platform: 'expedia', url: 'https://www.expedia.mx/Hotel-Search?regionId=601105', label: 'Hoteles en Sayulita', kicker: 'Expedia', cta: 'Comparar en Expedia' },
};

/** Tours que salen desde (o llegan a) cada destino, para la sección "Reserva un tour" de su página. */
export const TOURS_BY_DESTINATION: Record<string, string[]> = {
  centro: ['civ-visita-guiada', 'civ-tacos', 'civ-gastronomico', 'gyg-tacos'],
  'zona-romantica': ['civ-tacos', 'civ-yelapa-majahuitas', 'civ-gastronomico', 'gyg-tacos'],
  'marina-vallarta': ['civ-marietas-catamaran', 'civ-ballenas', 'civ-caletas', 'via-ritmos-va', 'gyg-ballenas'],
  'zona-hotelera': ['civ-marietas-catamaran', 'civ-ballenas', 'civ-canopy-veranos', 'civ-pv'],
  mismaloya: ['civ-canopy-veranos', 'gyg-canopy', 'civ-yelapa-majahuitas'],
  'boca-de-tomatlan': ['civ-yelapa-majahuitas', 'gyg-yelapa', 'civ-caletas'],
  'nuevo-vallarta': ['civ-marietas-lancha', 'civ-ballenas', 'civ-riviera-nayarit'],
  bucerias: ['civ-marietas-lancha', 'civ-sayulita', 'civ-riviera-nayarit'],
  'la-cruz-de-huanacaxtle': ['civ-marietas-lancha', 'civ-ballenas', 'civ-riviera-nayarit'],
  'punta-de-mita': ['civ-marietas-lancha', 'civ-playa-amor', 'gyg-marietas'],
  sayulita: ['civ-sayulita', 'gyg-sayulita', 'civ-riviera-nayarit'],
  'san-pancho': ['civ-sayulita', 'gyg-sayulita'],
  yelapa: ['civ-yelapa-majahuitas', 'gyg-yelapa', 'via-yelapa-va'],
  'las-animas': ['civ-yelapa-majahuitas', 'gyg-yelapa'],
  quimixto: ['civ-yelapa-majahuitas', 'gyg-yelapa'],
  majahuitas: ['civ-yelapa-majahuitas', 'via-yelapa-va', 'civ-caletas'],
  'islas-marietas': ['civ-marietas-catamaran', 'civ-playa-amor', 'civ-marietas-lancha', 'gyg-marietas', 'via-marietas-va'],
  'san-sebastian-del-oeste': ['civ-san-sebastian', 'gyg-san-sebastian', 'via-san-sebastian-va'],
  mascota: ['dc-pvr', 'expedia-autos-pvr'],
  'talpa-de-allende': ['dc-pvr', 'expedia-autos-pvr'],
  'el-tuito': ['dc-pvr', 'expedia-autos-pvr'],
};

/** Hoteles en Expedia por destino (abajo del buscador de Booking). */
export const EXPEDIA_BY_DESTINATION: Record<string, string> = {
  'nuevo-vallarta': 'expedia-nuevo-vallarta',
  sayulita: 'expedia-sayulita',
  'san-pancho': 'expedia-sayulita',
};

/** Tours, traslados o autos que van al final de cada guía, ruta o página de "Planea tu viaje". */
export const LINKS_BY_ARTICLE: Record<string, string[]> = {
  'raicilla-y-tequila': ["civ-degustacion-tequila", "civ-tour-tequila-mismaloya", "civ-san-sebastian", "gyg-san-sebastian"],
  'fiestas-y-eventos-de-puerto-vallarta': ["civ-ballenas", "gyg-ballenas", "civ-visita-guiada"],
  'jardin-botanico-de-vallarta': ["civ-jardin-botanico", "civ-canopy-veranos", "dc-pvr"],
  'snorkel-y-buceo-en-puerto-vallarta': ["civ-snorkel-arcos", "civ-paddle-arcos", "civ-playa-amor", "civ-yelapa-majahuitas", "civ-buceo-caletas"],
  'mejores-playas-de-puerto-vallarta': ["civ-senderismo-colomitos", "civ-snorkel-arcos", "civ-yelapa-majahuitas"],
  'tour-islas-marietas': ['civ-marietas-catamaran', 'civ-playa-amor', 'civ-marietas-lancha', 'gyg-marietas', 'via-marietas-va'],
  'como-llegar-a-yelapa': ['civ-yelapa-majahuitas', 'gyg-yelapa', 'via-yelapa-va'],
  'temporada-de-ballenas': ['civ-ballenas', 'gyg-ballenas'],
  'mejores-playas-riviera-nayarit': ['civ-sayulita', 'civ-marietas-lancha', 'civ-riviera-nayarit'],
  'vallarta-con-ninos': ['civ-canopy-veranos', 'civ-ballenas', 'civ-marietas-catamaran'],
  'vallarta-en-pareja': ['civ-caletas', 'via-ritmos-va', 'civ-playa-amor'],
  'luna-de-miel': ['civ-caletas', 'via-ritmos-va', 'civ-playa-amor'],
  'vallarta-con-poco-presupuesto': ['civ-tacos', 'civ-visita-guiada'],
  'puerto-vallarta-en-3-dias': ['civ-visita-guiada', 'civ-yelapa-majahuitas', 'civ-sayulita'],
  'playas-escondidas': ['civ-yelapa-majahuitas', 'civ-caletas', 'gyg-yelapa'],
  'pueblos-magicos-de-la-sierra': ['civ-san-sebastian', 'gyg-san-sebastian', 'dc-pvr'],
  'ruta-del-taco': ['civ-tacos', 'gyg-tacos', 'civ-gastronomico'],
  'como-llegar': ['civ-traslados', 'sun-pvr', 'dc-pvr'],
  traslados: ['civ-traslados', 'sun-pvr', 'booking-traslados', 'dc-pvr', 'expedia-autos-pvr'],
  moverse: ['dc-pvr', 'expedia-autos-pvr', 'civ-traslados'],
};

/** Para la categoría "Tours y actividades": los catálogos completos. */
export const TOUR_CATALOGS = ['civ-pv', 'civ-riviera-nayarit', 'gyg-pv', 'via-pv'];

/** La misma página de la plataforma en inglés: Civitatis y Suntransfers con su URL propia, las demás quitando el idioma. */
function englishUrl(key: string, link: OutLink): string {
  const own = LINKS_EN[key]?.url;
  if (own) return own;
  switch (link.platform) {
    case 'getyourguide':
      return link.url.replace('getyourguide.com/es-mx/', 'getyourguide.com/');
    case 'viator':
      return link.url.replace('viator.com/es-MX/', 'viator.com/');
    case 'discovercars':
      return link.url.replace('discovercars.com/es/', 'discovercars.com/');
    case 'booking':
      return link.url.replace(/\.es\.html/, '.html');
    case 'expedia':
      return link.url.replace('www.expedia.mx', 'www.expedia.com');
    default:
      return link.url;
  }
}

/** El enlace en el idioma pedido (texto y URL de destino). */
export function outLink(key: string, lang: Lang = 'es'): OutLink | undefined {
  const link = LINKS[key];
  if (!link || lang === 'es') return link;
  const en = LINKS_EN[key];
  return { ...link, ...(en ?? {}), kicker: en?.kicker ?? link.kicker, url: englishUrl(key, link) };
}
