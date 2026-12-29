// Enlaces de afiliado. Mismo sistema que Tequis Mágico (tequisMagico/web-admin/lib/go.ts) para que las
// plantillas de allá se copien tal cual: una variable de entorno por plataforma, AFFILIATE_<PLATAFORMA>,
// con una de dos formas:
//   - Envoltura (redes como CJ): AFFILIATE_BOOKING="https://www.anrdoezrs.net/click-<PID>-<AID>?url={url}&sid={sid}"
//     ({url} va codificada).
//   - Parámetros que se agregan a la URL (programas directos), empezando con "+":
//     AFFILIATE_CIVITATIS="+aid=<AID>&cmp={sid}"  ·  AFFILIATE_GETYOURGUIDE="+partner_id=<ID>&cmp={sid}"
// {sid} es nuestra etiqueta del clic ("marietas_guia-tour-islas-marietas"): sale en los reportes de cada
// plataforma y dice qué página dejó la venta. Sin variable, el enlace funciona igual pero sin comisión.
//
// Los ids van en las variables del servidor (Vercel o el VPS), nunca en el repo. Plan y estado de cada
// programa: docs/web/plan-afiliados.md.

export const PLATFORMS = ['booking', 'expedia', 'hotelscom', 'vrbo', 'civitatis', 'getyourguide', 'viator', 'suntransfers', 'discovercars'] as const;
export type Platform = (typeof PLATFORMS)[number];

export const PLATFORM_LABELS: Record<Platform, string> = {
  booking: 'Booking.com',
  expedia: 'Expedia',
  hotelscom: 'Hoteles.com',
  vrbo: 'Vrbo',
  civitatis: 'Civitatis',
  getyourguide: 'GetYourGuide',
  viator: 'Viator',
  suntransfers: 'Suntransfers',
  discovercars: 'Discover Cars',
};

function template(platform: Platform): string | null {
  const value = process.env[`AFFILIATE_${platform.toUpperCase()}`]?.trim();
  return value && (value.includes('{url}') || value.startsWith('+')) ? value : null;
}

export function hasAffiliate(platform: Platform): boolean {
  return template(platform) !== null;
}

/** La URL de la plataforma con nuestro afiliado. Sale tal cual si todavía no hay plantilla o si el clic no es de una
 *  persona (`person`, lib/clics.ts): los robots con nuestro código son clics falsos y pueden cerrar la cuenta. */
export function affiliateUrl(platform: Platform, url: string, sid: string, person: boolean): string {
  const t = person ? template(platform) : null;
  if (!t) return url;
  if (t.startsWith('+')) {
    const params = t.slice(1).replace('{sid}', encodeURIComponent(sid));
    return `${url}${url.includes('?') ? '&' : '?'}${params}`;
  }
  return t.replace('{url}', encodeURIComponent(url)).replace('{sid}', encodeURIComponent(sid));
}

/** Etiqueta del clic: "<qué>_<dónde>", solo minúsculas, números y guiones, máximo 64. */
export function clickSid(what: string, src: string): string {
  const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
  return [clean(what), clean(src)].filter(Boolean).join('_').slice(0, 64);
}

/** El origen que manda la página (?src=...), saneado. */
export function cleanSrc(value: string | null): string {
  return (value ?? '').toLowerCase().replace(/[^a-z0-9:_-]/g, '').slice(0, 60) || 'web';
}

// ── Fechas del viaje (igual que Tequis, web-admin/lib/go.ts) ─────────────────
// La ficha de un hotel tiene un selector de fechas (components/StayDates.tsx) que agrega ?ci=&co=&ad= a
// los botones de /ir/. Booking solo paga si reservan en la misma sesión: con fechas, el enlace cae
// directo en la disponibilidad del hotel. No se guardan en ningún lado.

export type Stay = { checkin: string; checkout: string; adults: number };

/** Las fechas de la URL, si tienen sentido (salida después de la llegada, máximo 30 noches, no en el pasado). */
export function cleanStay(search: URLSearchParams, now = new Date()): Stay | null {
  const ci = search.get('ci') ?? '';
  const co = search.get('co') ?? '';
  if (!DATE.test(ci) || !DATE.test(co)) return null;
  const a = Date.parse(`${ci}T00:00:00Z`);
  const b = Date.parse(`${co}T00:00:00Z`);
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const day = 86_400_000;
  if (Number.isNaN(a) || Number.isNaN(b) || b <= a || b - a > 30 * day || a < today - day || a > today + 500 * day) return null;
  const ad = Number(search.get('ad') ?? 2);
  return { checkin: ci, checkout: co, adults: Number.isInteger(ad) && ad >= 1 && ad <= 10 ? ad : 2 };
}

/** Agrega las fechas a la página del hotel en la plataforma (antes de la plantilla de afiliado). Lo que una
 *  plataforma no reconoce lo ignora: en el peor caso la página abre sin fechas. */
