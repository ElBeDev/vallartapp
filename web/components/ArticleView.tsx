import Link from 'next/link';
import { ArrowRight, Lightbulb } from 'lucide-react';
import type { Article } from '@/lib/articles';
import { climateFor } from '@/lib/articles';
import { getPlaces } from '@/lib/data';
import { destinationBySlug } from '@/lib/destinations';
import { LINKS_BY_ARTICLE } from '@/lib/enlaces';
import { href, LOCALE, tr, type Lang } from '@/lib/i18n';
import { relatedPlaces } from '@/lib/relacionados';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { BookingWidget } from './BookingWidget';
import { PlaceGrid } from './Cards';
import { FaqBlock } from './FaqBlock';
import { PageHero, SectionTitle } from './PageHero';
import { Reveal } from './motion/Reveal';
import { TourLinks } from './TourLinks';

const SECTION_LABEL: Record<Article['section'], { label: string; en: string; href: string }> = {
  guias: { label: 'Guías', en: 'Guides', href: '/guias' },
  rutas: { label: 'Rutas', en: 'Routes', href: '/rutas' },
  planea: { label: 'Planea tu viaje', en: 'Plan your trip', href: '/planea' },
};

/** Página de una guía, ruta o artículo de "Planea tu viaje". Termina en lugares de la base con su botón. */
export async function ArticleView({ article, lang }: { article: Article; lang: Lang }) {
  const t = tr(lang);
  const s = SECTION_LABEL[article.section];
  const section = { label: lang === 'en' ? s.en : s.label, href: s.href };
  const outLinks = LINKS_BY_ARTICLE[article.slug] ?? [];
  const ride = outLinks.includes('vc-regreso');
  const rel = article.related;
  // Fichas que nombra el texto (blocks[].places): solo se enlazan las que siguen abiertas.
  const open = article.blocks.some((b) => b.places?.length) ? new Set((await getPlaces()).map((p) => p.slug)) : new Set<string>();
  const related = await relatedPlaces(article);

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
            inLanguage: LOCALE[lang],
            publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
            mainEntityOfPage: `${SITE_URL}${href(lang, `/${article.section}/${article.slug}`)}`,
          }),
        }}
      />
      <PageHero lang={lang} photoKey={article.photo} kicker={article.kicker} title={article.title} lead={article.description} crumbs={[section, { label: article.kicker, href: `/${article.section}/${article.slug}` }]} />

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
              {b.places && (
                <ul>
                  {b.places.map((pl) => (
                    <li key={pl.slug}>
                      {open.has(pl.slug) ? (
                        <Link href={href(lang, `/lugar/${pl.slug}`)} className="font-bold text-noche underline decoration-mango decoration-2 underline-offset-4 hover:text-mango-2">
                          {pl.name}
                        </Link>
                      ) : (
                        <strong>{pl.name}</strong>
                      )}
                      {'. '}
                      {pl.text}
                    </li>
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

          {article.slug === 'cuando-ir' && <ClimateTable lang={lang} />}

          {article.stops && (
            <ol className="mt-10 space-y-0 border-l-2 border-mango/40 pl-0">
              {article.stops.map((s, i) => {
                const d = s.destination ? destinationBySlug(s.destination, lang) : undefined;
                return (
                  <Reveal as="li" key={s.name + i} className="relative !pl-10 before:!hidden">
                    <span className="absolute -left-[17px] top-1 flex h-8 w-8 items-center justify-center rounded-full bg-noche font-display text-sm font-bold text-white">{i + 1}</span>
                    {s.time && <p className="eyebrow !mb-1 !text-xs text-mango-2">{s.time}</p>}
                    <h3 className="font-display text-xl font-bold">{s.name}</h3>
                    <p className="!mb-2 !mt-1">{s.text}</p>
                    {d && (
                      <Link href={href(lang, `/destinos/${d.slug}`)} className="mb-8 inline-flex items-center gap-1 text-sm font-bold text-noche">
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
                <Link key={l.href} href={href(lang, l.href)} className="rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-linea hover:ring-noche">
                  {l.label}
                </Link>
              ))}
            </div>
          )}
        </article>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          {article.booking && (
            <div>
              <p className="mb-3 font-display text-lg font-bold">{t('Busca hotel', 'Find a hotel')}</p>
              <BookingWidget compact lang={lang} src={`${article.section}-${article.slug}`} />
            </div>
          )}
        </aside>
      </div>

      {outLinks.length > 0 && (
        <div className="wrap mb-16">
          <TourLinks
            lang={lang}
            keys={outLinks}
            src={`${article.section}-${article.slug}`}
            title={article.section === 'planea' ? t('Reserva antes de llegar', 'Book before you arrive') : ride ? t('Tu regreso y otros planes', 'Your ride back and other plans') : t('Resérvalo con un tour', 'Book it as a tour')}
            lead={article.section === 'planea' ? t('Traslados y autos que puedes dejar listos desde ahora.', 'Transfers and rental cars you can sort out right now.') : ride ? t('Transporte para volver y recorridos con guía por la bahía.', 'A ride back and guided tours around the bay.') : t('Tours en español con reserva en línea, de operadores que trabajan en la bahía.', 'Tours you can book online, run by operators who work the bay.')}
          />
        </div>
      )}

      {article.faqs && (
        <div className="wrap mb-16">
          <FaqBlock title={t('Preguntas frecuentes', 'Frequently asked questions')} faqs={article.faqs} />
        </div>
      )}

      {related.length > 0 && rel && (
        <section className="wrap">
          <SectionTitle title={rel.title} />
          <PlaceGrid places={related} lang={lang} />
        </section>
      )}
    </>
  );
}

const RAIN = { nada: 'Sin lluvia', poca: 'Poca', media: 'Algunas tormentas', mucha: 'Lluvias fuertes' } as const;
const RAIN_EN = { nada: 'No rain', poca: 'Light', media: 'Some storms', mucha: 'Heavy rain' } as const;

function ClimateTable({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const rain = lang === 'en' ? RAIN_EN : RAIN;
  return (
    <div className="not-prose mt-8 overflow-x-auto rounded-2xl bg-white ring-1 ring-linea">
      <table className="w-full min-w-[520px] text-left text-sm">
        <caption className="px-5 pt-4 text-left text-xs text-tinta">{t('Promedios aproximados en Puerto Vallarta.', 'Approximate averages in Puerto Vallarta.')}</caption>
        <thead>
          <tr className="border-b border-linea">
            <th className="px-5 py-3 font-bold">{t('Mes', 'Month')}</th>
            <th className="px-5 py-3 font-bold">{t('Máx.', 'High')}</th>
            <th className="px-5 py-3 font-bold">{t('Mín.', 'Low')}</th>
            <th className="px-5 py-3 font-bold">{t('Lluvia', 'Rain')}</th>
            <th className="px-5 py-3 font-bold">{t('Ojo', 'Heads-up')}</th>
          </tr>
        </thead>
        <tbody>
          {climateFor(lang).map((m) => (
            <tr key={m.month} className="border-b border-linea last:border-0">
              <td className="px-5 py-2.5 font-semibold">{m.month}</td>
              <td className="px-5 py-2.5">{m.max} °C{lang === 'en' && <span className="text-tinta"> ({Math.round((m.max * 9) / 5 + 32)} °F)</span>}</td>
              <td className="px-5 py-2.5">{m.min} °C{lang === 'en' && <span className="text-tinta"> ({Math.round((m.min * 9) / 5 + 32)} °F)</span>}</td>
              <td className="px-5 py-2.5">
                <span className={`rounded-full px-2 py-0.5 text-xs ${m.rain === 'mucha' ? 'bg-mar text-white' : m.rain === 'media' ? 'bg-mar/20' : 'bg-arena-2'}`}>{rain[m.rain]}</span>
              </td>
              <td className="px-5 py-2.5 text-tinta">{m.note ?? ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
