// Botones de una ficha. Todos los de salida pasan por /ir/<lugar>/<canal> (app/ir/...): el enlace de
// afiliado se arma en el servidor con la plantilla de lib/afiliados.ts y, cuando haya analítica, cada clic
// se cuenta en un solo lugar.
//
// Orden (plan de la web, "Reglas para los botones"): primero lo que paga comisión, luego el contacto
// directo con el negocio (WhatsApp, web) y al final Maps y redes.
//   - Hoteles: Booking → Expedia → Hoteles.com → Vrbo. Si la ficha tiene la página del hotel en la
//     plataforma (listing_links), el botón va directo a esa página; si no, Booking y Expedia buscan el nombre
//     (Booking solo si el hotel no tiene página en ninguna otra).
//   - Tours, yates, spas y autos: Civitatis → GetYourGuide → Viator → Discover Cars, solo con página guardada.
// Regla de Booking (igual que en Tequis; prohíbe contenido de alcohol): su botón va solo en hoteles.
// El sid de cada clic lleva el ref_code de la ficha ("vm-h001_ficha-es"): el reporte de la plataforma dice
// qué ficha vendió. Plan: docs/datos/plan-de-fichas.md.

import { affiliateUrl, bookingSearchUrl, clickSid, expediaSearchUrl, PLATFORM_LABELS, withStay, type Platform, type Stay } from './afiliados';
import type { Place } from './data';
import { destinationBySlug } from './destinations';
import { englishUrl } from './enlaces';
import type { Lang } from './i18n';
import { SITE_NAME } from './site';

export type Channel = Platform | 'whatsapp' | 'web' | 'instagram' | 'facebook' | 'mapa';

/** stay: el botón acepta las fechas del viaje (selector de la ficha de hotel, components/StayDates.tsx). */
export type Cta = { channel: Channel; label: string; href: string; primary: boolean; affiliate: boolean; stay?: boolean };

/** Plataformas de reserva por categoría, en el orden de los botones. */
const HOTEL_PLATFORMS: Platform[] = ['booking', 'expedia', 'hotelscom', 'vrbo'];
const TOUR_PLATFORMS: Platform[] = ['civitatis', 'getyourguide', 'viator', 'expedia', 'discovercars'];

function bookingPlatforms(place: Place): Platform[] {
  if (place.category.key === 'hoteles') return HOTEL_PLATFORMS;
  // Booking nunca fuera de hoteles; en playas, restaurantes, bares y compras no hay plataforma.
  if (['tours', 'yates', 'spas', 'renta-de-autos'].includes(place.category.key)) return TOUR_PLATFORMS;
  return [];
}

/** ¿Este lugar tiene ese canal? Booking y Expedia en hoteles siempre (sin página guardada, buscan el nombre). */
function hasPlatform(place: Place, platform: Platform): boolean {
  if (!bookingPlatforms(place).includes(platform)) return false;
  if (place.links[platform]) return true;
  return place.category.key === 'hoteles' && (platform === 'booking' || platform === 'expedia');
}

/** ¿La ficha muestra el botón? Si el hotel no está en Booking pero sí en otra plataforma (Casa Kimberly, Imanta,
 *  Haramara), el de Booking no sale: buscaba el nombre y mostraba otros hoteles. /ir/ lo sigue aceptando,
 *  porque la app instalada siempre lo pinta. */
function showsPlatform(place: Place, platform: Platform): boolean {
  if (platform === 'booking' && !place.links.booking && HOTEL_PLATFORMS.some((p) => place.links[p])) return false;
  return hasPlatform(place, platform);
}

function digits(phone: string): string {
  const d = phone.replace(/\D/g, '');
  // Números mexicanos de 10 dígitos → con lada de país.
  return d.length === 10 ? `52${d}` : d;
}

function platformLabel(platform: Platform, first: boolean, isHotel: boolean, en: boolean): string {
  const name = PLATFORM_LABELS[platform];
  if (isHotel) {
    if (first) return en ? `See prices on ${name}` : `Ver precios en ${name}`;
    return en ? `Compare on ${name}` : `Comparar en ${name}`;
  }
  return en ? `Book on ${name}` : `Reservar en ${name}`;
}

