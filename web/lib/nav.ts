import { articlesIn } from './articles';
import { CATEGORIES } from './data';
import { DESTINATIONS, REGIONS } from './destinations';

export type NavLink = { label: string; href: string };
export type NavGroup = { title?: string; links: NavLink[] };
export type NavItem = { label: string; href: string; groups?: NavGroup[] };

export const NAV: NavItem[] = [
  {
    label: 'Destinos',
    href: '/destinos',
    groups: REGIONS.map((r) => ({
      title: r.name,
      links: DESTINATIONS.filter((d) => d.region === r.key).map((d) => ({ label: d.name, href: `/destinos/${d.slug}` })),
    })),
  },
  {
    label: 'Qué hacer',
    href: '/que-hacer',
    groups: [{ links: CATEGORIES.map((c) => ({ label: c.name, href: `/que-hacer/${c.key}` })) }],
  },
  {
    label: 'Rutas y guías',
    href: '/guias',
    groups: [
      { title: 'Rutas', links: articlesIn('rutas').map((a) => ({ label: a.title.replace(/^Qué hacer en Puerto Vallarta en /, 'Puerto Vallarta en '), href: `/rutas/${a.slug}` })) },
      { title: 'Guías por perfil', links: articlesIn('guias').filter((a) => a.kind === 'perfil').map((a) => ({ label: a.kicker, href: `/guias/${a.slug}` })) },
    ],
  },
  {
    label: 'Planea tu viaje',
    href: '/planea',
    groups: [
      {
        links: [
          { label: 'Cómo llegar', href: '/planea/como-llegar' },
          { label: 'Del aeropuerto al hotel', href: '/planea/traslados' },
          { label: 'Cuándo ir y clima', href: '/planea/cuando-ir' },
          { label: 'Cómo moverse', href: '/planea/moverse' },
          { label: 'Consejos', href: '/planea/consejos' },
          { label: 'Dónde hospedarse', href: '/guias/donde-hospedarse-en-puerto-vallarta' },
          { label: 'Temporada de ballenas', href: '/guias/temporada-de-ballenas' },
        ],
      },
    ],
  },
  { label: 'Mapa', href: '/mapa' },
];
