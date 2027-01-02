import type { Metadata } from 'next';
import { ArticleGrid } from '@/components/ArticleIndex';
import { PageHero } from '@/components/PageHero';
import { StayBanner } from '@/components/StayBanner';
import { articleBy, articlesIn } from '@/lib/articles';
import { alternates, langOf, tr } from '@/lib/i18n';

export async function generateMetadata({ params }: PageProps<'/[lang]/planea'>): Promise<Metadata> {
  const lang = langOf(await params);
  const t = tr(lang);
  return {
    title: t('Planea tu viaje a Puerto Vallarta', 'Plan your trip to Puerto Vallarta'),
    description: t(
      'Cómo llegar, cuándo ir, cómo moverse, dónde hospedarse y consejos prácticos para tu viaje a la Bahía de Banderas.',
      'How to get there, when to go, getting around, where to stay and practical tips for your trip to Banderas Bay.',
    ),
    alternates: alternates(lang, '/planea'),
  };
}

export default async function PlanPage({ params }: PageProps<'/[lang]/planea'>) {
  const lang = langOf(await params);
  const t = tr(lang);
  const extra = ['donde-hospedarse-en-puerto-vallarta', 'temporada-de-ballenas'].map((s) => articleBy('guias', s, lang)!);
  return (
    <>
      <PageHero
        lang={lang}
        photoKey="marina-vallarta"
        kicker={t('Planea tu viaje', 'Plan your trip')}
        title={t('Todo listo para llegar', 'Everything ready for your arrival')}
        lead={t('Lo práctico, en un solo lugar.', 'The practical stuff, all in one place.')}
        crumbs={[{ label: t('Planea tu viaje', 'Plan your trip'), href: '/planea' }]}
      />
      <div className="wrap space-y-20 py-20">
        <ArticleGrid lang={lang} articles={[...articlesIn('planea', lang), ...extra]} />
        <StayBanner src="planea" lang={lang} />
      </div>
    </>
  );
}
