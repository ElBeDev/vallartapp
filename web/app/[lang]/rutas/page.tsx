import type { Metadata } from 'next';
import { ArticleGrid } from '@/components/ArticleIndex';
import { PageHero } from '@/components/PageHero';
import { articlesIn } from '@/lib/articles';
import { alternates, langOf, tr } from '@/lib/i18n';

export async function generateMetadata({ params }: PageProps<'/[lang]/rutas'>): Promise<Metadata> {
  const lang = langOf(await params);
  const t = tr(lang);
  return {
    title: t('Rutas por la Bahía de Banderas', 'Routes around Banderas Bay'),
    description: t(
      'Itinerarios con paradas: Puerto Vallarta en 3 días, playas escondidas, Pueblos Mágicos de la sierra y la ruta del taco.',
      'Itineraries with stops: Puerto Vallarta in 3 days, hidden beaches, the mountain Pueblos Mágicos and the taco trail.',
    ),
    alternates: alternates(lang, '/rutas'),
  };
}

export default async function RoutesPage({ params }: PageProps<'/[lang]/rutas'>) {
  const lang = langOf(await params);
  const t = tr(lang);
  return (
    <>
      <PageHero
        lang={lang}
        photoKey="las-animas"
        kicker={t('Rutas', 'Routes')}
        title={t('Rutas con paradas', 'Routes with stops')}
        lead={t('Itinerarios probados para recorrer la bahía sin perder tiempo.', 'Tested itineraries to see the bay without wasting time.')}
        crumbs={[{ label: t('Rutas', 'Routes'), href: '/rutas' }]}
      />
      <div className="wrap py-20">
        <ArticleGrid lang={lang} articles={articlesIn('rutas', lang)} />
      </div>
    </>
  );
}
