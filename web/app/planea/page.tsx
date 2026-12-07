import type { Metadata } from 'next';
import { ArticleGrid } from '@/components/ArticleIndex';
import { PageHero } from '@/components/PageHero';
import { articleBy, articlesIn } from '@/lib/articles';

export const metadata: Metadata = {
  title: 'Planea tu viaje a Puerto Vallarta',
  description: 'Cómo llegar, cuándo ir, cómo moverse, dónde hospedarse y consejos prácticos para tu viaje a la Bahía de Banderas.',
  alternates: { canonical: '/planea' },
};

export default function PlanPage() {
  const extra = ['donde-hospedarse-en-puerto-vallarta', 'temporada-de-ballenas'].map((s) => articleBy('guias', s)!);
  return (
    <>
      <PageHero photoKey="marina-vallarta" kicker="Planea tu viaje" title="Todo listo para llegar" lead="Lo práctico, en un solo lugar." crumbs={[{ label: 'Planea tu viaje', href: '/planea' }]} />
      <div className="wrap py-20">
        <ArticleGrid articles={[...articlesIn('planea'), ...extra]} />
      </div>
    </>
  );
}
