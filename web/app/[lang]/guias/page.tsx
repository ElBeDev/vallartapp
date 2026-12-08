import type { Metadata } from 'next';
import { ArticleGrid } from '@/components/ArticleIndex';
import { PageHero, SectionTitle } from '@/components/PageHero';
import { articlesIn } from '@/lib/articles';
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
      </div>
    </>
  );
}
