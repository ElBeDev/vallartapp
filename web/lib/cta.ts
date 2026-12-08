// Botones de una ficha. Todos los de salida pasan por /ir/<lugar>/<canal> (app/ir/...): el enlace de
// afiliado se arma en el servidor con la plantilla de lib/afiliados.ts y, cuando haya analítica, cada clic
// se cuenta en un solo lugar.
//
// Orden (plan de la web, "Reglas para los botones"): primero lo que paga comisión (Booking y Expedia en
// hoteles), luego el contacto directo con el negocio (WhatsApp, web) y al final Maps e Instagram.
// Regla de Booking (igual que en Tequis): su botón va solo en hospedaje, nunca en bares.

import { affiliateUrl, bookingSearchUrl, clickSid, expediaSearchUrl } from './afiliados';
import type { Place } from './data';
import { destinationBySlug } from './destinations';
import type { Lang } from './i18n';
import { SITE_NAME } from './site';

export type Channel = 'booking' | 'expedia' | 'whatsapp' | 'web' | 'instagram' | 'mapa';

export type Cta = { channel: Channel; label: string; href: string; primary: boolean; affiliate: boolean };

function digits(phone: string): string {
  const d = phone.replace(/\D/g, '');
  // Números mexicanos de 10 dígitos → con lada de país.
  return d.length === 10 ? `52${d}` : d;
}

export function placeCtas(place: Place, lang: Lang = 'es'): Cta[] {
  const out: Cta[] = [];
  const en = lang === 'en';
  const go = (c: Channel) => `/ir/${place.slug}/${c}?src=ficha${en ? '&lang=en' : ''}`;
  if (place.category.key === 'hoteles') {
    out.push({ channel: 'booking', label: en ? 'See prices on Booking.com' : 'Ver precios en Booking.com', href: go('booking'), primary: true, affiliate: true });
    out.push({ channel: 'expedia', label: en ? 'Compare on Expedia' : 'Comparar en Expedia', href: go('expedia'), primary: false, affiliate: true });
  }
  if (place.phone) out.push({ channel: 'whatsapp', label: en ? 'Message on WhatsApp' : 'Escribir por WhatsApp', href: go('whatsapp'), primary: out.length === 0, affiliate: false });
  if (place.website) {
    const booksOnline = place.category.key === 'tours' || place.category.key === 'yates';
    out.push({ channel: 'web', label: booksOnline ? (en ? 'Book on their website' : 'Reservar en su sitio') : en ? 'Website' : 'Sitio web', href: go('web'), primary: out.length === 0, affiliate: false });
  }
  if (place.lat && place.lng) out.push({ channel: 'mapa', label: en ? 'Directions' : 'Cómo llegar', href: go('mapa'), primary: false, affiliate: false });
  if (place.instagram) out.push({ channel: 'instagram', label: 'Instagram', href: go('instagram'), primary: false, affiliate: false });
  return out;
}

/** A dónde manda cada canal. null = ese lugar no tiene ese canal. */
export function channelTarget(place: Place, channel: string, src: string, lang: Lang = 'es'): string | null {
  const dest = place.destination ? destinationBySlug(place.destination) : undefined;
  const search = `${place.name}, ${dest?.name ?? 'Puerto Vallarta'}`;
  const sid = clickSid(place.slug, src);
  switch (channel) {
    case 'booking':
      return place.category.key === 'hoteles' ? affiliateUrl('booking', bookingSearchUrl({ ss: search, lang }), sid) : null;
    case 'expedia':
      return place.category.key === 'hoteles' ? affiliateUrl('expedia', expediaSearchUrl({ ss: search, lang }), sid) : null;
    case 'whatsapp': {
      if (!place.phone) return null;
      const text = lang === 'en' ? `Hi, I found you on ${SITE_NAME} and would like some information about ${place.name}.` : `Hola, los encontré en ${SITE_NAME} y quiero información sobre ${place.name}.`;
      return `https://wa.me/${digits(place.phone)}?text=${encodeURIComponent(text)}`;
    }
    case 'web':
      return place.website ? (/^https?:\/\//.test(place.website) ? place.website : `https://${place.website}`) : null;
    case 'instagram': {
      if (!place.instagram) return null;
      if (/^https?:\/\//.test(place.instagram)) return place.instagram;
      return `https://www.instagram.com/${place.instagram.replace(/^@/, '')}/`;
    }
    case 'mapa':
      return place.lat && place.lng ? `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}` : null;
    default:
      return null;
  }
}
