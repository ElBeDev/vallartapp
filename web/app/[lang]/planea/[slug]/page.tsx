import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/ArticleView';
import { articleBy, articlesIn } from '@/lib/articles';
import { alternates, langOf } from '@/lib/i18n';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal
export const dynamicParams = false;

// Los slugs son los de español: proxy.ts traduce la URL en inglés (lib/en/slugs.ts) antes de llegar aquí.
export function generateStaticParams() {
  return articlesIn('planea').map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<'/[lang]/planea/[slug]'>): Promise<Metadata> {
  const p = await params;
  const lang = langOf(p);
  const a = articleBy('planea', p.slug, lang);
  if (!a) return {};
  return { title: a.title, description: a.description, alternates: alternates(lang, `/planea/${a.slug}`), openGraph: { type: 'article', images: [`/fotos/${a.photo}.jpg`] } };
}

export default async function Page({ params }: PageProps<'/[lang]/planea/[slug]'>) {
  const p = await params;
  const lang = langOf(p);
  const a = articleBy('planea', p.slug, lang);
  if (!a) notFound();
  return <ArticleView article={a} lang={lang} />;
}
