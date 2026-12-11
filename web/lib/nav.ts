import { articlesIn } from './articles';
import { CATEGORIES, catText } from './data';
import { destinationsFor, regionsFor } from './destinations';
import { href, tr, type Lang } from './i18n';

export type NavLink = { label: string; href: string };
export type NavGroup = { title?: string; links: NavLink[] };
export type NavItem = { label: string; href: string; groups?: NavGroup[] };

/** Menú principal con los links ya en el idioma de la página. */
export function buildNav(lang: Lang): NavItem[] {
  const t = tr(lang);
  const h = (p: string) => href(lang, p);
  const destinations = destinationsFor(lang);
  return [
    {
      label: t('Destinos', 'Destinations'),
      href: h('/destinos'),
      groups: regionsFor(lang).map((r) => ({
        title: r.name,
        links: destinations.filter((d) => d.region === r.key).map((d) => ({ label: d.name, href: h(`/destinos/${d.slug}`) })),
      })),
    },
    {
      label: t('Qué hacer', 'Things to do'),
      href: h('/que-hacer'),
      groups: [{ links: CATEGORIES.map((c) => ({ label: catText(c, lang).name, href: h(`/que-hacer/${c.key}`) })) }],
    },
    {
      label: t('Rutas y guías', 'Routes & guides'),
      href: h('/guias'),
      groups: [
        {
          title: t('Rutas', 'Routes'),
          links: articlesIn('rutas', lang).map((a) => ({ label: a.title.replace(/^Qué hacer en Puerto Vallarta en /, 'Puerto Vallarta en '), href: h(`/rutas/${a.slug}`) })),
        },
        {
          title: t('Guías por perfil', 'Guides by traveler'),
          links: articlesIn('guias', lang)
            .filter((a) => a.kind === 'perfil')
            .map((a) => ({ label: a.kicker, href: h(`/guias/${a.slug}`) })),
        },
      ],
    },
    {
      label: t('Planea tu viaje', 'Plan your trip'),
      href: h('/planea'),
      groups: [
        {
          links: [
            { label: t('Cómo llegar', 'Getting there'), href: h('/planea/como-llegar') },
            { label: t('Del aeropuerto al hotel', 'Airport to hotel'), href: h('/planea/traslados') },
            { label: t('Cuándo ir y clima', 'When to go & weather'), href: h('/planea/cuando-ir') },
            { label: t('Cómo moverse', 'Getting around'), href: h('/planea/moverse') },
            { label: t('Consejos', 'Travel tips'), href: h('/planea/consejos') },
            { label: t('Súper, farmacias y emergencias', 'Groceries, pharmacies & emergencies'), href: h('/planea/supermercados-farmacias-y-emergencias') },
            { label: t('Dónde comer', 'Where to eat'), href: h('/guias/donde-comer-en-puerto-vallarta') },
            { label: t('Vida nocturna', 'Nightlife'), href: h('/guias/vida-nocturna-en-puerto-vallarta') },
            { label: t('Dónde hospedarse', 'Where to stay'), href: h('/guias/donde-hospedarse-en-puerto-vallarta') },
            { label: t('Temporada de ballenas', 'Whale season'), href: h('/guias/temporada-de-ballenas') },
          ],
        },
      ],
    },
    { label: t('Mapa', 'Map'), href: h('/mapa') },
  ];
}
