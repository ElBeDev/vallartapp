import type { MetadataRoute } from 'next';
import { ARTICLES } from '@/lib/articles';
import { CATEGORIES, getEvents, getPlaces } from '@/lib/data';
import { DESTINATIONS } from '@/lib/destinations';
import { eventDetail } from '@/lib/eventos-detalle';
import { href } from '@/lib/i18n';
import { photo } from '@/lib/photos';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

// Cada página va dos veces (español sin prefijo y la versión /en con rutas en inglés), y cada una
// declara la otra como alternativa (hreflang) para que Google muestre la del idioma de quien busca.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [places, events] = await Promise.all([getPlaces(), getEvents()]);
  const paths = [
    '/',
    '/destinos',
    '/que-hacer',
    '/guias',
    '/rutas',
    '/planea',
    '/eventos',
    '/mapa',
    '/app',
    '/para-negocios',
    ...DESTINATIONS.map((d) => `/destinos/${d.slug}`),
    ...CATEGORIES.map((c) => `/que-hacer/${c.key}`),
    ...ARTICLES.map((a) => `/${a.section}/${a.slug}`),
    // Solo fichas corroboradas: las demás llevan noindex (plan de fichas).
    ...places.filter((p) => p.verified).map((p) => `/lugar/${p.slug}`),
    ...events.map((e) => `/eventos/${e.slug}`),
  ];
  // Cuándo se revisó de verdad cada página. Bing y Google lo usan para decidir qué volver a leer; sin fecha cierta, no se pone.
  const revised = new Map<string, string>();
  for (const p of places) if (p.verified && p.verifiedAt) revised.set(`/lugar/${p.slug}`, p.verifiedAt);
  for (const e of events) {
    const d = eventDetail(e.slug, 'es')?.reviewed;
    if (d) revised.set(`/eventos/${e.slug}`, d);
  }
  // Fotos de cada página, para Google Imágenes: hasta 5 propias del lugar o evento, o la que abre el destino o la guía.
  const images = new Map<string, string[]>();
  const editorial = (key: Parameters<typeof photo>[0]) => [`${SITE_URL}${photo(key).src}`];
  for (const d of DESTINATIONS) images.set(`/destinos/${d.slug}`, editorial(d.photo));
  for (const a of ARTICLES) images.set(`/${a.section}/${a.slug}`, editorial(a.photo));
  for (const p of places) images.set(`/lugar/${p.slug}`, p.photos.slice(0, 5));
  for (const e of events) images.set(`/eventos/${e.slug}`, e.photos.slice(0, 5));
  // Next escribe las direcciones tal cual: un & suelto rompería el XML.
  const xml = (u: string) => u.replace(/&(?!amp;)/g, '&amp;');
  const url = (p: string) => `${SITE_URL}${p === '/' ? '' : p}`;
  return paths.flatMap((p) => {
    const languages = { 'es-MX': url(p), en: url(href('en', p)) };
    const lastModified = revised.get(p);
    const own = images.get(p);
    const extra = own?.length ? { images: own.map(xml) } : {};
    return [
      { url: url(p), lastModified, alternates: { languages }, ...extra },
      { url: url(href('en', p)), lastModified, alternates: { languages }, ...extra },
    ];
  });
}
