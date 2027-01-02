// Enlaces de afiliado que no son de un lugar de la base: tours, traslados, autos y búsquedas de hoteles.
// Es el equivalente de la tabla affiliate_links de Tequis. Cada uno sale por /ir/x/<clave>, que agrega
// el afiliado con la plantilla AFFILIATE_<PLATAFORMA> (lib/afiliados.ts).
//
// Todas las URLs se comprobaron el 6 dic 2026 (abriendo la página o en el buscador de la propia
// plataforma); detalle y fuentes en docs/web/plan-afiliados.md. Si una plataforma quita un tour, su
// enlace cae en una página de error de ellos: revisar estas URLs cada 3 meses, en el navegador (Viator
// y Civitatis bloquean a los scripts). 7 dic 2026: los 6 de Viator se abrieron en el navegador; el de
// Marietas daba 404 porque Viator le cambió el código (2736SEA → 2736SEA_WILD). 23 dic 2026: todas las
// URLs en español, y las de Civitatis y Suntransfers en inglés, se abrieron en el navegador. Ojo: una página de
// Civitatis puede existir, con precio, y decir "Actualmente no tenemos fechas previstas": mirar el calendario.
//
// Orden de preferencia en cada lista: Civitatis (cuenta ya activa, en español, 8 %; 12 % en traslados
// hasta el 31 ene 2027) → GetYourGuide (cuenta activa, 8 %) → Viator (cuenta activa, 8 %; es donde vende
// Vallarta Adventures). Nunca Booking junto a contenido de bares o alcohol (regla de Booking).
import { PLATFORM_LABELS, type Platform } from './afiliados';
import { LINKS_EN } from './en/enlaces-en';
import type { Lang } from './i18n';

/** Las plataformas de reserva, más Messenger: el transporte propio (VC Escudo Vallarta), que no es de afiliado. */
export type OutPlatform = Platform | 'messenger';
export const OUT_LABELS: Record<OutPlatform, string> = { ...PLATFORM_LABELS, messenger: 'Messenger' };

export type OutLink = {
  platform: OutPlatform;
  url: string;
  /** Destino en computadora, si es otro que en el celular. */
  desktopUrl?: string;
  label: string;
  /** Línea chica arriba del título (por defecto, la plataforma). */
  kicker?: string;
  note?: string;
  /** La plataforma no tiene la actividad en inglés: en /en no sale. */
  esOnly?: boolean;
  /** Texto del botón (por defecto "Ver en <plataforma>"). */
  cta?: string;
};

const CIV = 'https://www.civitatis.com/es';
const GYG = 'https://www.getyourguide.com/es-mx/puerto-vallarta-l265';
const VIA = 'https://www.viator.com/es-MX/tours/Puerto-Vallarta';

// Transporte propio: VC Escudo Vallarta, la empresa del dueño. Todo se acuerda por Messenger; los botones abren el
// chat, no la página de Facebook. En el celular, m.me abre la app de Messenger; en computadora, m.me pide otra
// sesión en messenger.com, y por facebook.com/messages el chat abre con la de Facebook (visto el 23 dic 2026).
// Sin precios, horarios ni recogida en el aeropuerto hasta que el dueño los confirme.
const VC = { platform: 'messenger', url: 'https://m.me/61581006451963', desktopUrl: 'https://www.facebook.com/messages/t/61581006451963', kicker: 'VC Escudo Vallarta', cta: 'Escribir por Messenger' } as const;

