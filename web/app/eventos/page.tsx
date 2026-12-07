import type { Metadata } from 'next';
import Link from 'next/link';
import { EventRow } from '@/components/Cards';
import { PageHero } from '@/components/PageHero';
import { getEvents } from '@/lib/data';
import { formatDate } from '@/lib/text';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal

export const metadata: Metadata = {
  title: 'Eventos en Puerto Vallarta y la Riviera Nayarit',
  description: 'Conciertos, festivales, mercados, fiestas y todo lo que pasa esta semana en la Bahía de Banderas.',
  alternates: { canonical: '/eventos' },
};

export default async function EventsPage() {
  const events = await getEvents();
  // Agrupa por mes.
  const groups = new Map<string, typeof events>();
  for (const e of events) {
    const key = formatDate(e.start, { month: 'long', year: 'numeric' });
    groups.set(key, [...(groups.get(key) ?? []), e]);
  }
  return (
    <>
      <PageHero photoKey="malecon-atardecer" kicker="Eventos" title="Qué pasa en la bahía" lead="El mismo calendario que la app, actualizado desde el panel." crumbs={[{ label: 'Eventos', href: '/eventos' }]} />
      <div className="wrap py-16">
        {events.length === 0 ? (
          <div className="rounded-[var(--radius-xl2)] bg-white p-8 ring-1 ring-linea">
            <p className="font-display text-xl font-bold">Pronto publicaremos los próximos eventos.</p>
            <p className="mt-2 text-tinta">
              Mientras, revisa las <Link href="/guias" className="font-bold underline">guías</Link> o descarga <Link href="/app" className="font-bold underline">la app</Link> para recibir avisos.
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {[...groups].map(([month, list]) => (
              <section key={month}>
                <h2 className="mb-5 text-2xl font-extrabold first-letter:uppercase">{month}</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {list.map((e) => (
                    <EventRow key={e.id} event={e} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
