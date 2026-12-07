import { PhotoCard } from './Cards';
import type { Article } from '@/lib/articles';

export function ArticleGrid({ articles }: { articles: Article[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((a) => (
        <div key={a.slug}>
          <PhotoCard href={`/${a.section}/${a.slug}`} photoKey={a.photo} title={a.title} kicker={a.kicker} className="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, 100vw" />
          <p className="mt-3 px-1 text-sm leading-relaxed text-tinta">{a.description}</p>
        </div>
      ))}
    </div>
  );
}
