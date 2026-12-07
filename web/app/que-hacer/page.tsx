import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { CATEGORIES, getPlaces, type CategoryKey } from '@/lib/data';
import type { PhotoKey } from '@/lib/photos';
import { PhotoCard } from '@/components/Cards';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal

export const metadata: Metadata = {
  title: 'Qué hacer en Puerto Vallarta y la Riviera Nayarit',
  description: 'Hoteles, restaurantes, tours, yates, playas, bares, spas y compras en toda la Bahía de Banderas.',
  alternates: { canonical: '/que-hacer' },
};

const CATEGORY_PHOTO: Record<CategoryKey, PhotoKey> = {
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

export default async function ThingsToDoPage() {
  const places = await getPlaces();
  const count = (key: CategoryKey) => places.filter((p) => p.category.key === key).length;
  return (
    <>
      <PageHero photoKey="malecon-palmeras" kicker="Qué hacer" title="Escoge tu plan" lead="Todo lo que hay en la bahía, de la lancha a la cena." crumbs={[{ label: 'Qué hacer', href: '/que-hacer' }]} />
      <div className="wrap grid gap-6 py-20 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((c) => (
          <div key={c.key} className="flex flex-col overflow-hidden rounded-[var(--radius-xl2)] bg-white ring-1 ring-linea">
            <PhotoCard href={`/que-hacer/${c.key}`} photoKey={CATEGORY_PHOTO[c.key]} title={c.name} className="aspect-[16/10] rounded-none" sizes="(min-width: 1024px) 33vw, 100vw" />
            <div className="flex flex-1 flex-col p-5">
              <p className="text-tinta">{c.blurb}</p>
              <Link href={`/que-hacer/${c.key}`} className="mt-4 inline-flex items-center gap-2 font-bold">
                {count(c.key) > 0 ? `Ver ${count(c.key)} lugares` : 'Ver'} <ArrowRight className="h-4 w-4 text-mango" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
