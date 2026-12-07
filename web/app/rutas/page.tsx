import type { Metadata } from 'next';
import { ArticleGrid } from '@/components/ArticleIndex';
import { PageHero } from '@/components/PageHero';
import { articlesIn } from '@/lib/articles';

export const metadata: Metadata = {
  title: 'Rutas por la Bahía de Banderas',
  description: 'Itinerarios con paradas: Puerto Vallarta en 3 días, playas escondidas, Pueblos Mágicos de la sierra y la ruta del taco.',
  alternates: { canonical: '/rutas' },
};

export default function RoutesPage() {
  return (
    <>
      <PageHero photoKey="las-animas" kicker="Rutas" title="Rutas con paradas" lead="Itinerarios probados para recorrer la bahía sin perder tiempo." crumbs={[{ label: 'Rutas', href: '/rutas' }]} />
      <div className="wrap py-20">
        <ArticleGrid articles={articlesIn('rutas')} />
      </div>
    </>
  );
}
