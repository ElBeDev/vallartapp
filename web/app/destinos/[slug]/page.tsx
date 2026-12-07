import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Check, Clock, Navigation } from 'lucide-react';
import { BookingWidget } from '@/components/BookingWidget';
import { DestinationCard, EventRow, PlaceGrid } from '@/components/Cards';
import { PlacesMap } from '@/components/PlacesMap';
import { PageHero, SectionTitle } from '@/components/PageHero';
import { HOTEL_DESTINATIONS } from '@/lib/afiliados';
import { CATEGORIES, getEvents, getPlacesBy } from '@/lib/data';
import { destinationBySlug, DESTINATIONS, REGIONS } from '@/lib/destinations';
import { EXPEDIA_BY_DESTINATION, LINKS, TOURS_BY_DESTINATION } from '@/lib/enlaces';
import { TourLinks } from '@/components/TourLinks';
import { SITE_URL } from '@/lib/site';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<'/destinos/[slug]'>): Promise<Metadata> {
  const d = destinationBySlug((await params).slug);
  if (!d) return {};
  return {
    title: `${d.name}: qué hacer, dónde dormir y cómo llegar`,
    description: d.tagline,
    alternates: { canonical: `/destinos/${d.slug}` },
    openGraph: { images: [`/fotos/${d.photo}.jpg`] },
  };
}

// Qué texto mandar a Booking según el destino (los de la costa sur sin hoteles propios buscan en Puerto Vallarta).
function hotelSearchFor(name: string): string {
  const match = HOTEL_DESTINATIONS.find((h) => name.includes(h.label) || h.label.includes(name));
  return match?.value ?? 'Puerto Vallarta';
}

export default async function DestinationPage({ params }: PageProps<'/destinos/[slug]'>) {
  const d = destinationBySlug((await params).slug);
  if (!d) notFound();
  const region = REGIONS.find((r) => r.key === d.region)!;
  const [places, events] = await Promise.all([getPlacesBy({ destination: d.slug }), getEvents()]);
  const localEvents = events.filter((e) => e.destination === d.slug).slice(0, 4);
  const byCategory = CATEGORIES.map((c) => ({ c, items: places.filter((p) => p.category.key === c.key).slice(0, 8) })).filter((g) => g.items.length > 0);
  const nearby = DESTINATIONS.filter((x) => x.region === d.region && x.slug !== d.slug).slice(0, 4);
  const mapPoints = places.filter((p) => p.lat && p.lng).map((p) => ({ id: p.id, name: p.name, href: `/lugar/${p.slug}`, subtitle: p.category.singular, lat: p.lat!, lng: p.lng!, image: p.photos[0] ?? null }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'TouristDestination',
            name: d.name,
            description: d.tagline,
            url: `${SITE_URL}/destinos/${d.slug}`,
            image: `${SITE_URL}/fotos/${d.photo}.jpg`,
            geo: { '@type': 'GeoCoordinates', latitude: d.lat, longitude: d.lng },
          }),
        }}
      />
      <PageHero photoKey={d.photo} kicker={region.name} title={d.name} lead={d.tagline} crumbs={[{ label: 'Destinos', href: '/destinos' }, { label: d.name, href: `/destinos/${d.slug}` }]}>
        <div className="mt-6 flex flex-wrap gap-2">
          {d.idealFor.map((t) => (
            <span key={t} className="rounded-full bg-white/15 px-3 py-1 text-sm backdrop-blur">
              {t}
            </span>
          ))}
        </div>
      </PageHero>

      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_380px]">
        <article>
          <div className="prose-vm">
            {d.intro.map((p) => (
              <p key={p.slice(0, 20)} className="!text-lg">
                {p}
              </p>
            ))}
          </div>
          <h2 className="mb-5 mt-12 text-3xl font-extrabold">Qué hacer</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {d.highlights.map((h) => (
              <li key={h} className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-linea">
                <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-selva" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </article>
        <aside className="space-y-5">
          <div className="rounded-[var(--radius-xl2)] bg-noche p-6 text-white">
            <p className="flex items-center gap-2 font-display text-lg font-bold">
              <Navigation aria-hidden className="h-5 w-5 text-mango" /> Cómo llegar
            </p>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-white/80">{d.howToGet}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-mango">
              <Clock aria-hidden className="h-4 w-4" /> {d.distance}
            </p>
          </div>
          <div>
            <p className="mb-3 font-display text-lg font-bold">Hoteles en {d.name}</p>
            <BookingWidget compact defaultDestination={hotelSearchFor(d.name)} src={`destino-${d.slug}`} />
            {d.region !== 'sierra' && (
              <a
                href={`/ir/x/${EXPEDIA_BY_DESTINATION[d.slug] ?? 'expedia-pv'}?src=destino-${d.slug}`}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="mt-3 block text-center text-sm font-bold text-noche underline-offset-2 hover:underline"
              >
                O compara {LINKS[EXPEDIA_BY_DESTINATION[d.slug] ?? 'expedia-pv'].label.replace(/^Hoteles/, 'hoteles')} en Expedia
              </a>
            )}
          </div>
        </aside>
      </div>

      {(TOURS_BY_DESTINATION[d.slug] ?? []).length > 0 && (
        <div className="wrap mb-16">
          <TourLinks
            keys={TOURS_BY_DESTINATION[d.slug]}
            src={`destino-${d.slug}`}
            title={d.region === 'sierra' && d.slug !== 'san-sebastian-del-oeste' ? 'Llega a tu ritmo' : `Tours a ${d.name}`}
            lead={d.region === 'sierra' && d.slug !== 'san-sebastian-del-oeste' ? 'A la sierra se llega mejor en auto: compara rentas desde el aeropuerto.' : 'Reserva en línea, en español, con operadores de la bahía.'}
          />
        </div>
      )}

      {byCategory.length > 0 ? (
        <div className="wrap space-y-16">
          {byCategory.map(({ c, items }) => (
            <section key={c.key}>
              <SectionTitle
                title={`${c.name} en ${d.name}`}
                action={
                  <Link href={`/que-hacer/${c.key}`} className="font-bold text-mango-2">
                    Ver todos
                  </Link>
                }
              />
              <PlaceGrid places={items} />
            </section>
          ))}
        </div>
      ) : null}

      {mapPoints.length > 0 && (
        <section className="wrap mt-16">
          <SectionTitle title="En el mapa" />
          <PlacesMap points={mapPoints} center={[d.lng, d.lat]} className="h-[460px]" />
        </section>
      )}

      {localEvents.length > 0 && (
        <section className="wrap mt-16">
          <SectionTitle title={`Eventos en ${d.name}`} />
          <div className="grid gap-4 md:grid-cols-2">
            {localEvents.map((e) => (
              <EventRow key={e.id} event={e} />
            ))}
          </div>
        </section>
      )}

      {nearby.length > 0 && (
        <section className="wrap mt-20">
          <SectionTitle title={`Más en ${region.name}`} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {nearby.map((n) => (
              <DestinationCard key={n.slug} d={n} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
