import type { MetadataRoute } from 'next';
import { ARTICLES } from '@/lib/articles';
import { CATEGORIES, getEvents, getPlaces } from '@/lib/data';
import { DESTINATIONS } from '@/lib/destinations';
import { href } from '@/lib/i18n';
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
  const url = (p: string) => `${SITE_URL}${p === '/' ? '' : p}`;
  return paths.flatMap((p) => {
    const languages = { 'es-MX': url(p), en: url(href('en', p)) };
    return [
      { url: url(p), alternates: { languages } },
      { url: url(href('en', p)), alternates: { languages } },
    ];
  });
}
