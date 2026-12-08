import Link from 'next/link';
import { MapPin, Ticket } from 'lucide-react';
import { SectionTitle } from '@/components/PageHero';
import type { Place } from '@/lib/data';
import { PLATFORM_LABELS, type Platform } from '@/lib/afiliados';
import { destinationBySlug } from '@/lib/destinations';
import { href, type Lang } from '@/lib/i18n';

// "Dónde dormir cerca" (igual que StayNearby de Tequis): hoteles corroborados (content_verified) con su
// página en una plataforma de reserva, del más cercano al más lejano, con su botón de reserva por /ir/.
// Va en fichas que traen visitas y no venden hospedaje (tours, playas, yates, spas, compras). **Nunca**
// en bares ni restaurantes: Booking prohíbe su anuncio junto a contenido de alcohol.

const HOTEL_PLATFORMS: Platform[] = ['booking', 'expedia', 'hotelscom', 'vrbo'];

/** Categorías cuya ficha puede llevar el bloque. */
export const STAY_NEARBY_CATEGORIES = ['tours', 'yates', 'playas', 'spas', 'compras'];

function km(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const r = (d: number) => (d * Math.PI) / 180;
  const h = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

function firstPlatform(p: Place): Platform | undefined {
  return HOTEL_PLATFORMS.find((k) => p.links[k]);
}

/** Hoteles corroborados con plataforma, del más cercano a `at` (máximo 25 km) al más lejano. */
export function staysNear(places: Place[], at: { lat: number; lng: number } | null, exclude?: string, limit = 4): Place[] {
  if (!at) return [];
  return places
    .filter((p) => p.category.key === 'hoteles' && p.verified && firstPlatform(p) && p.id !== exclude && p.lat != null && p.lng != null)
    .map((p) => ({ p, d: km(at, { lat: p.lat!, lng: p.lng! }) }))
    .filter((x) => x.d <= 25)
    .sort((a, b) => a.d - b.d)
    .slice(0, limit)
    .map((x) => x.p);
}

export function StayNearby({ stays, src, lang }: { stays: Place[]; src: string; lang: Lang }) {
  if (stays.length === 0) return null;
  const en = lang === 'en';
  return (
    <section className="wrap mb-16">
      <SectionTitle
        title={en ? 'Where to stay nearby' : 'Dónde dormir cerca'}
        lead={en ? 'Hotels we have checked, closest first.' : 'Hoteles que ya revisamos, del más cercano al más lejano.'}
      />
      <ul className="grid gap-4 sm:grid-cols-2">
        {stays.map((p) => {
          const platform = firstPlatform(p)!;
          const dest = p.destination ? destinationBySlug(p.destination, lang) : undefined;
          return (
            <li key={p.id} className="flex items-center justify-between gap-4 rounded-2xl bg-white p-4 ring-1 ring-linea">
              <span className="min-w-0">
                <Link href={href(lang, `/lugar/${p.slug}`)} className="block font-display font-bold leading-snug hover:underline">
                  {p.name}
                </Link>
                {dest && (
                  <span className="mt-1 flex items-center gap-1 text-xs text-tinta">
                    <MapPin aria-hidden className="h-3.5 w-3.5" /> {dest.name}
                  </span>
                )}
              </span>
              {/* Sin noreferrer: las redes de afiliados revisan el origen del clic. */}
              <a href={`/ir/${p.slug}/${platform}?src=${encodeURIComponent(src)}${en ? '&lang=en' : ''}`} target="_blank" rel="sponsored nofollow noopener" className="btn-ghost shrink-0 text-sm text-noche">
                <Ticket aria-hidden className="h-4 w-4" /> {PLATFORM_LABELS[platform]}
              </a>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-tinta">{en ? 'Affiliate links: if you book, we earn a commission at no extra cost to you.' : 'Enlaces de afiliado: si reservas, recibimos una comisión sin costo extra para ti.'}</p>
    </section>
  );
}
