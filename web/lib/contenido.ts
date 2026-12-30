// El contenido editorial de la web en un solo JSON por idioma, para la app (/contenido/v1/es.json y
// en.json). Así una guía se escribe una vez y sale en los dos lados. Plan: docs/app-ios/plan-1.2.md.
//
// Regla: dentro de v1 solo se AGREGAN campos. Quitar o cambiar uno rompe las apps ya instaladas; eso es v2.
// Las URLs de las plataformas no van aquí: la app sale siempre por /ir/x/<clave>.
import { HOTEL_DESTINATIONS, hotelSearchFor } from './afiliados';
import { ARTICLES, articlesAbout, articlesIn, climateFor, FEATURED_GUIDES, type Article } from './articles';
import { getPlaces, zonesOf } from './data';
import { destinationsFor, DESTINATIONS, regionsFor, TOP_DESTINATIONS } from './destinations';
import { destinationSeo } from './destination-faqs';
import { EXPEDIA_BY_DESTINATION, LINKS, LINKS_BY_ARTICLE, OUT_LABELS, outLink, TOUR_CATALOGS, TOURS_BY_DESTINATION } from './enlaces';
import { href, tr, type Lang } from './i18n';
import { photo, PHOTOS, type PhotoKey } from './photos';
import { relatedPlaces } from './relacionados';
import { SITE_URL } from './site';

export async function appContent(lang: Lang) {
  const t = tr(lang);
  const url = (path: string) => `${SITE_URL}${href(lang, path)}`;
  const openSlugs = new Set((await getPlaces()).map((p) => p.slug));
  // Si la API no respondió no se sabe cuáles siguen abiertos: se dejan todos con enlace.
  const isOpen = (slug: string) => openSlugs.size === 0 || openSlugs.has(slug);

  // Solo las claves que existen en este idioma (hay tours sin página en inglés).
  const inLang = (keys: string[] = []) => keys.filter((k) => outLink(k, lang));

  const article = async (a: Article) => ({
    slug: a.slug,
    section: a.section,
    kind: a.kind ?? null,
    kicker: a.kicker,
    title: a.title,
    description: a.description,
    photo: a.photo,
    url: url(`/${a.section}/${a.slug}`),
    blocks: a.blocks.map((b) => ({ ...b, places: b.places?.map((p) => ({ ...p, open: isOpen(p.slug) })) })),
    stops: a.stops ?? [],
    /** Enlaces internos con la ruta en español: la app abre su propia pantalla. */
    links: (a.links ?? []).map((l) => ({ label: l.label, path: l.href, url: url(l.href) })),
    booking: a.booking ?? false,
    faqs: a.faqs ?? [],
    climate: a.slug === 'cuando-ir',
    outLinks: inLang(LINKS_BY_ARTICLE[a.slug]),
    relatedTitle: a.related?.title ?? null,
    relatedPlaces: (await relatedPlaces(ARTICLES.find((x) => x.slug === a.slug) ?? a)).map((p) => p.slug),
  });

  return {
    version: 1,
    lang,
    regions: regionsFor(lang),
    topDestinations: TOP_DESTINATIONS,
    featuredGuides: FEATURED_GUIDES,
    destinations: destinationsFor(lang).map((d) => {
      const hotels = hotelSearchFor(d.slug, DESTINATIONS.find((x) => x.slug === d.slug)!.name);
      return {
        ...d,
        url: url(`/destinos/${d.slug}`),
        /** Valores de `neighborhood` de la base, en minúsculas y sin acentos. */
        zones: zonesOf(d.slug),
        faqs: destinationSeo(d.slug, lang)?.faqs ?? [],
        outLinks: inLang(TOURS_BY_DESTINATION[d.slug]),
        /** Comparador de hoteles en Expedia; la sierra no lleva. */
        expedia: d.region === 'sierra' ? null : (EXPEDIA_BY_DESTINATION[d.slug] ?? 'expedia-pv'),
        hotelSearch: hotels.value,
        hotelsNearby: hotels.nearby,
        guides: articlesAbout(d.slug, lang).map((a) => ({ section: a.section, slug: a.slug })),
      };
    }),
    articles: await Promise.all((['guias', 'rutas', 'planea'] as const).flatMap((s) => articlesIn(s, lang)).map(article)),
    links: Object.fromEntries(
      Object.keys(LINKS).flatMap((key) => {
        const l = outLink(key, lang);
        if (!l) return []; // sin versión en inglés: la app ignora las claves que no están
        const platform = OUT_LABELS[l.platform];
        return [[key, { platform: l.platform, kicker: l.kicker ?? platform, label: l.label, note: l.note ?? null, cta: l.cta ?? `${t('Ver en', 'See on')} ${platform}` }]];
      }),
    ),
    tourCatalogs: TOUR_CATALOGS,
    climate: climateFor(lang),
    hotelDestinations: HOTEL_DESTINATIONS,
    photos: Object.fromEntries(
      (Object.keys(PHOTOS) as PhotoKey[]).map((key) => {
        const p = photo(key, lang);
        return [key, { url: `${SITE_URL}${p.src}`, alt: p.alt, author: p.author, license: p.license, source: p.source }];
      }),
    ),
  };
}
