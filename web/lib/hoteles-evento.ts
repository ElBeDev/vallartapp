// Qué buscador de hoteles lleva la página de un evento. Booking prohíbe su anuncio junto a alcohol o fiesta, y en lo de
// bares tampoco va Expedia (docs/web/plan-temporada-alta.md, "Bares: solo Civitatis"). Plan: plan-botones-que-pagan.md.
import { eventText, type EventItem } from './data';
import { eventDetail } from './eventos-detalle';

const ALCOHOL = /\b(bar|bares|cantinas?|antros?|barra libre|open bar|vinos?|cerve\w*|mezcal\w*|raicilla|tequila\w*|coctel\w*|cóctel\w*|maridaje|cata de|pub crawl)\b/i;
const FIESTA = /\b(party|parties|fiesta electr\w*|dj|djs|music festival|festival de m[uú]sica)\b/i;
/** Se hacen en bares o en un beach club, aunque el texto no lo diga. */
const EN_BARES = ['beefdip', 'mantamar', 'peacock-gala'];

export function eventHotels(e: EventItem): 'booking' | 'expedia' | null {
  const detail = eventDetail(e.slug, 'es');
  const t = eventText(e, 'es');
  const text = [t.title, t.description, ...(detail?.faqs.flatMap((f) => [f.q, f.a]) ?? [])].join(' ');
  if (EN_BARES.some((s) => e.slug.startsWith(s)) || ALCOHOL.test(text)) return null;
  // `stay` es la revisión a mano: sin él, el evento es de fiesta.
  if (detail) return detail.stay ? 'booking' : 'expedia';
  return FIESTA.test(text) ? 'expedia' : 'booking';
}
