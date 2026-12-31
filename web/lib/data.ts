// Lee lugares y eventos de la MISMA base de Supabase que la app iOS (tablas `listings` y `events`),
// con la llave pública: las políticas RLS dejan leer a cualquiera y solo el panel escribe. Así la web y
// la app muestran lo mismo y nada se captura dos veces. Todo es solo lectura.
//
// Si Supabase no responde (proyecto pausado, red caída), cada función devuelve una lista vacía y las
// páginas se arman solo con el contenido editorial (destinos, rutas, guías): el sitio nunca se cae.

import { cache } from 'react';
import { PLATFORMS, type Platform } from './afiliados';
import type { Lang } from './i18n';
import { slugify } from './text';

const SUPABASE_URL = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://api.puertovallartamagico.com';
const SUPABASE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';

/** Cada cuántos segundos se vuelve a pedir a Supabase (ISR). Lo que se edite en el panel tarda como mucho esto. */
export const REVALIDATE_SECONDS = 300;

// ── Categorías ────────────────────────────────────────────────────────────────
// En la base `category` es el rawValue del enum de Swift (ios/VallartApp/Models.swift).

export type CategoryKey = 'hoteles' | 'restaurantes' | 'bares' | 'tours' | 'yates' | 'playas' | 'spas' | 'compras' | 'renta-de-autos';

export type Category = { key: CategoryKey; db: string; name: string; singular: string; blurb: string; en: { name: string; singular: string; blurb: string } };

export const CATEGORIES: Category[] = [
  { key: 'hoteles', db: 'Hotels', name: 'Hoteles', singular: 'Hotel', blurb: 'Boutique, todo incluido y frente al mar, de Mismaloya a Punta de Mita.', en: { name: 'Hotels', singular: 'Hotel', blurb: 'Boutique, all-inclusive and beachfront, from Mismaloya to Punta de Mita.' } },
  { key: 'restaurantes', db: 'Restaurants', name: 'Restaurantes', singular: 'Restaurante', blurb: 'Mariscos, tacos, cocina de autor y mesas con los pies en la arena.', en: { name: 'Restaurants', singular: 'Restaurant', blurb: 'Seafood, tacos, chef-driven kitchens and tables with your feet in the sand.' } },
  { key: 'tours', db: 'Activities', name: 'Tours y actividades', singular: 'Tour', blurb: 'Islas Marietas, ballenas, canopy, snorkel, surf y caminatas.', en: { name: 'Tours & activities', singular: 'Tour', blurb: 'Marieta Islands, whales, ziplines, snorkeling, surfing and hikes.' } },
  { key: 'yates', db: 'Yacht Rentals', name: 'Yates y lanchas', singular: 'Yate', blurb: 'Renta privada para recorrer la bahía, pescar o ver el atardecer.', en: { name: 'Yachts & boats', singular: 'Yacht', blurb: 'Private charters to explore the bay, go fishing or watch the sunset.' } },
  { key: 'playas', db: 'Beaches', name: 'Playas', singular: 'Playa', blurb: 'Urbanas, escondidas, de surf y solo en lancha.', en: { name: 'Beaches', singular: 'Beach', blurb: 'Town beaches, hidden coves, surf breaks and boat-access only.' } },
  { key: 'bares', db: 'Bars & Nightlife', name: 'Bares y vida nocturna', singular: 'Bar', blurb: 'Rooftops, mezcalerías, antros del malecón y la Zona Romántica.', en: { name: 'Bars & nightlife', singular: 'Bar', blurb: 'Rooftops, mezcal bars, Malecón clubs and the Zona Romántica.' } },
  { key: 'spas', db: 'Spas & Wellness', name: 'Spas y bienestar', singular: 'Spa', blurb: 'Masajes, temazcal, yoga y retiros frente al mar.', en: { name: 'Spas & wellness', singular: 'Spa', blurb: 'Massages, temazcal, yoga and beachfront retreats.' } },
  { key: 'compras', db: 'Shopping', name: 'Compras', singular: 'Tienda', blurb: 'Arte huichol, mercados, galerías y diseño local.', en: { name: 'Shopping', singular: 'Shop', blurb: 'Huichol art, markets, galleries and local design.' } },
  { key: 'renta-de-autos', db: 'Car & Moto Rental', name: 'Renta de autos y motos', singular: 'Renta', blurb: 'Para llegar a la sierra y a la Riviera Nayarit a tu ritmo.', en: { name: 'Car & scooter rentals', singular: 'Rental', blurb: 'To reach the Sierra and the Riviera Nayarit at your own pace.' } },
];

export function categoryByKey(key: string): Category | undefined {
  return CATEGORIES.find((c) => c.key === key);
}

