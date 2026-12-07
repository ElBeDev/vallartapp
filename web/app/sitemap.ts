import type { MetadataRoute } from 'next';
import { ARTICLES } from '@/lib/articles';
import { CATEGORIES, getEvents, getPlaces } from '@/lib/data';
import { DESTINATIONS } from '@/lib/destinations';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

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
    ...places.map((p) => `/lugar/${p.slug}`),
    ...events.map((e) => `/eventos/${e.slug}`),
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p === '/' ? '' : p}` }));
}
