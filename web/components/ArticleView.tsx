import Link from 'next/link';
import { ArrowRight, Lightbulb } from 'lucide-react';
import type { Article } from '@/lib/articles';
import { CLIMATE } from '@/lib/articles';
import { getPlacesBy } from '@/lib/data';
import { destinationBySlug } from '@/lib/destinations';
import { LINKS_BY_ARTICLE } from '@/lib/enlaces';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { BookingWidget } from './BookingWidget';
import { PlaceGrid } from './Cards';
import { PageHero, SectionTitle } from './PageHero';
import { Reveal } from './motion/Reveal';
import { TourLinks } from './TourLinks';

const SECTION_LABEL: Record<Article['section'], { label: string; href: string }> = {
  guias: { label: 'Guías', href: '/guias' },
  rutas: { label: 'Rutas', href: '/rutas' },
  planea: { label: 'Planea tu viaje', href: '/planea' },
};

/** Página de una guía, ruta o artículo de "Planea tu viaje". Termina en lugares de la base con su botón. */
export async function ArticleView({ article }: { article: Article }) {
  const section = SECTION_LABEL[article.section];
  const outLinks = LINKS_BY_ARTICLE[article.slug] ?? [];
  const rel = article.related;
  const related = rel
    ? (await Promise.all(
        (rel.categories ?? [undefined]).map((category) => getPlacesBy({ category, destinations: rel.destinations, lgbt: rel.lgbt, tag: rel.tag })),
      ))
        .flat()
        .filter((p, i, all) => all.findIndex((x) => x.id === p.id) === i)
        .slice(0, 8)
    : [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: article.description,
            image: `${SITE_URL}/fotos/${article.photo}.jpg`,
            inLanguage: 'es-MX',
            publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
            mainEntityOfPage: `${SITE_URL}/${article.section}/${article.slug}`,
          }),
        }}
      />
      <PageHero photoKey={article.photo} kicker={article.kicker} title={article.title} lead={article.description} crumbs={[section, { label: article.kicker, href: `/${article.section}/${article.slug}` }]} />

      <div className="wrap grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_340px]">
        <article className="prose-vm max-w-3xl">
          {article.blocks.map((b, i) => (
            <div key={i}>
              {b.h && <h2>{b.h}</h2>}
              {b.p?.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
              {b.list && (
                <ul>
                  {b.list.map((t) => (
                    <li key={t.slice(0, 24)}>{t}</li>
                  ))}
                </ul>
              )}
              {b.tip && (
                <aside className="my-6 flex gap-4 rounded-2xl bg-mango/15 p-5">
                  <Lightbulb aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-mango-2" />
                  <span className="text-[1rem] leading-relaxed">{b.tip}</span>
                </aside>
              )}
            </div>
          ))}

          {article.slug === 'cuando-ir' && <ClimateTable />}

          {article.stops && (
            <ol className="mt-10 space-y-0 border-l-2 border-mango/40 pl-0">
              {article.stops.map((s, i) => {
                const d = s.destination ? destinationBySlug(s.destination) : undefined;
                return (
                  <Reveal as="li" key={s.name + i} className="relative !pl-10 before:!hidden">
                    <span className="absolute -left-[17px] top-1 flex h-8 w-8 items-center justify-center rounded-full bg-noche font-display text-sm font-bold text-white">{i + 1}</span>
                    {s.time && <p className="eyebrow !mb-1 !text-xs text-mango-2">{s.time}</p>}
                    <h3 className="font-display text-xl font-bold">{s.name}</h3>
                    <p className="!mb-2 !mt-1">{s.text}</p>
                    {d && (
                      <Link href={`/destinos/${d.slug}`} className="mb-8 inline-flex items-center gap-1 text-sm font-bold text-noche">
                        {d.name} <ArrowRight className="h-3.5 w-3.5 text-mango" />
                      </Link>
                    )}
                    {!d && <span className="mb-8 block" />}
                  </Reveal>
                );
              })}
            </ol>
          )}

          {article.links && (
            <div className="mt-10 flex flex-wrap gap-2">
              {article.links.map((l) => (
                <Link key={l.href} href={l.href} className="rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-linea hover:ring-noche">
                  {l.label}
                </Link>
              ))}
            </div>
          )}
        </article>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          {article.booking && (
            <div>
              <p className="mb-3 font-display text-lg font-bold">Busca hotel</p>
              <BookingWidget compact src={`${article.section}-${article.slug}`} />
            </div>
          )}
        </aside>
      </div>

      {outLinks.length > 0 && (
        <div className="wrap mb-16">
          <TourLinks
            keys={outLinks}
            src={`${article.section}-${article.slug}`}
            title={article.section === 'planea' ? 'Reserva antes de llegar' : 'Resérvalo con un tour'}
            lead={article.section === 'planea' ? 'Traslados y autos que puedes dejar listos desde ahora.' : 'Tours en español con reserva en línea, de operadores que trabajan en la bahía.'}
          />
        </div>
      )}

      {related.length > 0 && rel && (
        <section className="wrap">
          <SectionTitle title={rel.title} />
          <PlaceGrid places={related} />
        </section>
      )}
    </>
  );
}

const RAIN = { nada: 'Sin lluvia', poca: 'Poca', media: 'Algunas tormentas', mucha: 'Lluvias fuertes' } as const;

function ClimateTable() {
  return (
    <div className="not-prose mt-8 overflow-x-auto rounded-2xl bg-white ring-1 ring-linea">
      <table className="w-full min-w-[520px] text-left text-sm">
        <caption className="px-5 pt-4 text-left text-xs text-tinta">Promedios aproximados en Puerto Vallarta.</caption>
        <thead>
          <tr className="border-b border-linea">
            <th className="px-5 py-3 font-bold">Mes</th>
            <th className="px-5 py-3 font-bold">Máx.</th>
            <th className="px-5 py-3 font-bold">Mín.</th>
            <th className="px-5 py-3 font-bold">Lluvia</th>
            <th className="px-5 py-3 font-bold">Ojo</th>
          </tr>
        </thead>
        <tbody>
          {CLIMATE.map((m) => (
            <tr key={m.month} className="border-b border-linea last:border-0">
              <td className="px-5 py-2.5 font-semibold">{m.month}</td>
              <td className="px-5 py-2.5">{m.max} °C</td>
              <td className="px-5 py-2.5">{m.min} °C</td>
              <td className="px-5 py-2.5">
                <span className={`rounded-full px-2 py-0.5 text-xs ${m.rain === 'mucha' ? 'bg-mar text-white' : m.rain === 'media' ? 'bg-mar/20' : 'bg-arena-2'}`}>{RAIN[m.rain]}</span>
              </td>
              <td className="px-5 py-2.5 text-tinta">{m.note ?? ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
