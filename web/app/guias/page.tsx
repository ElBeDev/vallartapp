import type { Metadata } from 'next';
import { ArticleGrid } from '@/components/ArticleIndex';
import { PageHero, SectionTitle } from '@/components/PageHero';
import { articlesIn } from '@/lib/articles';

export const metadata: Metadata = {
  title: 'Guías de viaje de Puerto Vallarta y la Riviera Nayarit',
  description: 'Guías prácticas en español: Islas Marietas, ballenas, dónde hospedarse, Yelapa, playas y viajes en pareja, con niños o con poco presupuesto.',
  alternates: { canonical: '/guias' },
};

export default function GuidesPage() {
  const guides = articlesIn('guias');
  return (
    <>
      <PageHero photoKey="islas-marietas" kicker="Guías" title="Guías para viajar mejor" lead="Lo que hay que saber antes de reservar, escrito para viajeros de verdad." crumbs={[{ label: 'Guías', href: '/guias' }]} />
      <div className="wrap space-y-20 py-20">
        <section>
          <SectionTitle title="Antes de reservar" />
          <ArticleGrid articles={guides.filter((a) => a.kind === 'articulo')} />
        </section>
        <section>
          <SectionTitle title="Según con quién viajas" />
          <ArticleGrid articles={guides.filter((a) => a.kind === 'perfil')} />
        </section>
        <section>
          <SectionTitle title="Rutas" />
          <ArticleGrid articles={articlesIn('rutas')} />
        </section>
      </div>
    </>
  );
}
