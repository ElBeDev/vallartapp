import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BookingWidget } from '@/components/BookingWidget';
import { FilteredPlaces } from '@/components/FilteredPlaces';
import { PageHero } from '@/components/PageHero';
import { CATEGORIES, categoryByKey, getPlacesBy, type CategoryKey } from '@/lib/data';
import { DESTINATIONS } from '@/lib/destinations';
import { TOUR_CATALOGS } from '@/lib/enlaces';
import { TourLinks } from '@/components/TourLinks';
import type { PhotoKey } from '@/lib/photos';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal
export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ categoria: c.key }));
}

const HERO: Record<CategoryKey, PhotoKey> = {
  hoteles: 'nuevo-vallarta',
  restaurantes: 'pescado-zarandeado',
  tours: 'islas-marietas',
  yates: 'marina-vallarta',
  playas: 'mismaloya',
  bares: 'malecon-atardecer',
  spas: 'san-pancho',
  compras: 'sayulita-pueblo',
  'renta-de-autos': 'rio-ameca',
};

export async function generateMetadata({ params }: PageProps<'/que-hacer/[categoria]'>): Promise<Metadata> {
  const c = categoryByKey((await params).categoria);
  if (!c) return {};
  return { title: `${c.name} en Puerto Vallarta y la Riviera Nayarit`, description: c.blurb, alternates: { canonical: `/que-hacer/${c.key}` } };
}

export default async function CategoryPage({ params }: PageProps<'/que-hacer/[categoria]'>) {
  const c = categoryByKey((await params).categoria);
  if (!c) notFound();
  const places = await getPlacesBy({ category: c.key });

  return (
    <>
      <PageHero photoKey={HERO[c.key]} kicker="Qué hacer" title={`${c.name} en la bahía`} lead={c.blurb} crumbs={[{ label: 'Qué hacer', href: '/que-hacer' }, { label: c.name, href: `/que-hacer/${c.key}` }]} />
      <div className="wrap py-16">
        {c.key === 'hoteles' && (
          <div className="mb-14 grid items-center gap-8 rounded-[var(--radius-hero)] bg-noche p-8 text-white sm:p-12 lg:grid-cols-[1fr_420px]">
            <div>
              <h2 className="text-3xl font-extrabold sm:text-4xl">Compara precios por fecha</h2>
              <p className="mt-3 max-w-md text-white/80">Escoge el destino y tus fechas: te mostramos la disponibilidad de toda la zona.</p>
            </div>
            <BookingWidget compact src="que-hacer-hoteles" />
          </div>
        )}
        {c.key === 'tours' && (
          <div className="mb-14">
            <TourLinks keys={TOUR_CATALOGS} src="que-hacer-tours" title="Reserva en línea" lead="Los catálogos completos de tours en Puerto Vallarta y la Riviera Nayarit, con pago y cancelación en línea." />
          </div>
        )}
        <FilteredPlaces
          places={places}
          destinations={DESTINATIONS.map((d) => ({ slug: d.slug, name: d.name }))}
          empty="Estamos cargando los lugares de esta categoría. Mientras, explora los destinos o descarga la app."
        />
      </div>
    </>
  );
}
