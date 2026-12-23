import type { Metadata } from 'next';
import Link from 'next/link';
import { EventRow } from '@/components/Cards';
import { PageHero } from '@/components/PageHero';
import { getEvents } from '@/lib/data';
import { alternates, href, langOf, tr } from '@/lib/i18n';
import { formatDate } from '@/lib/text';
import { TourLinks } from '@/components/TourLinks';
import { linksForEvent } from '@/lib/enlaces';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal

export async function generateMetadata({ params }: PageProps<'/[lang]/eventos'>): Promise<Metadata> {
  const lang = langOf(await params);
  const t = tr(lang);
  return {
    title: t('Eventos en Puerto Vallarta y la Riviera Nayarit', 'Events in Puerto Vallarta and the Riviera Nayarit'),
    description: t(
      'Conciertos, festivales, mercados, fiestas y todo lo que pasa esta semana en la Bahía de Banderas.',
      'Concerts, festivals, markets, fiestas and everything happening this week around Banderas Bay.',
    ),
    alternates: alternates(lang, '/eventos'),
  };
}

export default async function EventsPage({ params }: PageProps<'/[lang]/eventos'>) {
  const lang = langOf(await params);
  const t = tr(lang);
  const all = await getEvents();
  // Los que se repiten (cada semana, cada temporada) van aparte; los de fecha, agrupados por mes.
  const recurring = all.filter((e) => e.isRecurring);
  const events = all.filter((e) => !e.isRecurring);
  const groups = new Map<string, typeof events>();
  for (const e of events) {
    const key = formatDate(e.start, { month: 'long', year: 'numeric' }, lang);
    groups.set(key, [...(groups.get(key) ?? []), e]);
  }
  return (
    <>
      <PageHero lang={lang} photoKey="malecon-atardecer" kicker={t('Eventos', 'Events')} title={t('Qué pasa en la bahía', 'What’s on around the bay')} lead={t('El mismo calendario que la app, actualizado desde el panel.', 'The same calendar as the app, always up to date.')} crumbs={[{ label: t('Eventos', 'Events'), href: '/eventos' }]} />
      <div className="wrap py-16">
        {all.length === 0 ? (
          <div className="rounded-[var(--radius-xl2)] bg-white p-8 ring-1 ring-linea">
            <p className="font-display text-xl font-bold">{t('Pronto publicaremos los próximos eventos.', 'Upcoming events are coming soon.')}</p>
            <p className="mt-2 text-tinta">
              {t('Mientras, revisa las', 'Meanwhile, check out the')}{' '}
              <Link href={href(lang, '/guias')} className="font-bold underline">
                {t('guías', 'guides')}
              </Link>{' '}
              {t('o descarga', 'or get')}{' '}
              <Link href={href(lang, '/app')} className="font-bold underline">
                {t('la app', 'the app')}
              </Link>{' '}
              {t('para recibir avisos.', 'for alerts.')}
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {[...groups].map(([month, list]) => (
              <section key={month}>
                <h2 className="mb-5 text-2xl font-extrabold first-letter:uppercase">{month}</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {list.map((e) => (
                    <EventRow key={e.id} event={e} lang={lang} />
                  ))}
                </div>
              </section>
            ))}
            {recurring.length > 0 && (
              <section>
                <h2 className="mb-2 text-2xl font-extrabold">{t('Cada semana y cada temporada', 'Every week and every season')}</h2>
                <p className="mb-5 text-tinta">{t('Mercados, recorridos de arte y lo que se repite mientras dura la temporada.', 'Markets, art walks and the things that repeat all season long.')}</p>
                <div className="grid gap-4 md:grid-cols-2">
                  {recurring.map((e) => (
                    <EventRow key={e.id} event={e} lang={lang} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
        <div className="mt-16">
          <TourLinks lang={lang} keys={linksForEvent(null)} src="eventos" title={t('Completa tu viaje', 'Round out your trip')} lead={t('Tours para los días que no hay evento.', 'Tours for the days without an event.')} />
        </div>
      </div>
    </>
  );
}
