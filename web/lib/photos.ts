// Fotos del sitio: todas de Wikimedia Commons con licencia libre (CC o dominio público), copiadas a
// public/fotos/ a 1600 px. Cada una lleva autor y licencia; la página /creditos las lista todas.
// Para agregar una: bájala de Commons, ponla en public/fotos/<clave>.jpg y súmala aquí con su crédito.

import type { Lang } from './i18n';
import { PHOTO_ALT_EN } from './en/photos-en';

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  author: string;
  license: string;
  /** Página del archivo en Commons. */
  source: string;
};

export const PHOTOS = {
  'vallarta-aerea': { src: '/fotos/vallarta-aerea.jpg', alt: "Vista aérea de Puerto Vallarta con el malecón, la bahía y la sierra al fondo", width: 1600, height: 1199, author: "Miguel Naranjo", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Vallarta_mnmx.jpg" },
  'islas-marietas': { src: '/fotos/islas-marietas.jpg', alt: "La Playa Escondida de las Islas Marietas vista desde el cráter", width: 1600, height: 1200, author: "Christian Frausto Bernal", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Parque_Nacional_Islas_Marietas_(9372081811).jpg" },
  'parque-lazaro-cardenas': { src: '/fotos/parque-lazaro-cardenas.jpg', alt: "Kiosco de mosaico en el parque Lázaro Cárdenas, Zona Romántica", width: 1600, height: 1200, author: "Another Believer", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Bandstand_at_L%C3%A1zaro_C%C3%A1rdenas_Park,_Puerto_Vallarta,_2025.jpg" },
  'atardecer-bahia': { src: '/fotos/atardecer-bahia.jpg', alt: "Atardecer sobre la Bahía de Banderas con playa de piedras", width: 1600, height: 1200, author: "Another Believer", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Puerto_Vallarta,_Jalisco,_2025_-_061.jpg" },
  'zona-romantica': { src: '/fotos/zona-romantica.jpg', alt: "Playa Los Muertos y los edificios de la Zona Romántica", width: 1600, height: 1200, author: "Another Believer", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Puerto_Vallarta,_Jalisco,_2025_-_004.jpg" },
  'arcos-malecon': { src: '/fotos/arcos-malecon.jpg', alt: "Los Arcos del malecón de Puerto Vallarta frente al mar", width: 1600, height: 1200, author: "daryl_mitchell", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Los_Arcos_2.jpg" },
  'malecon-palmeras': { src: '/fotos/malecon-palmeras.jpg', alt: "Palmeras y los arcos del malecón de Puerto Vallarta", width: 1600, height: 1200, author: "Another Believer", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Puerto_Vallarta,_MX_(2023)_-_044.jpg" },
  'sayulita-dron': { src: '/fotos/sayulita-dron.jpg', alt: "Bahía de Sayulita vista desde un dron", width: 1600, height: 900, author: "Luisalvaz", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Playa_de_Sayulita_desde_un_dron_05.jpg" },
  'sayulita-pueblo': { src: '/fotos/sayulita-pueblo.jpg', alt: "Calle de Sayulita con papel picado de colores", width: 1600, height: 900, author: "গীতাশ্ৰী গগৈ আপ্তে", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Town_of_Sayulita,_Mexico.jpg" },
  'yelapa': { src: '/fotos/yelapa.jpg', alt: "Playa de Yelapa con palmeras y la sierra detrás", width: 1600, height: 1067, author: "RichardMills65", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Yelapa_Beach.JPG" },
  'lancha-majahuitas': { src: '/fotos/lancha-majahuitas.jpg', alt: "Lancha con pelícanos cerca de Majahuitas", width: 1600, height: 1067, author: "David et Magalie", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Yelapa_boat.jpg" },
  'san-sebastian-del-oeste': { src: '/fotos/san-sebastian-del-oeste.jpg', alt: "San Sebastián del Oeste entre pinos, visto desde lo alto", width: 1600, height: 1200, author: "Autor sin nombre en Wikimedia Commons", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:San_Sebastian_del_Oeste.jpg" },
  'rio-ameca': { src: '/fotos/rio-ameca.jpg', alt: "El río Ameca entre la sierra, visto desde el aire", width: 1600, height: 1033, author: "The Cosmonaut", license: "CC BY-SA 2.5 ca", source: "https://commons.wikimedia.org/wiki/File:R%C3%ADo_Ameca.jpg" },
  'bucerias': { src: '/fotos/bucerias.jpg', alt: "Balcón con flores y azulejos en Bucerías", width: 1600, height: 1111, author: "Michelle Maria", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Bucerias,_Mexico_-_panoramio.jpg" },
  'bahia-de-banderas': { src: '/fotos/bahia-de-banderas.jpg', alt: "Hoteles frente a la playa en la Bahía de Banderas", width: 1600, height: 1068, author: "Andrew Milligan sumo", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Banderas_Bay,_Mexico_(25945325938).jpg" },
  'ballena-jorobada': { src: '/fotos/ballena-jorobada.jpg', alt: "Ballena jorobada saltando fuera del agua", width: 1600, height: 1067, author: "Fernando Flores", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Humpback_whale_-_Ballena_jorobada_(Megaptera_novaeangliae).jpg" },
  'nuevo-vallarta': { src: '/fotos/nuevo-vallarta.jpg', alt: "Atardecer entre palmeras en Nuevo Vallarta", width: 1600, height: 902, author: "Netzaa", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Nuevo_Vallarta_atardecer.jpg" },
  'san-pancho': { src: '/fotos/san-pancho.jpg', alt: "Playa de San Pancho por la mañana", width: 1600, height: 1202, author: "Luisalvaz", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Playa_San_Pancho_por_la_ma%C3%B1ana_09.jpg" },
  'guayabitos': { src: '/fotos/guayabitos.jpg', alt: "Playa de Rincón de Guayabitos desde un dron", width: 1600, height: 900, author: "Luisalvaz", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Playa_de_Guayabitos_desde_un_dron_03.jpg" },
  'mascota': { src: '/fotos/mascota.jpg', alt: "El valle y el pueblo de Mascota desde el mirador", width: 1600, height: 1063, author: "Adolfo Quintero", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Mascota_mirador_III.JPG" },
  'rio-mascota': { src: '/fotos/rio-mascota.jpg', alt: "Columnas de basalto y poza en el río Mascota", width: 1600, height: 1068, author: "FlorDeLaVidaRetreat", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Basalt_columns_in_the_Mascota_River,_Mexico.jpg" },
  'marina-vallarta': { src: '/fotos/marina-vallarta.jpg', alt: "Barcos y faro de Marina Vallarta", width: 1600, height: 1200, author: "Another Believer", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Puerto_Vallarta,_Jalisco,_2025_-_179.jpg" },
  'templo-de-guadalupe': { src: '/fotos/templo-de-guadalupe.jpg', alt: "Calle del centro con la corona del Templo de Guadalupe al fondo", width: 1600, height: 1067, author: "Feedmepaperr", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Our_Lady_of_Guadalupe_Church_in_Puerto_Vallarta.jpg" },
  'las-animas': { src: '/fotos/las-animas.jpg', alt: "Bugambilias y mar en el sendero de Boca de Tomatlán a Las Ánimas", width: 1600, height: 1063, author: "Andy Blackledge", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Boca_de_Tomatlan_to_Las_Animas_Beach_hike.jpg" },
  'boca-de-tomatlan': { src: '/fotos/boca-de-tomatlan.jpg', alt: "Casas de colores y pangas en Boca de Tomatlán", width: 1600, height: 721, author: "Bernard DUPONT", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Boca_de_Tomatl%C3%A1n_..._(Photo_JC_PLE).jpg" },
  'la-cruz-de-huanacaxtle': { src: '/fotos/la-cruz-de-huanacaxtle.jpg', alt: "Plaza con kiosco en La Cruz de Huanacaxtle", width: 1600, height: 1200, author: "Autor sin nombre en Wikimedia Commons", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Cruz_de_Huanacaxtle.jpg" },
  'mismaloya': { src: '/fotos/mismaloya.jpg', alt: "Playa de Mismaloya con el arco de piedra y la selva", width: 1600, height: 1200, author: "colorqueeny", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Mismaloya_Beach_-_panoramio_(1).jpg" },
  'tacos': { src: '/fotos/tacos.jpg', alt: "Tacos callejeros con cebolla y cilantro", width: 1600, height: 1355, author: "LWYang", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Street_tacos_in_Mexico_City_(8495923877).jpg" },
  'pescado-zarandeado': { src: '/fotos/pescado-zarandeado.jpg', alt: "Pescado zarandeado servido con limones", width: 1600, height: 900, author: "El Nuevo Doge", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Pescado_zarandeado,_Mazatl%C3%A1n,_31_de_enero_de_2023_05.jpg" },
  'talpa-de-allende': { src: '/fotos/talpa-de-allende.jpg', alt: "Basílica de Nuestra Señora del Rosario en Talpa de Allende", width: 1600, height: 1200, author: "LuRoPa", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Templo_de_Nuestra_se%C3%B1ora_del_rosario,_Talpa_de_Allende_Jalisco,_M%C3%A9xico..jpg" },
  'el-tuito': { src: '/fotos/el-tuito.jpg', alt: "Atardecer en la sierra camino a El Tuito", width: 1600, height: 1200, author: "Jasarmavet Garcia", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Atardecer_de_Tehua_a_el_tuito_-_panoramio.jpg" },
  'lo-de-marcos': { src: '/fotos/lo-de-marcos.jpg', alt: "Letras de colores de Lo de Marcos", width: 1600, height: 1198, author: "Navlilia", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Letras_en_Lo_de_Marcos.jpg" },
  'quimixto': { src: '/fotos/quimixto.jpg', alt: "Caballos en el río de Quimixto", width: 1600, height: 1200, author: "Steve Hedin", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Quimixto,_Banderas_Bay_(Puerto_Vallarta),_Mexico_-_panoramio.jpg" },
  'punta-de-mita': { src: '/fotos/punta-de-mita.jpg', alt: "Costa y playa de Punta de Mita desde el aire", width: 1600, height: 1199, author: "interentals.com", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Casa_Tesoro_in_Punta_Mito_Mexico.jpg" },
  'malecon-atardecer': { src: '/fotos/malecon-atardecer.jpg', alt: "Atardecer en el malecón de Puerto Vallarta", width: 1600, height: 1200, author: "Another Believer", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:PV,_Jalisco,_Mexico_(2021)_-_834.jpg" },
  'rio-cuale': { src: '/fotos/rio-cuale.jpg', alt: "Río Cuale llegando a la bahía en Puerto Vallarta", width: 1600, height: 1200, author: "Another Believer", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Rio_Cuale_at_Banderas_Bay,_Puerto_Vallarta_(2014)_-_1.JPG" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;

export function photo(key: PhotoKey, lang: Lang = 'es'): Photo {
  const p = PHOTOS[key];
  return lang === 'en' ? { ...p, alt: PHOTO_ALT_EN[key] ?? p.alt, author: p.author.replace('Autor sin nombre en Wikimedia Commons', 'Unnamed author on Wikimedia Commons') } : p;
}