export function withStay(platform: Platform, url: string, stay: Stay | null, lang: 'es' | 'en' = 'es'): string {
  const u = new URL(url);
  if (platform === 'booking') {
    // Idioma y moneda como en el buscador de /reservar.
    u.searchParams.set('lang', lang === 'en' ? 'en-us' : 'es');
    u.searchParams.set('selected_currency', lang === 'en' ? 'USD' : 'MXN');
  }
  if (!stay) return u.toString();
  const byPlatform: Partial<Record<Platform, Record<string, string>>> = {
    booking: { checkin: stay.checkin, checkout: stay.checkout, group_adults: String(stay.adults), no_rooms: '1', group_children: '0' },
    expedia: { chkin: stay.checkin, chkout: stay.checkout, rm1: `a${stay.adults}` },
    hotelscom: { chkin: stay.checkin, chkout: stay.checkout, rm1: `a${stay.adults}` },
    vrbo: { startDate: stay.checkin, endDate: stay.checkout, adults: String(stay.adults) },
  };
  for (const [k, v] of Object.entries(byPlatform[platform] ?? {})) u.searchParams.set(k, v);
  return u.toString();
}

// ── Hoteles ──────────────────────────────────────────────────────────────────

export type HotelSearch = {
  /** Texto de búsqueda (destino, o nombre del hotel + destino). */
  ss: string;
  checkin?: string;
  checkout?: string;
  adults?: number;
  children?: number;
  rooms?: number;
  /** 'en' manda a la versión en inglés (Booking en inglés con dólares, expedia.com). */
  lang?: 'es' | 'en';
};

const DATE = /^\d{4}-\d{2}-\d{2}$/;

function clamp(n: number, min: number, max: number) {
  return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : min;
}

/** Búsqueda en Booking. Booking (por CJ) solo paga si reservan en la misma sesión: con fechas, la persona
 *  cae directo en precios y disponibilidad. */
export function bookingSearchUrl(q: HotelSearch): string {
  const en = q.lang === 'en';
  const url = new URL(en ? 'https://www.booking.com/searchresults.html' : 'https://www.booking.com/searchresults.es.html');
  url.searchParams.set('ss', q.ss);
  if (q.checkin && DATE.test(q.checkin)) url.searchParams.set('checkin', q.checkin);
  if (q.checkout && DATE.test(q.checkout)) url.searchParams.set('checkout', q.checkout);
  url.searchParams.set('group_adults', String(clamp(q.adults ?? 2, 1, 30)));
  url.searchParams.set('group_children', String(clamp(q.children ?? 0, 0, 10)));
  url.searchParams.set('no_rooms', String(clamp(q.rooms ?? 1, 1, 30)));
  url.searchParams.set('lang', en ? 'en-us' : 'es');
  url.searchParams.set('selected_currency', en ? 'USD' : 'MXN');
  return url.toString();
}

/** Búsqueda de hoteles en Expedia México, o expedia.com en inglés (paga reservas de la misma marca hasta 7 días después). */
export function expediaSearchUrl(q: HotelSearch): string {
  const url = new URL(q.lang === 'en' ? 'https://www.expedia.com/Hotel-Search' : 'https://www.expedia.mx/Hotel-Search');
  url.searchParams.set('destination', q.ss);
  if (q.checkin && DATE.test(q.checkin)) url.searchParams.set('startDate', q.checkin);
  if (q.checkout && DATE.test(q.checkout)) url.searchParams.set('endDate', q.checkout);
  url.searchParams.set('adults', String(clamp(q.adults ?? 2, 1, 30)));
  return url.toString();
}

/** Destinos del buscador de hoteles: lo que se manda a Booking como texto de búsqueda. */
export const HOTEL_DESTINATIONS: { value: string; label: string }[] = [
  { value: 'Puerto Vallarta', label: 'Puerto Vallarta' },
  { value: 'Nuevo Vallarta', label: 'Nuevo Vallarta' },
  { value: 'Bucerías', label: 'Bucerías' },
  { value: 'La Cruz de Huanacaxtle', label: 'La Cruz de Huanacaxtle' },
  { value: 'Punta de Mita', label: 'Punta de Mita' },
  { value: 'Sayulita', label: 'Sayulita' },
  { value: 'San Francisco, Nayarit', label: 'San Pancho' },
  { value: 'Lo de Marcos', label: 'Lo de Marcos' },
  { value: 'Rincón de Guayabitos', label: 'Rincón de Guayabitos' },
  { value: 'Yelapa', label: 'Yelapa' },
  { value: 'San Sebastián del Oeste', label: 'San Sebastián del Oeste' },
  { value: 'Mascota, Jalisco', label: 'Mascota' },
];

// Las Marietas no tienen hoteles (es parque nacional): se busca en Punta de Mita, el muelle más cercano.
const HOTELS_NEAR: Record<string, string> = { 'islas-marietas': 'Punta de Mita' };

/** Qué texto mandar a Booking según el destino (los de la costa sur sin hoteles propios buscan en Puerto
 *  Vallarta). `nearby`: los hoteles están cerca, no ahí. `name` es el nombre en español. */
export function hotelSearchFor(slug: string, name: string): { value: string; nearby: boolean } {
  const near = HOTELS_NEAR[slug];
  if (near) return { value: near, nearby: true };
  const match = HOTEL_DESTINATIONS.find((h) => name.includes(h.label) || h.label.includes(name));
  return { value: match?.value ?? 'Puerto Vallarta', nearby: false };
}
