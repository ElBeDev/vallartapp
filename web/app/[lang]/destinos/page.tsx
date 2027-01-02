import type { Metadata } from 'next';
import { DestinationCard } from '@/components/Cards';
import { PageHero } from '@/components/PageHero';
import { StayBanner } from '@/components/StayBanner';
import { Reveal } from '@/components/motion/Reveal';
import { destinationsIn, regionsFor } from '@/lib/destinations';
import { alternates, langOf, tr } from '@/lib/i18n';

export async function generateMetadata({ params }: PageProps<'/[lang]/destinos'>): Promise<Metadata> {
  const lang = langOf(await params);
  const t = tr(lang);
  return {
    title: t('Destinos de la Bahía de Banderas', 'Banderas Bay destinations'),
    description: t(
      'Puerto Vallarta, la Riviera Nayarit, las playas solo en lancha, las Islas Marietas y los Pueblos Mágicos de la sierra.',
      'Puerto Vallarta, the Riviera Nayarit, boat-access beaches, the Marieta Islands and the Pueblos Mágicos in the mountains.',
    ),
    alternates: alternates(lang, '/destinos'),
  };
}

export default async function DestinationsPage({ params }: PageProps<'/[lang]/destinos'>) {
  const lang = langOf(await params);
  const t = tr(lang);
  return (
    <>
      <PageHero
        lang={lang}
        photoKey="bahia-de-banderas"
        kicker={t('Destinos', 'Destinations')}
        title={t('Toda la bahía, de punta a punta', 'The whole bay, end to end')}
        lead={t(
          'Aquí el viaje empieza por escoger dónde quedarte. Del malecón a los pueblos de surf, de las playas sin carretera a la sierra.',
          'Here, the trip starts with choosing where to stay. From the Malecón to the surf towns, from beaches with no road to the mountains.',
        )}
        crumbs={[{ label: t('Destinos', 'Destinations'), href: '/destinos' }]}
      />
      <div className="wrap space-y-20 py-20">
        {regionsFor(lang).map((r) => (
          <section key={r.key} id={r.key}>
            <Reveal className="mb-8">
              <h2 className="text-3xl font-extrabold sm:text-4xl">{r.name}</h2>
              <p className="mt-2 max-w-xl text-tinta">{r.blurb}</p>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {destinationsIn(r.key, lang).map((d) => (
                <DestinationCard key={d.slug} d={d} lang={lang} />
              ))}
            </div>
          </section>
        ))}
        <StayBanner src="destinos" lang={lang} />
      </div>
    </>
  );
}