function categoryFromDb(value: string): Category | undefined {
  return CATEGORIES.find((c) => c.db === value);
}

// ── Zonas ─────────────────────────────────────────────────────────────────────
// `neighborhood` llega como el rawValue de Swift ("zonaRomantica") o, en filas viejas cargadas con
// supabase/seed.sql, como el nombre ("Zona Romántica"). Ambas formas se llevan al slug del destino.
// Las que van después de mismaloya solo existen en la web (la app todavía no las tiene en su enum
// y las muestra como Centro): lista completa en data/fichas/LEEME.md.

const NEIGHBORHOOD_TO_DESTINATION: Record<string, string> = {
  centro: 'centro',
  zonaromantica: 'zona-romantica',
  marina: 'marina-vallarta',
  marinavallarta: 'marina-vallarta',
  hotelzone: 'zona-hotelera',
  zonahotelera: 'zona-hotelera',
  nuevavallarta: 'nuevo-vallarta',
  nuevovallarta: 'nuevo-vallarta',
  bucerias: 'bucerias',
  lacruz: 'la-cruz-de-huanacaxtle',
  puntamita: 'punta-de-mita',
  puntademita: 'punta-de-mita',
  sayulita: 'sayulita',
  sanpancho: 'san-pancho',
  yelapa: 'yelapa',
  mismaloya: 'mismaloya',
  bocadetomatlan: 'boca-de-tomatlan',
  lasanimas: 'las-animas',
  quimixto: 'quimixto',
  majahuitas: 'majahuitas',
  islasmarietas: 'islas-marietas',
  lodemarcos: 'lo-de-marcos',
  guayabitos: 'guayabitos',
  sansebastian: 'san-sebastian-del-oeste',
  sansebastiandeloeste: 'san-sebastian-del-oeste',
  mascota: 'mascota',
  talpa: 'talpa-de-allende',
  eltuito: 'el-tuito',
};

/** Las zonas de la base que caen en un destino (en minúsculas, sin acentos ni espacios). */
export function zonesOf(destination: string): string[] {
  return Object.keys(NEIGHBORHOOD_TO_DESTINATION).filter((z) => NEIGHBORHOOD_TO_DESTINATION[z] === destination);
}

function destinationFromNeighborhood(value: string | null): string | null {
  if (!value) return null;
  const key = slugify(value).replace(/-/g, '');
  return NEIGHBORHOOD_TO_DESTINATION[key] ?? null;
}

// ── Tipos ─────────────────────────────────────────────────────────────────────

export type PhotoCredit = { url: string; author: string; license: string; source: string };

export type Place = {
  id: string;
  slug: string;
  /** Código corto de la ficha ("VM-H001"): va en el sid de cada clic y en el mensaje de WhatsApp. */
  refCode: string | null;
  name: string;
  category: Category;
  /** Slug del destino (lib/destinations.ts) o null si la zona no se reconoce. */
  destination: string | null;
  address: string | null;
  lat: number | null;
  lng: number | null;
  /** En español (o la descripción vieja si todavía no tiene). Para mostrarla usa placeDescription(). */
  description: string;
  descriptionEn: string;
  photos: string[];
  photoCredits: PhotoCredit[];
  rating: number;
  reviewCount: number;
  /** 0 gratis … 4 lujo. */
  priceRange: number;
  phone: string | null;
  website: string | null;
  instagram: string | null;
  tags: string[];
  isPremium: boolean;
  isFeatured: boolean;
  openHours: string | null;
  isLgbtFriendly: boolean;
  facebook: string | null;
  /** Tours y yates: quién lo opera. */
  operator: string | null;
  /** Corroborada en el navegador (plan de fichas): solo estas van a Google y a "Recomendados". */
  verified: boolean;
  verifiedAt: string | null;
  /** La página del lugar en cada plataforma de reserva (sin afiliado: lo pone /ir/). */
  links: Partial<Record<Platform, string>>;
};

export type EventItem = {
  id: string;
  slug: string;
  title: string;
  description: string;
  destination: string | null;
  address: string | null;
  start: string;
  end: string | null;
  /** null = no se sabe (la web no dice ni gratis ni con boleto). */
  isFree: boolean | null;
  ticketPrice: number | null;
  ticketUrl: string | null;
  photos: string[];
  organizer: string | null;
  isFeatured: boolean;
  recurrence: string | null;
  /** Textos en inglés (columnas `*_en`, dic 2026). Si faltan, la web usa los de español.
   *  title/description/recurrence son `*_es` o, si faltan, las columnas que lee la app. */
  titleEn: string | null;
  descriptionEn: string | null;
  recurrenceEn: string | null;
  /** Cuándo se comprobaron sus datos. */
  verifiedAt: string | null;
  /** Se repite (cada semana o cada temporada): la página de eventos los junta aparte. */
  isRecurring: boolean;
};

