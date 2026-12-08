import { PhotoCard } from './Cards';
import type { Article } from '@/lib/articles';
import { href, type Lang } from '@/lib/i18n';

export function ArticleGrid({ articles, lang }: { articles: Article[]; lang: Lang }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((a) => (
        <div key={a.slug}>
          <PhotoCard lang={lang} href={href(lang, `/${a.section}/${a.slug}`)} photoKey={a.photo} title={a.title} kicker={a.kicker} className="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, 100vw" />
          <p className="mt-3 px-1 text-sm leading-relaxed text-tinta">{a.description}</p>
        </div>
      ))}
    </div>
  );
}