export function placeCtas(place: Place, lang: Lang = 'es'): Cta[] {
  const out: Cta[] = [];
  const en = lang === 'en';
  const go = (c: Channel) => `/ir/${place.slug}/${c}?src=ficha${en ? '&lang=en' : ''}`;
  const isHotel = place.category.key === 'hoteles';
  for (const platform of bookingPlatforms(place).filter((p) => showsPlatform(place, p))) {
    out.push({ channel: platform, label: platformLabel(platform, out.length === 0, isHotel, en), href: go(platform), primary: out.length === 0, affiliate: true, stay: isHotel });
  }
  if (place.phone) out.push({ channel: 'whatsapp', label: en ? 'Message on WhatsApp' : 'Escribir por WhatsApp', href: go('whatsapp'), primary: out.length === 0, affiliate: false, stay: isHotel });
  if (place.website) {
    const booksOnline = place.category.key === 'tours' || place.category.key === 'yates';
    out.push({ channel: 'web', label: booksOnline ? (en ? 'Book on their website' : 'Reservar en su sitio') : en ? 'Website' : 'Sitio web', href: go('web'), primary: out.length === 0, affiliate: false });
  }
  if (place.lat && place.lng) out.push({ channel: 'mapa', label: en ? 'Directions' : 'Cómo llegar', href: go('mapa'), primary: false, affiliate: false });
  if (place.instagram) out.push({ channel: 'instagram', label: 'Instagram', href: go('instagram'), primary: false, affiliate: false });
  if (place.facebook) out.push({ channel: 'facebook', label: 'Facebook', href: go('facebook'), primary: false, affiliate: false });
  return out;
}

function stayText(stay: Stay, lang: Lang): string {
  const fmt = (d: string) => new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-MX', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${d}T00:00:00Z`));
  return lang === 'en'
    ? ` from ${fmt(stay.checkin)} to ${fmt(stay.checkout)}, ${stay.adults} ${stay.adults === 1 ? 'person' : 'people'}`
    : ` del ${fmt(stay.checkin)} al ${fmt(stay.checkout)}, ${stay.adults} ${stay.adults === 1 ? 'persona' : 'personas'}`;
}

/** A dónde manda cada canal. null = ese lugar no tiene ese canal. `stay`: fechas del viaje (solo hoteles).
 *  `person`: solo entonces lleva nuestro código de afiliado. */
export function channelTarget(place: Place, channel: string, src: string, lang: Lang, stay: Stay | null, person: boolean): string | null {
  if (place.category.key !== 'hoteles') stay = null;
  const dest = place.destination ? destinationBySlug(place.destination) : undefined;
  const search = `${place.name}, ${dest?.name ?? 'Puerto Vallarta'}`;
  const sid = clickSid(place.refCode ?? place.slug, `${src}-${lang}`);
  if ((bookingPlatforms(place) as string[]).includes(channel)) {
    const platform = channel as Platform;
    if (!hasPlatform(place, platform)) return null;
    const page = place.links[platform];
    // En inglés, la página en inglés de la plataforma (si la hay).
    if (page) return affiliateUrl(platform, withStay(platform, lang === 'en' ? englishUrl(platform, page) : page, stay, lang), sid, person);
    const dates = stay ? { checkin: stay.checkin, checkout: stay.checkout, adults: stay.adults } : {};
    if (platform === 'booking') return affiliateUrl('booking', bookingSearchUrl({ ss: search, lang, ...dates }), sid, person);
    if (platform === 'expedia') return affiliateUrl('expedia', expediaSearchUrl({ ss: search, lang, ...dates }), sid, person);
    return null;
  }
  switch (channel) {
    case 'whatsapp': {
      if (!place.phone) return null;
      const ref = place.refCode ? ` (${place.refCode})` : '';
      const dates = stay ? stayText(stay, lang) : '';
      const text = lang === 'en' ? `Hi, I found you on ${SITE_NAME}${ref} and would like some information about ${place.name}${dates}.` : `Hola, los encontré en ${SITE_NAME}${ref} y quiero información sobre ${place.name}${dates}.`;
      return `https://wa.me/${digits(place.phone)}?text=${encodeURIComponent(text)}`;
    }
    case 'web':
      return place.website ? (/^https?:\/\//.test(place.website) ? place.website : `https://${place.website}`) : null;
    case 'instagram': {
      if (!place.instagram) return null;
      if (/^https?:\/\//.test(place.instagram)) return place.instagram;
      return `https://www.instagram.com/${place.instagram.replace(/^@/, '')}/`;
    }
    case 'facebook': {
      if (!place.facebook) return null;
      return /^https?:\/\//.test(place.facebook) ? place.facebook : `https://www.facebook.com/${place.facebook.replace(/^@/, '')}`;
    }
    case 'mapa':
      return place.lat && place.lng ? `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}` : null;
    default:
      return null;
  }
}
