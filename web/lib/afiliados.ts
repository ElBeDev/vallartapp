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

/** La URL de la plataforma con nuestro afiliado (o tal cual, si todavía no hay plantilla). */
export function affiliateUrl(platform: Platform, url: string, sid: string): string {
  const t = template(platform);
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
