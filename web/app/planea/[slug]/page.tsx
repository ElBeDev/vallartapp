import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/ArticleView';
import { articleBy, articlesIn } from '@/lib/articles';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal
export const dynamicParams = false;

export function generateStaticParams() {
  return articlesIn('planea').map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<'/planea/[slug]'>): Promise<Metadata> {
  const a = articleBy('planea', (await params).slug);
  if (!a) return {};
  return { title: a.title, description: a.description, alternates: { canonical: `/planea/${a.slug}` }, openGraph: { type: 'article', images: [`/fotos/${a.photo}.jpg`] } };
}

export default async function Page({ params }: PageProps<'/planea/[slug]'>) {
  const a = articleBy('planea', (await params).slug);
  if (!a) notFound();
  return <ArticleView article={a} />;
}