/** Título, descripción y periodicidad del evento en el idioma de la página. */
export function eventText(e: EventItem, lang: Lang = 'es'): { title: string; description: string; recurrence: string | null } {
  if (lang !== 'en') return { title: e.title, description: e.description, recurrence: e.recurrence };
  return { title: e.titleEn || e.title, description: e.descriptionEn || e.description, recurrence: e.recurrence ? e.recurrenceEn || e.recurrence : null };
}

type ListingRow = {
  id: string;
  slug?: string | null;
  ref_code?: string | null;
  name: string;
  category: string;
  neighborhood: string | null;
  address: string | null;
  latitude: number | string | null;
  longitude: number | string | null;
  description: string | null;
  photos: string[] | null;
  rating: number | string | null;
  review_count: number | null;
  price_range: number | null;
  phone: string | null;
  website: string | null;
  instagram: string | null;
  tags: string[] | null;
  is_premium: boolean | null;
  is_featured: boolean | null;
  is_open: boolean | null;
  open_hours: string | null;
  is_lgbt_friendly: boolean | null;
  description_es?: string | null;
  description_en?: string | null;
  photo_credits?: PhotoCredit[] | null;
  content_verified?: boolean | null;
  verified_at?: string | null;
  operator?: string | null;
  facebook?: string | null;
  listing_links?: { platform: string; url: string }[] | null;
};

type EventRow = {
  id: string;
  slug?: string | null;
  title: string;
  title_es?: string | null;
  title_en?: string | null;
  description_es?: string | null;
  description_en?: string | null;
  recurrence_label_es?: string | null;
  recurrence_label_en?: string | null;
  description: string | null;
  neighborhood: string | null;
  address: string | null;
  start_date: string | null;
  end_date: string | null;
  is_public: boolean | null;
  is_free: boolean | null;
  ticket_price: number | null;
  ticket_url: string | null;
  photos: string[] | null;
  organizer: string | null;
  is_featured: boolean | null;
  is_recurring: boolean | null;
  recurrence_label: string | null;
  verified_at?: string | null;
};

// ── Lectura ───────────────────────────────────────────────────────────────────

async function rest<T>(path: string): Promise<T[]> {
  return (await restOrNull<T>(path)) ?? [];
}

/** Como rest(), pero null si falla (para poder intentar otra consulta). */
async function restOrNull<T>(path: string): Promise<T[] | null> {
  if (!SUPABASE_KEY) return null;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
      next: { revalidate: REVALIDATE_SECONDS, tags: ['supabase'] },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.warn(`[datos] Supabase respondió ${res.status} en ${path.split('?')[0]}`);
      return null;
    }
    return (await res.json()) as T[];
  } catch (error) {
    console.warn(`[datos] Supabase no responde (${path.split('?')[0]}):`, (error as Error).message);
    return null;
  }
}

function num(value: number | string | null): number | null {
  if (value === null || value === '') return null;
  const n = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}

/** Slugs únicos: si dos lugares se llaman igual, el segundo lleva la zona y, si hace falta, el id.
 *  Si la fila ya trae `slug` (lugares: columna de la base desde dic 2026), se respeta. */
function withSlugs<T extends { id: string; slug?: string | null }>(rows: T[], base: (row: T) => string, extra: (row: T) => string): (T & { slug: string })[] {
  const used = new Set<string>(rows.flatMap((r) => (r.slug ? [r.slug] : [])));
  return rows.map((row) => {
    if (row.slug) return { ...row, slug: row.slug };
    let slug = slugify(base(row)) || row.id.slice(0, 8);
    if (used.has(slug)) slug = slugify(`${base(row)} ${extra(row)}`);
    if (used.has(slug)) slug = `${slug}-${row.id.slice(0, 6)}`;
    used.add(slug);
    return { ...row, slug };
  });
}

/** Todos los lugares abiertos, premium y destacados primero. Una sola lectura por render (`cache`). */
export const getPlaces = cache(loadPlaces);