export const LINKS: Record<string, OutLink> = {
  // ── Transporte propio ──
  'vc-transporte': { ...VC, label: 'Transporte en Puerto Vallarta', note: 'Dinos a dónde vas y cuándo, y te damos precio y disponibilidad en el chat.' },
  'vc-regreso': { ...VC, label: 'Tu transporte de regreso', note: 'Escríbenos antes de salir y pregunta precio y disponibilidad para tu hora.' },
  // ── Civitatis ──
  'civ-pv': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/`, label: 'Todos los tours en Puerto Vallarta', note: 'Más de 50 actividades en español.', cta: 'Ver tours en Civitatis' },
  'civ-riviera-nayarit': { platform: 'civitatis', url: `${CIV}/riviera-nayarit/`, label: 'Tours desde la Riviera Nayarit', note: 'Salidas desde Nuevo Vallarta, Bucerías y Punta de Mita.', cta: 'Ver tours en Civitatis' },
  'civ-traslados': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/traslados/`, label: 'Traslado privado del aeropuerto', kicker: 'Civitatis', note: 'Reserva en español, del aeropuerto a tu hotel.', cta: 'Reservar traslado' },
  'civ-marietas-catamaran': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/excursion-islas-marietas-catamaran/`, label: 'Islas Marietas en catamarán', note: 'Desde Puerto Vallarta, con snorkel.' },
  'civ-playa-amor': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/excursion-playa-amor/`, label: 'Excursión a la Playa del Amor', note: 'Islas Marietas con entrada a la playa escondida.' },
  'civ-marietas-lancha': { platform: 'civitatis', url: `${CIV}/riviera-nayarit/excursion-islas-marietas-lancha/`, label: 'Islas Marietas en lancha', note: 'Desde la Riviera Nayarit: el trayecto más corto.' },
  'civ-yelapa-majahuitas': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/excursion-majahuitas-yelapa/`, label: 'Yelapa y Majahuitas', note: 'Día en barco por la costa sur.' },
  'civ-ballenas': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/avistamiento-ballenas-puerto-vallarta/`, label: 'Avistamiento de ballenas', note: 'Temporada de diciembre a marzo.' },
  'civ-san-sebastian': { platform: 'civitatis', url: `${CIV}/riviera-nayarit/excursion-san-sebastian-oeste/`, label: 'Excursión a San Sebastián del Oeste', note: 'Pueblo Mágico de la sierra, desde Nuevo Vallarta.' },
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
  // Agregados el 23 dic 2026 (abiertos en el navegador, con precio).
  'civ-autobus': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/autobus-turistico-puerto-vallarta/`, label: 'Autobús turístico', note: 'Recorre la ciudad a tu ritmo, con paradas.' },
  'civ-panoramico': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/tour-puerto-vallarta-alternativo/`, label: 'Tour panorámico por la ciudad', note: 'Cultura, costumbres y vistas de Puerto Vallarta.' },
  'civ-bicicleta': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/tour-bicicleta-puerto-vallarta/`, label: 'Tour en bicicleta', note: 'Los rincones más conocidos de la ciudad, sobre ruedas.' },
  'civ-bici-electrica': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/bicicleta-electrica-puerto-vallarta-sierra-madre/`, label: 'Bicicleta eléctrica por la ciudad y la sierra', note: 'Puerto Vallarta y la Sierra Madre con poco esfuerzo.' },
  'civ-palo-maria': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/senderismo-cascada-palo-maria/`, label: 'Caminata a la cascada Palo María', note: 'Selva, río y una poza natural al final.' },
  'civ-crucero-bahia': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/crucero-playa-privada/`, label: 'Crucero en catamarán por la bahía', note: 'Navegación por la Bahía de Banderas con snorkel.' },
  'civ-aguas-termales': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/excursion-aguas-termales-nuevo-ixtlan/`, label: 'Aguas termales de Nuevo Ixtlán', note: 'Excursión con masaje y barbacoa.' },
  'civ-jorullo': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/quad-puente-jorullo-tirolina-mula/`, label: 'Cuatrimoto al Puente Jorullo y tirolesa', note: 'Con paseo en mula por la Sierra Madre.' },
  'civ-caballo-quimixto': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/paseo-caballo-rio-puerta-kayak/`, label: 'A caballo por Quimixto, con kayak', note: 'Visita a la cascada y snorkel.' },
  'civ-pitillal': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/tour-gastronomico-barrio-pitillal/`, label: 'Tour gastronómico por El Pitillal', note: 'Cocina tradicional en un barrio local.' },
  'civ-bici-comida': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/tour-gastronomico-bicicleta/`, label: 'Tour gastronómico en bicicleta', note: 'Los sabores de la región, de parada en parada.' },
  'civ-mascota-talpa': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/excursion-mascota-talpa-allende/`, label: 'Excursión a Mascota y Talpa de Allende', note: 'Dos pueblos de la sierra en un mismo día.' },
  'civ-surf-sayulita': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/curso-surf-nayarit-sayulita/`, label: 'Clase de surf y visita a Sayulita', note: 'Clase en la costa de Nayarit y paseo por el pueblo.' },
  'civ-ludo': { platform: 'civitatis', url: `${CIV}/riviera-nayarit/entradas-ludo-circo-sol/`, label: 'Cirque du Soleil LUDÕ', note: 'Entradas para el espectáculo con cena en la Riviera Nayarit.' },
  'civ-cerro-mono': { platform: 'civitatis', url: `${CIV}/riviera-nayarit/senderismo-cerro-mono/`, label: 'Caminata al cerro del Mono', note: 'La Bahía de Banderas vista desde arriba.' },
  'civ-caballo-nayarit': { platform: 'civitatis', url: `${CIV}/riviera-nayarit/paseo-caballo-riviera-nayarit/`, label: 'Paseo a caballo por la Riviera Nayarit', note: 'Cabalgata por los paisajes de la zona.' },
  'civ-quad-nayarit': { platform: 'civitatis', url: `${CIV}/riviera-nayarit/tour-quad-riviera-nayarit/`, label: 'Cuatrimoto por la Riviera Nayarit', note: 'Aventura entre caminos y monte.' },
  // Para bares y vida nocturna (23 dic 2026).
  'civ-cata-vinos': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/cata-vinos-puerto-vallarta/`, label: 'Cata de vinos', note: 'Cinco vinos locales con un enólogo.' },
  'civ-bioluminiscencia': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/paseo-lancha-bioluminiscencia-arcos-mismaloya/`, label: 'Bioluminiscencia en Los Arcos', note: 'Paseo en lancha de noche.' },
  // Sin fechas a la venta en Civitatis (23 dic 2026): fuera de todas las listas. La clave se queda por si alguien
  // la abre desde una página guardada. Volver a revisarlos en marzo de 2027.
  'civ-guacamayas': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/tour-santuario-guacamayas/`, label: 'Santuario de las Guacamayas', note: 'Para conocer de cerca a estas aves.', esOnly: true },
  'civ-tequila-cuervo': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/excursion-tequila-destileria-jose-cuervo/`, label: 'Excursión a Tequila y José Cuervo', note: 'El pueblo de Tequila con visita a la destilería.', esOnly: true },
  'civ-cena-espectaculo': { platform: 'civitatis', url: `${CIV}/puerto-vallarta/crucero-cena-espectaculo/`, label: 'Cena con espectáculo en Las Caletas', note: 'En catamarán al atardecer, con cena y show en la playa.', esOnly: true },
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
  'via-velero-va': { platform: 'viator', url: 'https://www.viator.com/es-MX/tours/Puerto-Vallarta/Sunset-Sailing-on-Banderas-Bay/d630-2736SAIL_SUN', label: 'Velero al atardecer con Vallarta Adventures', note: 'Solo para adultos.' },
  'via-yate-va': { platform: 'viator', url: 'https://www.viator.com/es-MX/tours/Puerto-Vallarta/Luxury-Yacht-and-Snorkel/d630-2736P33', label: 'Yate de lujo con snorkel, de Vallarta Adventures', note: 'Con comida y bebidas incluidas.' },
  'via-pesca-mikes': { platform: 'viator', url: 'https://www.viator.com/es-MX/tours/Puerto-Vallarta/Private-Fishing-Charter-38-42-boats/d630-8187P10', label: 'Pesca y snorkel en barco privado', note: 'Con Mike’s Fishing & Tours, desde Marina Vallarta.' },
  'via-pesca': { platform: 'viator', url: 'https://www.viator.com/es-MX/tours/Puerto-Vallarta/Sport-Fishing-Adventure-in-Puerto-Vallarta/d630-374525P51', label: 'Pesca deportiva en Puerto Vallarta' },
  'via-yate-privado': { platform: 'viator', url: 'https://www.viator.com/es-MX/tours/Puerto-Vallarta/Florero-Hatteras-58-Luxury-Yacht/d630-8187P13', label: 'Yate privado de lujo', note: 'El barco completo para tu grupo.' },
  'via-surf-mita': { platform: 'viator', url: 'https://www.viator.com/es-MX/tours/Puerto-Vallarta/Surf-Lessons-in-Punta-de-Mita/d630-39099P1', label: 'Clases de surf en Punta de Mita', note: 'Con Mita Aventuras.' },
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
  centro: ['civ-visita-guiada', 'civ-autobus', 'civ-tacos', 'civ-gastronomico', 'civ-bicicleta', 'gyg-tacos'],
  'zona-romantica': ['civ-tacos', 'civ-yelapa-majahuitas', 'civ-gastronomico', 'civ-palo-maria', 'civ-autobus', 'gyg-tacos'],
  'marina-vallarta': ['civ-marietas-catamaran', 'civ-ballenas', 'civ-caletas', 'via-velero-va', 'via-ritmos-va', 'via-yate-va'],
  'zona-hotelera': ['civ-marietas-catamaran', 'civ-ballenas', 'civ-canopy-veranos', 'civ-autobus', 'civ-jorullo', 'civ-pv'],
  mismaloya: ['civ-canopy-veranos', 'civ-snorkel-arcos', 'civ-paddle-arcos', 'civ-palo-maria', 'gyg-canopy', 'civ-yelapa-majahuitas'],
  'boca-de-tomatlan': ['civ-senderismo-colomitos', 'civ-yelapa-majahuitas', 'gyg-yelapa', 'civ-caletas'],
  'nuevo-vallarta': ['civ-marietas-lancha', 'civ-ballenas', 'civ-ludo', 'civ-caballo-nayarit', 'civ-quad-nayarit', 'civ-riviera-nayarit'],
  bucerias: ['civ-marietas-lancha', 'civ-sayulita', 'civ-ludo', 'civ-caballo-nayarit', 'civ-riviera-nayarit'],
  'la-cruz-de-huanacaxtle': ['civ-marietas-lancha', 'civ-ballenas', 'civ-riviera-nayarit'],
  'punta-de-mita': ['civ-marietas-lancha', 'civ-playa-amor', 'via-surf-mita', 'civ-cerro-mono', 'gyg-marietas'],
  sayulita: ['civ-surf-sayulita', 'civ-sayulita', 'civ-cerro-mono', 'civ-marietas-lancha', 'gyg-sayulita', 'civ-riviera-nayarit'],
  'san-pancho': ['civ-sayulita', 'civ-caballo-nayarit', 'civ-marietas-lancha', 'gyg-sayulita'],
  yelapa: ['civ-yelapa-majahuitas', 'gyg-yelapa', 'via-yelapa-va'],
  'las-animas': ['civ-yelapa-majahuitas', 'gyg-yelapa'],
  quimixto: ['civ-caballo-quimixto', 'civ-yelapa-majahuitas', 'gyg-yelapa'],
  majahuitas: ['civ-yelapa-majahuitas', 'via-yelapa-va', 'civ-caletas'],
  'islas-marietas': ['civ-marietas-catamaran', 'civ-playa-amor', 'civ-marietas-lancha', 'gyg-marietas', 'via-marietas-va'],
  'san-sebastian-del-oeste': ['civ-san-sebastian', 'gyg-san-sebastian', 'via-san-sebastian-va'],
  mascota: ['civ-mascota-talpa', 'expedia-autos-pvr', 'dc-pvr'],
  'talpa-de-allende': ['civ-mascota-talpa', 'expedia-autos-pvr', 'dc-pvr'],
  'el-tuito': ['dc-pvr', 'expedia-autos-pvr'],
};

// Fuera de la ciudad los tours de comida quedan lejos: ahí van los tours de la zona.
const FOOD_TOURS = ['civ-tacos', 'civ-gastronomico', 'civ-pitillal', 'civ-bici-comida', 'gyg-tacos'];
// Bares y vida nocturna: solo Civitatis. Sus condiciones (versión de enero de 2024, leídas el 23 dic 2026) no
// hablan de alcohol ni de bares. Booking lo prohíbe, y de Viator y GetYourGuide no se pudo leer el contrato.
const NIGHT_TOURS = ['civ-degustacion-tequila', 'civ-tacos', 'civ-ludo', 'civ-bioluminiscencia', 'civ-cata-vinos', 'civ-tour-tequila-mismaloya'];
const CITY = ['centro', 'zona-romantica', 'marina-vallarta', 'zona-hotelera', 'mismaloya', 'boca-de-tomatlan'];
// Hasta dónde se ofrece el transporte propio: la bahía por carretera. Ni la sierra ni los pueblos a los que se llega en lancha.
const VC_ZONES = [...CITY, 'nuevo-vallarta', 'bucerias', 'la-cruz-de-huanacaxtle', 'punta-de-mita', 'sayulita', 'san-pancho'];
const FISHING = /pesca|fishing|baiter/i;

/**
 * Enlaces de abajo de una ficha, según su categoría. En bares, el transporte propio y solo Civitatis (ver NIGHT_TOURS). En hoteles,
 * el transporte propio. Spas y compras ya llevan sus botones o "Dónde dormir cerca".
 */
export function linksForPlace(p: { slug: string; name: string; category: string; destination: string | null; links?: Partial<Record<Platform, string>> }): string[] {
  const local = (p.destination && TOURS_BY_DESTINATION[p.destination]) || [];
  const own = Object.values(p.links ?? {}); // el mismo tour que ya vende la ficha no se repite abajo
  const tours = local.filter((k) => !k.startsWith('dc-') && !k.startsWith('expedia-') && !own.includes(LINKS[k]?.url));
  const vc = !p.destination || VC_ZONES.includes(p.destination);
  switch (p.category) {
    case 'hoteles':
      return vc ? ['vc-transporte'] : [];
    case 'renta-de-autos':
      return ['vc-transporte', 'expedia-autos-pvr', 'dc-pvr', 'civ-traslados'];
    case 'restaurantes':
      return !p.destination || CITY.includes(p.destination) ? FOOD_TOURS : tours;
    case 'bares':
      return [...(vc ? ['vc-regreso'] : []), ...(!p.destination || CITY.includes(p.destination) ? NIGHT_TOURS : tours.filter((k) => LINKS[k]?.platform === 'civitatis'))];
    case 'yates':
      if (FISHING.test(`${p.slug} ${p.name}`)) return ['via-pesca-mikes', 'via-pesca', 'via-yate-privado'].filter((k) => !(p.slug.startsWith('mikes-') && k === 'via-pesca-mikes'));
      return ['via-yate-privado', 'via-yate-va', ...tours].slice(0, 6);
    case 'tours':
    case 'playas':
      return tours;
    default:
      return [];
  }
}

/** Página de un evento: qué más hacer esos días, en la zona del evento. */
export function linksForEvent(destination: string | null): string[] {
  return ((destination && TOURS_BY_DESTINATION[destination]) || TOURS_BY_DESTINATION.centro).slice(0, 6);
}

/** Arriba de la lista de cada categoría. */
export const LINKS_BY_CATEGORY: Record<string, string[]> = {
  tours: ['civ-pv', 'civ-riviera-nayarit', 'gyg-pv', 'via-pv'],
  yates: ['via-yate-privado', 'via-yate-va', 'via-velero-va', 'civ-crucero-bahia', 'via-pesca-mikes', 'civ-marietas-catamaran'],
  playas: ['civ-yelapa-majahuitas', 'civ-senderismo-colomitos', 'civ-snorkel-arcos', 'civ-caletas', 'civ-playa-amor', 'gyg-yelapa'],
  restaurantes: ['civ-tacos', 'civ-gastronomico', 'civ-pitillal', 'civ-bici-comida', 'gyg-tacos'],
  bares: ['vc-regreso', ...NIGHT_TOURS],
  spas: ['civ-aguas-termales'],
  compras: ['civ-visita-guiada', 'civ-autobus', 'civ-panoramico'],
  'renta-de-autos': ['vc-transporte', 'expedia-autos-pvr', 'dc-pvr', 'civ-traslados', 'sun-pvr'],
};

/** En los índices de guías y de rutas. El de guías nombra bares: solo Civitatis. */
export const LINKS_BY_INDEX = {
  guias: ['civ-marietas-catamaran', 'civ-ballenas', 'civ-yelapa-majahuitas', 'civ-visita-guiada', 'civ-tacos', 'civ-sayulita'],
  rutas: ['civ-visita-guiada', 'civ-yelapa-majahuitas', 'civ-tacos', 'civ-san-sebastian', 'dc-pvr', 'expedia-pv'],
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
  'mejores-playas-riviera-nayarit': ['civ-sayulita', 'civ-surf-sayulita', 'civ-marietas-lancha', 'civ-riviera-nayarit'],
  'vallarta-con-ninos': ['civ-canopy-veranos', 'civ-ballenas', 'civ-marietas-catamaran', 'civ-autobus', 'civ-ludo'],
  'vallarta-en-pareja': ['via-velero-va', 'civ-caletas', 'via-ritmos-va', 'civ-playa-amor', 'civ-ludo', 'civ-aguas-termales'],
  'san-valentin-en-puerto-vallarta': ['via-velero-va', 'civ-ludo', 'civ-ballenas', 'gyg-ballenas', 'civ-caletas', 'civ-yelapa-majahuitas'],
  'semana-santa-en-puerto-vallarta': ['civ-yelapa-majahuitas', 'civ-marietas-catamaran', 'civ-playa-amor', 'civ-snorkel-arcos', 'civ-visita-guiada', 'civ-traslados'],
  'luna-de-miel': ['via-velero-va', 'civ-caletas', 'via-ritmos-va', 'civ-playa-amor', 'civ-ludo', 'via-yate-privado'],
  'vallarta-con-poco-presupuesto': ['civ-autobus', 'civ-tacos', 'civ-visita-guiada', 'civ-panoramico', 'civ-palo-maria', 'civ-bicicleta'],
  // Hablan de bares: solo Civitatis y el transporte propio.
  'vallarta-lgbt': ['civ-yelapa-majahuitas', 'civ-visita-guiada', 'civ-degustacion-tequila', 'civ-ludo'],
  'vallarta-pride': ['vc-regreso', 'civ-yelapa-majahuitas', 'civ-visita-guiada', 'civ-ludo'],
  'vida-nocturna-en-puerto-vallarta': ['vc-regreso', ...NIGHT_TOURS],
  'donde-comer-en-puerto-vallarta': FOOD_TOURS,
  'restaurant-week-puerto-vallarta': FOOD_TOURS,
  consejos: ['vc-transporte', 'civ-traslados', 'sun-pvr', 'expedia-autos-pvr'],
  'puerto-vallarta-en-3-dias': ['civ-visita-guiada', 'civ-yelapa-majahuitas', 'civ-sayulita', 'civ-autobus'],
  'playas-escondidas': ['civ-yelapa-majahuitas', 'civ-caletas', 'gyg-yelapa'],
  'pueblos-magicos-de-la-sierra': ['civ-san-sebastian', 'civ-mascota-talpa', 'gyg-san-sebastian', 'expedia-autos-pvr', 'dc-pvr'],
  'ruta-del-taco': ['civ-tacos', 'gyg-tacos', 'civ-gastronomico', 'civ-pitillal', 'civ-bici-comida'],
  'supermercados-farmacias-y-emergencias': ['vc-transporte', 'civ-traslados', 'dc-pvr'],
  'como-llegar': ['vc-transporte', 'civ-traslados', 'sun-pvr', 'dc-pvr'],
  traslados: ['vc-transporte', 'civ-traslados', 'sun-pvr', 'booking-traslados', 'dc-pvr', 'expedia-autos-pvr'],
  moverse: ['vc-transporte', 'expedia-autos-pvr', 'dc-pvr', 'civ-traslados', 'civ-autobus'],
};

/** Los catálogos completos ("Tours y actividades", "Qué hacer" y la app). */
export const TOUR_CATALOGS = LINKS_BY_CATEGORY.tours;

// Civitatis en inglés de páginas que solo usan las fichas (hreflang de cada una, 23 dic 2026).
const CIVITATIS_EN: Record<string, string> = {
  'puerto-vallarta/barco-privado-puerto-vallarta/': 'https://www.civitatis.com/en/puerto-vallarta/private-boat-tour/',
  'puerto-vallarta/tour-quad-sierra-madre/': 'https://www.civitatis.com/en/puerto-vallarta/sierra-madre-quad-tour/',
  'puerto-vallarta/visita-guiada-mariposario-jardin-magico/': 'https://www.civitatis.com/en/puerto-vallarta/butterly-farm-guided-tour/',
  'riviera-nayarit/bautismo-buceo-caletas/': 'https://www.civitatis.com/en/riviera-nayarit/caletas-scuba-diving-introduction/',
  'riviera-nayarit/entrada-aquaventuras-park/': 'https://www.civitatis.com/en/riviera-nayarit/aquaventuras-park-ticket/',
};

/** La misma página de la plataforma en inglés: Civitatis con su URL propia (las conocidas), las demás cambiando
 *  el idioma. La usan los enlaces de aquí y los botones de las fichas (lib/cta.ts). */
export function englishUrl(platform: OutPlatform, url: string): string {
  switch (platform) {
    case 'civitatis': {
      const key = Object.keys(LINKS).find((k) => LINKS[k].url === url);
      return (key && LINKS_EN[key]?.url) || CIVITATIS_EN[url.replace(`${CIV}/`, '')] || url;
    }
    case 'getyourguide':
      return url.replace('getyourguide.com/es-mx/', 'getyourguide.com/');
    case 'viator':
      return url.replace('viator.com/es-MX/', 'viator.com/');
    case 'discovercars':
      return url.replace('discovercars.com/es/', 'discovercars.com/');
    case 'booking':
      return url.replace(/\.es\.html/, '.html');
    case 'expedia':
      return url.replace('www.expedia.mx', 'www.expedia.com');
    default:
      return url;
  }
}

/** El enlace en el idioma pedido (texto y URL de destino). Sin versión en inglés, undefined en /en. */
export function outLink(key: string, lang: Lang = 'es'): OutLink | undefined {
  const link = LINKS[key];
  if (!link || lang === 'es') return link;
  if (link.esOnly) return undefined;
  const en = LINKS_EN[key];
  return { ...link, ...(en ?? {}), kicker: en?.kicker ?? link.kicker, url: en?.url ?? englishUrl(link.platform, link.url) };
}
