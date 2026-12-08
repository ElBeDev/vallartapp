import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { PlacesMap, type MapPoint } from '@/components/PlacesMap';
import { catText, getPlaces } from '@/lib/data';
import { destinationsFor } from '@/lib/destinations';
import { alternates, href, langOf, tr } from '@/lib/i18n';
import { photo } from '@/lib/photos';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal

export async function generateMetadata({ params }: PageProps<'/[lang]/mapa'>): Promise<Metadata> {
  const lang = langOf(await params);
  const t = tr(lang);
  return {
    title: t('Mapa de Puerto Vallarta y la Riviera Nayarit', 'Map of Puerto Vallarta and the Riviera Nayarit'),
    description: t('Todos los destinos y lugares de la guía en un mapa interactivo de la Bahía de Banderas.', 'Every destination and place in the guide on an interactive map of Banderas Bay.'),
    alternates: alternates(lang, '/mapa'),
  };
}

export default async function MapPage({ params }: PageProps<'/[lang]/mapa'>) {
  const lang = langOf(await params);
  const t = tr(lang);
  const places = await getPlaces();
  const destinations = destinationsFor(lang);
  const points: MapPoint[] = [
    ...destinations.map((d) => ({ id: d.slug, name: d.name, href: href(lang, `/destinos/${d.slug}`), subtitle: d.tagline, lat: d.lat, lng: d.lng, image: photo(d.photo).src, big: true })),
    ...places
      .filter((p) => p.lat && p.lng)
      .map((p) => ({ id: p.id, name: p.name, href: href(lang, `/lugar/${p.slug}`), subtitle: catText(p.category, lang).singular, lat: p.lat!, lng: p.lng!, image: p.photos[0] ?? null })),
  ];
  const lead =
    lang === 'en'
      ? `${destinations.length} destinations${places.length ? ` and ${places.length} places` : ''}, from Guayabitos to El Tuito. The big circles are destinations.`
      : `${destinations.length} destinos${places.length ? ` y ${places.length} lugares` : ''}, de Guayabitos a El Tuito. Los círculos grandes son destinos.`;
  return (
    <>
      <PageHero lang={lang} photoKey="bahia-de-banderas" kicker={t('Mapa', 'Map')} title={t('La bahía en un mapa', 'The bay on a map')} lead={lead} crumbs={[{ label: t('Mapa', 'Map'), href: '/mapa' }]} />
      <div className="wrap py-12">
        <PlacesMap label={t('Mapa', 'Map')} points={points} wheelZoom className="h-[78vh] min-h-[520px]" />
      </div>
    </>
  );
}
