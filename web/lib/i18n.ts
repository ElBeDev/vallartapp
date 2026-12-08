// Idiomas del sitio (mismo esquema que Tequis Mágico). El español va sin prefijo (las URLs de
// siempre); el inglés vive en /en con rutas en inglés (/en/things-to-do/hotels). Las carpetas de
// app/[lang] usan los nombres en español: proxy.ts traduce la URL visible en inglés a la interna
// antes de renderizar, y todos los links del sitio pasan por `href()` para salir en el idioma de la página.

import { ARTICLE_SLUGS_EN, CATEGORY_SLUGS_EN } from './en/slugs';

export type Lang = 'es' | 'en';
export const LANGS: Lang[] = ['es', 'en'];
export const isLang = (v: string): v is Lang => v === 'es' || v === 'en';
export const LOCALE: Record<Lang, string> = { es: 'es-MX', en: 'en-US' };

// Primer segmento de la ruta y, para algunos, el segundo.
const FIRST: Record<string, string> = {
  destinos: 'destinations',
  'que-hacer': 'things-to-do',
  lugar: 'place',
  eventos: 'events',
  guias: 'guides',
  rutas: 'routes',
  planea: 'plan-your-trip',
  mapa: 'map',
  'para-negocios': 'for-businesses',
  app: 'app',
  creditos: 'credits',
  privacidad: 'privacy',
};
const SECOND: Record<string, Record<string, string>> = { ...ARTICLE_SLUGS_EN, 'que-hacer': CATEGORY_SLUGS_EN };

const invert = (m: Record<string, string>) => Object.fromEntries(Object.entries(m).map(([k, v]) => [v, k]));
const FIRST_ES = invert(FIRST);
const SECOND_ES: Record<string, Record<string, string>> = Object.fromEntries(Object.entries(SECOND).map(([k, m]) => [k, invert(m)]));

function splitPath(path: string): [string, string] {
  const i = path.search(/[?#]/);
  return i === -1 ? [path, ''] : [path.slice(0, i), path.slice(i)];
}

/** Ruta en español del sitio (`/que-hacer/hoteles?d=x#y`) → la misma en el idioma pedido. */
export function href(lang: Lang, esPath: string): string {
  if (lang === 'es' || !esPath.startsWith('/') || esPath.startsWith('/ir/') || esPath.startsWith('/reservar')) return esPath;
  const [path, rest] = splitPath(esPath);
  const segs = path.split('/').filter(Boolean);
  if (segs.length === 0) return `/en${rest}`;
  const [a, b, ...tail] = segs;
  const out = [FIRST[a] ?? a];
  if (b !== undefined) out.push(SECOND[a]?.[b] ?? b);
  return `/en/${[...out, ...tail].join('/')}${rest}`;
}

/** Ruta visible en inglés sin el `/en` (`/things-to-do/hotels`) → ruta interna en español. */
export function enToEs(enPath: string): string {
  const segs = enPath.split('/').filter(Boolean);
  if (segs.length === 0) return '/';
  const [a, b, ...tail] = segs;
  const first = FIRST_ES[a] ?? a;
  const out = [first];
  if (b !== undefined) out.push(SECOND_ES[first]?.[b] ?? b);
  return `/${[...out, ...tail].join('/')}`;
}

/**
 * La URL que ve la persona. Las páginas en español se generan como `/es/...` y proxy.ts las
 * reescribe, así que `usePathname()` devuelve `/es/destinos` en una página que se ve como `/destinos`.
 */
export function visiblePath(pathname: string): string {
  if (pathname === '/es') return '/';
  return pathname.startsWith('/es/') ? pathname.slice(3) : pathname;
}

/** La misma página en el otro idioma, a partir de la URL visible (para el botón ES/EN). */
export function otherLangPath(pathname: string): { lang: Lang; path: string } {
  const p = visiblePath(pathname);
  if (p === '/en' || p.startsWith('/en/')) return { lang: 'es', path: enToEs(p.slice(3)) };
  return { lang: 'en', path: href('en', p) };
}

/** Para `alternates` en los metadatos: la canónica del idioma de la página y las dos versiones. */
export function alternates(lang: Lang, esPath: string) {
  return {
    canonical: href(lang, esPath),
    languages: { 'es-MX': esPath, en: href('en', esPath), 'x-default': esPath },
  };
}

/** El idioma de los `params` de una página (ya validado por el layout; 'es' por si acaso). */
export function langOf(params: { lang: string }): Lang {
  return isLang(params.lang) ? params.lang : 'es';
}

/** Texto según el idioma: `const t = tr(lang); t('Hola', 'Hello')`. */
export function tr(lang: Lang) {
  return <T,>(es: T, en: T): T => (lang === 'en' ? en : es);
}
