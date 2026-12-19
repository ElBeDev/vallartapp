// Lugares de la base que van al final de cada guía, ruta o página de "Planea". La misma selección sirve
// para la página (components/ArticleView.tsx) y para la app (lib/contenido.ts).
import type { Article } from './articles';
import { getPlacesBy, type Place } from './data';

export async function relatedPlaces(article: Article): Promise<Place[]> {
  const rel = article.related;
  if (!rel) return [];
  const groups = await Promise.all(
    (rel.categories ?? [undefined]).map((category) => getPlacesBy({ category, destinations: rel.destinations, lgbt: rel.lgbt, tag: rel.tag })),
  );
  return groups
    .flat()
    .filter((p, i, all) => all.findIndex((x) => x.id === p.id) === i)
    .slice(0, 8);
}
