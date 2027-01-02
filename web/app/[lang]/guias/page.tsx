import type { Metadata } from 'next';
import { ArticleGrid } from '@/components/ArticleIndex';
import { PageHero, SectionTitle } from '@/components/PageHero';
import { TourLinks } from '@/components/TourLinks';
import { articlesIn } from '@/lib/articles';
import { LINKS_BY_INDEX } from '@/lib/enlaces';
import { alternates, langOf, tr } from '@/lib/i18n';

export async function generateMetadata({ params }: PageProps<'/[lang]/guias'>): Promise<Metadata> {
  const lang = langOf(await params);
  const t = tr(lang);
  return {
    title: t('Guías de viaje de Puerto Vallarta y la Riviera Nayarit', 'Puerto Vallarta and Riviera Nayarit travel guides'),
    description: t(
      'Guías prácticas en español: Islas Marietas, ballenas, dónde hospedarse, Yelapa, playas y viajes en pareja, con niños o con poco presupuesto.',
      'Practical guides: the Marieta Islands, whales, where to stay, Yelapa, beaches, and trips for couples, families or travelers on a budget.',
    ),
    alternates: alternates(lang, '/guias'),
  };
}

export default async function GuidesPage({ params }: PageProps<'/[lang]/guias'>) {
  const lang = langOf(await params);
  const t = tr(lang);
  const guides = articlesIn('guias', lang);
  return (
    <>
      <PageHero
        lang={lang}
        photoKey="islas-marietas"
        kicker={t('Guías', 'Guides')}
        title={t('Guías para viajar mejor', 'Guides for a better trip')}
        lead={t('Lo que hay que saber antes de reservar, escrito para viajeros de verdad.', 'What to know before you book, written for real travelers.')}
        crumbs={[{ label: t('Guías', 'Guides'), href: '/guias' }]}
      />
      <div className="wrap space-y-20 py-20">
        <section>
          <SectionTitle title={t('Antes de reservar', 'Before you book')} />
          <ArticleGrid lang={lang} articles={guides.filter((a) => a.kind === 'articulo')} />
        </section>
        <section>
          <SectionTitle title={t('Según con quién viajas', 'By who you’re traveling with')} />
          <ArticleGrid lang={lang} articles={guides.filter((a) => a.kind === 'perfil')} />
        </section>
        <section>
          <SectionTitle title={t('Rutas', 'Routes')} />
          <ArticleGrid lang={lang} articles={articlesIn('rutas', lang)} />
        </section>
        <TourLinks lang={lang} keys={LINKS_BY_INDEX.guias} src="guias" title={t('Reserva en línea', 'Book online')} lead={t('Tours de los que hablan estas guías.', 'Tours covered in these guides.')} />
        <section>
          <SectionTitle title={t('Nuestras otras guías', 'Our other guides')} />
          {/* Los otros cuatro sitios de la casa. Solo aquí y con su nombre: en el pie de todas las páginas, Google lo toma como spam. */}
          <p className="max-w-2xl text-lg leading-relaxed text-tinta">
            {t('También hacemos la guía de Tequisquiapan, en Querétaro,', 'We also make a guide to Tequisquiapan, in Querétaro,')}{' '}
            <a href={t('https://tequismagico.com', 'https://tequismagico.com/en')} className="font-bold text-noche underline">Tequis Mágico</a>
            {t('; la de Valle de Bravo, en el Estado de México, ', '; one to Valle de Bravo, in the State of Mexico (in Spanish), ')}
            <a href="https://valledebravomagico.com" className="font-bold text-noche underline">Valle de Bravo Mágico</a>
            {t('; la de Huatulco y la costa de Oaxaca, ', '; one to Huatulco and the Oaxaca coast, ')}
            <a href={t('https://huatulcomagico.com', 'https://huatulcomagico.com/en')} className="font-bold text-noche underline">Huatulco Mágico</a>
            {t('; y la de Guanajuato y San Miguel de Allende, ', '; and one to San Miguel de Allende and Guanajuato, ')}
            <a href={t('https://guanajuatomagico.com', 'https://guanajuatomagico.com/en')} className="font-bold text-noche underline">Guanajuato Mágico</a>.
          </p>
        </section>
      </div>
    </>
  );
}
