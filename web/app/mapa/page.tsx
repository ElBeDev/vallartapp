import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { PlacesMap, type MapPoint } from '@/components/PlacesMap';
import { getPlaces } from '@/lib/data';
import { DESTINATIONS } from '@/lib/destinations';
import { photo } from '@/lib/photos';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal

export const metadata: Metadata = {
  title: 'Mapa de Puerto Vallarta y la Riviera Nayarit',
  description: 'Todos los destinos y lugares de la guía en un mapa interactivo de la Bahía de Banderas.',
  alternates: { canonical: '/mapa' },
};

export default async function MapPage() {
  const places = await getPlaces();
  const points: MapPoint[] = [
    ...DESTINATIONS.map((d) => ({ id: d.slug, name: d.name, href: `/destinos/${d.slug}`, subtitle: d.tagline, lat: d.lat, lng: d.lng, image: photo(d.photo).src, big: true })),
    ...places
      .filter((p) => p.lat && p.lng)
      .map((p) => ({ id: p.id, name: p.name, href: `/lugar/${p.slug}`, subtitle: p.category.singular, lat: p.lat!, lng: p.lng!, image: p.photos[0] ?? null })),
  ];
  return (
    <>
      <PageHero photoKey="bahia-de-banderas" kicker="Mapa" title="La bahía en un mapa" lead={`${DESTINATIONS.length} destinos${places.length ? ` y ${places.length} lugares` : ''}, de Guayabitos a El Tuito. Los círculos grandes son destinos.`} crumbs={[{ label: 'Mapa', href: '/mapa' }]} />
      <div className="wrap py-12">
        <PlacesMap points={points} wheelZoom className="h-[78vh] min-h-[520px]" />
      </div>
    </>
  );
}