async function loadPlaces(): Promise<Place[]> {
  // Con los enlaces de reserva de cada lugar; si la base aún no tiene listing_links, sin ellos.
  const query = 'is_open=eq.true&order=is_premium.desc,is_featured.desc,rating.desc&limit=1000';
  const rows = (await restOrNull<ListingRow>(`listings?select=*,listing_links(platform,url)&${query}`)) ?? (await rest<ListingRow>(`listings?select=*&${query}`));
  const sorted = [...rows].sort((a, b) => a.id.localeCompare(b.id)); // slugs estables aunque cambie el orden
  const slugged = withSlugs(sorted, (r) => r.name, (r) => r.neighborhood ?? '');
  const bySlug = new Map(slugged.map((r) => [r.id, r.slug]));
  return rows.flatMap((r) => {
    const category = categoryFromDb(r.category);
    if (!category) return [];
    return [
      {
        id: r.id,
        slug: bySlug.get(r.id)!,
        refCode: r.ref_code ?? null,
        name: r.name.trim(),
        category,
        destination: destinationFromNeighborhood(r.neighborhood),
        address: r.address,
        lat: num(r.latitude),
        lng: num(r.longitude),
        description: (r.description_es || r.description || '').trim(),
        descriptionEn: (r.description_en || r.description || '').trim(),
        photos: (r.photos ?? []).filter((p) => /^https?:\/\//.test(p)),
        photoCredits: Array.isArray(r.photo_credits) ? r.photo_credits.filter((c) => c && c.url && c.author) : [],
        rating: num(r.rating) ?? 0,
        reviewCount: r.review_count ?? 0,
        priceRange: r.price_range ?? 2,
        phone: r.phone,
        website: r.website,
        instagram: r.instagram,
        tags: r.tags ?? [],
        isPremium: !!r.is_premium,
        isFeatured: !!r.is_featured,
        openHours: r.open_hours,
        isLgbtFriendly: !!r.is_lgbt_friendly,
        facebook: r.facebook ?? null,
        operator: r.operator ?? null,
        verified: !!r.content_verified,
        verifiedAt: r.verified_at ?? null,
        links: Object.fromEntries((r.listing_links ?? []).filter((l) => (PLATFORMS as readonly string[]).includes(l.platform) && /^https:\/\//.test(l.url)).map((l) => [l.platform, l.url])),
      },
    ];
  });
}

/** La descripción en el idioma de la página. */
export function placeDescription(place: Place, lang: Lang = 'es'): string {
  return lang === 'en' ? place.descriptionEn : place.description;
}

export async function getPlace(slug: string): Promise<Place | undefined> {
  return (await getPlaces()).find((p) => p.slug === slug);
}

export async function getPlacesBy(filter: { category?: CategoryKey; destination?: string; destinations?: string[]; lgbt?: boolean; tag?: RegExp; limit?: number }): Promise<Place[]> {
  const all = await getPlaces();
  const out = all.filter(
    (p) =>
      (!filter.category || p.category.key === filter.category) &&
      (!filter.destination || p.destination === filter.destination) &&
      (!filter.destinations || (p.destination !== null && filter.destinations.includes(p.destination))) &&
      (!filter.lgbt || p.isLgbtFriendly) &&
      (!filter.tag || p.tags.some((t) => filter.tag!.test(t)) || filter.tag.test(p.description)),
  );
  return filter.limit ? out.slice(0, filter.limit) : out;
}

/** Eventos públicos que no han terminado, del más próximo al más lejano. */
export async function getEvents(limit?: number): Promise<EventItem[]> {
  const today = new Date().toISOString().slice(0, 10);
  const rows = await rest<EventRow>(`events?select=*&is_public=eq.true&or=(end_date.gte.${today},and(end_date.is.null,start_date.gte.${today}))&order=start_date.asc&limit=${limit ?? 200}`);
  const slugged = withSlugs(rows, (r) => r.title_es || r.title, (r) => (r.start_date ?? '').slice(0, 10));
  return slugged.flatMap((r) =>
    r.start_date
      ? [
          {
            id: r.id,
            slug: r.slug,
            title: (r.title_es || r.title).trim(),
            description: (r.description_es || r.description || '').trim(),
            destination: destinationFromNeighborhood(r.neighborhood),
            address: r.address,
            start: r.start_date,
            end: r.end_date,
            isFree: r.is_free,
            ticketPrice: r.ticket_price,
            ticketUrl: r.ticket_url,
            photos: (r.photos ?? []).filter((p) => /^https?:\/\//.test(p)),
            organizer: r.organizer,
            isFeatured: !!r.is_featured,
            recurrence: r.is_recurring ? r.recurrence_label_es || r.recurrence_label : null,
            titleEn: r.title_en?.trim() || null,
            descriptionEn: r.description_en?.trim() || null,
            recurrenceEn: r.is_recurring ? r.recurrence_label_en?.trim() || null : null,
            isRecurring: !!r.is_recurring,
            verifiedAt: r.verified_at ?? null,
          },
        ]
      : [],
  );
}

export function priceLabel(range: number, lang: Lang = 'es'): string {
  return range <= 0 ? (lang === 'en' ? 'Free' : 'Gratis') : '$'.repeat(Math.min(range, 4));
}

/** Nombre, singular y descripción de la categoría en el idioma pedido. */
export function catText(c: Category, lang: Lang = 'es'): { name: string; singular: string; blurb: string } {
  return lang === 'en' ? c.en : c;
}
