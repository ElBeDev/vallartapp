import type { Metadata } from 'next';
import { DestinationCard } from '@/components/Cards';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/motion/Reveal';
import { destinationsIn, REGIONS } from '@/lib/destinations';

export const metadata: Metadata = {
  title: 'Destinos de la Bahía de Banderas',
  description: 'Puerto Vallarta, la Riviera Nayarit, las playas solo en lancha, las Islas Marietas y los Pueblos Mágicos de la sierra.',
  alternates: { canonical: '/destinos' },
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        photoKey="bahia-de-banderas"
        kicker="Destinos"
        title="Toda la bahía, de punta a punta"
        lead="Aquí el viaje empieza por escoger dónde quedarte. Del malecón a los pueblos de surf, de las playas sin carretera a la sierra."
        crumbs={[{ label: 'Destinos', href: '/destinos' }]}
      />
      <div className="wrap space-y-20 py-20">
        {REGIONS.map((r) => (
          <section key={r.key} id={r.key}>
            <Reveal className="mb-8">
              <h2 className="text-3xl font-extrabold sm:text-4xl">{r.name}</h2>
              <p className="mt-2 max-w-xl text-tinta">{r.blurb}</p>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {destinationsIn(r.key).map((d) => (
                <DestinationCard key={d.slug} d={d} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
