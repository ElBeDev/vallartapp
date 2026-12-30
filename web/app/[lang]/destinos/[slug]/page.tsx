import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Check, Clock, Navigation } from 'lucide-react';
import { BookingWidget } from '@/components/BookingWidget';
import { DestinationCard, EventRow, PlaceGrid } from '@/components/Cards';
import { PlacesMap } from '@/components/PlacesMap';
import { PageHero, SectionTitle } from '@/components/PageHero';
import { hotelSearchFor } from '@/lib/afiliados';
import { CATEGORIES, catText, getEvents, getPlaces, getPlacesBy } from '@/lib/data';
import { destinationBySlug, DESTINATIONS, destinationsFor, regionsFor } from '@/lib/destinations';
import { EXPEDIA_BY_DESTINATION, outLink, TOURS_BY_DESTINATION } from '@/lib/enlaces';
import { alternates, href, langOf, tr } from '@/lib/i18n';
import { TourLinks } from '@/components/TourLinks';
import { StayNearby, staysNear } from '@/components/StayNearby';
import { ArticleGrid } from '@/components/ArticleIndex';
import { articlesAbout } from '@/lib/articles';
import { destinationSeo } from '@/lib/destination-faqs';
import { SITE_URL } from '@/lib/site';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<'/[lang]/destinos/[slug]'>): Promise<Metadata> {
  const p = await params;
  const lang = langOf(p);
  const d = destinationBySlug(p.slug, lang);
  if (!d) return {};
  return {
    title: destinationSeo(d.slug, lang)?.title ?? (lang === 'en' ? `${d.name}: things to do, where to stay and how to get there` : `${d.name}: qué hacer, dónde dormir y cómo llegar`),
    description: destinationSeo(d.slug, lang)?.description ?? d.tagline,
    alternates: alternates(lang, `/destinos/${d.slug}`),
    openGraph: { images: [`/fotos/${d.photo}.jpg`] },
  };
}

export default async function DestinationPage({ params }: PageProps<'/[lang]/destinos/[slug]'>) {
  const p = await params;
  const lang = langOf(p);
  const t = tr(lang);
  const h = (path: string) => href(lang, path);
  const d = destinationBySlug(p.slug, lang);
  if (!d) notFound();
  const region = regionsFor(lang).find((r) => r.key === d.region)!;
  const hotels = hotelSearchFor(d.slug, destinationBySlug(d.slug)!.name);
  const expediaKey = EXPEDIA_BY_DESTINATION[d.slug] ?? 'expedia-pv';
  const sierraByCar = d.region === 'sierra' && d.slug !== 'san-sebastian-del-oeste';
  const [places, events] = await Promise.all([getPlacesBy({ destination: d.slug }), getEvents()]);
  const localEvents = events.filter((e) => e.destination === d.slug).slice(0, 4);
  const byCategory = CATEGORIES.map((c) => ({ c, items: places.filter((p) => p.category.key === c.key).slice(0, 8) })).filter((g) => g.items.length > 0);
  const nearby = destinationsFor(lang).filter((x) => x.region === d.region && x.slug !== d.slug).slice(0, 4);
  // Nadie duerme en las Marietas, pero la mitad de quien llega busca "hoteles islas marietas" (Search Console, dic 2026):
  // los hoteles revisados más cercanos, en Punta de Mita y alrededores.
  const stays = d.slug === 'islas-marietas' ? staysNear(await getPlaces(), { lat: d.lat, lng: d.lng }, undefined, 6) : [];
  const seo = destinationSeo(d.slug, lang);
  const guides = articlesAbout(d.slug, lang);
  const mapPoints = places.filter((p) => p.lat && p.lng).map((p) => ({ id: p.id, name: p.name, href: h(`/lugar/${p.slug}`), subtitle: catText(p.category, lang).singular, lat: p.lat!, lng: p.lng!, image: p.photos[0] ?? null }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'TouristDestination',
            name: d.name,
            description: d.tagline,
            url: `${SITE_URL}${h(`/destinos/${d.slug}`)}`,
            image: `${SITE_URL}/fotos/${d.photo}.jpg`,
            geo: { '@type': 'GeoCoordinates', latitude: d.lat, longitude: d.lng },
          }),
        }}
      />
      {seo && seo.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: seo.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
            }),
          }}
        />
      )}
      <PageHero lang={lang} photoKey={d.photo} kicker={region.name} title={d.name} lead={d.tagline} crumbs={[{ label: t('Destinos', 'Destinations'), href: '/destinos' }, { label: d.name, href: `/destinos/${d.slug}` }]}>
        <div className="mt-6 flex flex-wrap gap-2">
          {d.idealFor.map((tag) => (
            <span key={tag} className="rounded-full bg-white/15 px-3 py-1 text-sm backdrop-blur">
              {tag}
            </span>
          ))}
        </div>
      </PageHero>

      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_380px]">
        <article>
          <div className="prose-vm">
            {d.intro.map((para) => (
              <p key={para.slice(0, 20)} className="!text-lg">
                {para}
              </p>
            ))}
          </div>
          <h2 className="mb-5 mt-12 text-3xl font-extrabold">{t('Qué hacer', 'Things to do')}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {d.highlights.map((item) => (
              <li key={item} className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-linea">
                <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-selva" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {seo && seo.faqs.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-5 text-3xl font-extrabold">
                {t('Preguntas frecuentes sobre', 'FAQ about')} {d.name}
              </h2>
              <div className="space-y-3">
                {seo.faqs.map((f, i) => (
                  <details key={f.q} className="group rounded-2xl bg-white p-5 ring-1 ring-linea" open={i === 0}>
                    <summary className="cursor-pointer list-none font-display text-lg font-bold marker:hidden">
                      <h3 className="inline">{f.q}</h3>
                    </summary>
                    <p className="mt-3 leading-relaxed text-tinta">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </article>
        <aside className="space-y-5">
          <div className="rounded-[var(--radius-xl2)] bg-noche p-6 text-white">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <Navigation aria-hidden className="h-5 w-5 text-mango" /> {t('Cómo llegar a', 'Getting to')} {d.name}
            </h2>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-white/80">{d.howToGet}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-mango">
              <Clock aria-hidden className="h-4 w-4" /> {d.distance}
            </p>
          </div>
          <div>
            <p className="mb-3 font-display text-lg font-bold">
              {hotels.nearby ? t('Hoteles cerca de', 'Hotels near') : t('Hoteles en', 'Hotels in')} {d.name}
            </p>
            <BookingWidget compact lang={lang} defaultDestination={hotels.value} src={`destino-${d.slug}`} />
            {d.region !== 'sierra' && (
              <a
                href={`/ir/x/${expediaKey}?src=destino-${d.slug}${lang === 'en' ? '&lang=en' : ''}`}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="mt-3 block text-center text-sm font-bold text-noche underline-offset-2 hover:underline"
              >
                {t('O compara', 'Or compare')} {outLink(expediaKey, lang)!.label.replace(/^Hoteles/, 'hoteles').replace(/^Hotels/, 'hotels')} {t('en Expedia', 'on Expedia')}
              </a>
            )}
          </div>
        </aside>
      </div>

      <StayNearby stays={stays} src={`destino-${d.slug}`} lang={lang} />

      {(TOURS_BY_DESTINATION[d.slug] ?? []).length > 0 && (
        <div className="wrap mb-16">
          <TourLinks
            lang={lang}
            keys={TOURS_BY_DESTINATION[d.slug]}
            src={`destino-${d.slug}`}
            title={sierraByCar ? t('Llega a tu ritmo', 'Go at your own pace') : `${t('Tours a', 'Tours to')} ${d.name}`}
            lead={sierraByCar ? t('A la sierra se llega mejor en auto: compara rentas desde el aeropuerto, o ve en excursión.', 'The mountains are best reached by car: compare rentals from the airport.') : t('Reserva en línea, en español, con operadores de la bahía.', 'Book online with operators who work the bay.')}
          />
        </div>
      )}

      {byCategory.length > 0 ? (
        <div className="wrap space-y-16">
          {byCategory.map(({ c, items }) => (
            <section key={c.key}>
              <SectionTitle
                title={`${catText(c, lang).name} ${t('en', 'in')} ${d.name}`}
                action={
                  <Link href={h(`/que-hacer/${c.key}`)} className="font-bold text-mango-2">
                    {t('Ver todos', 'See all')}
                  </Link>
                }
              />
              <PlaceGrid places={items} lang={lang} />
            </section>
          ))}
        </div>
      ) : null}

      {mapPoints.length > 0 && (
        <section className="wrap mt-16">
          <SectionTitle title={t('En el mapa', 'On the map')} />
          <PlacesMap label={t('Mapa', 'Map')} points={mapPoints} center={[d.lng, d.lat]} className="h-[460px]" />
        </section>
      )}

      {localEvents.length > 0 && (
        <section className="wrap mt-16">
          <SectionTitle title={`${t('Eventos en', 'Events in')} ${d.name}`} />
          <div className="grid gap-4 md:grid-cols-2">
            {localEvents.map((e) => (
              <EventRow key={e.id} event={e} lang={lang} />
            ))}
          </div>
        </section>
      )}

      {guides.length > 0 && (
        <section className="wrap mt-20">
          <SectionTitle title={t('Guías para tu visita', 'Guides for your trip')} />
          <ArticleGrid lang={lang} articles={guides} />
        </section>
      )}

      {nearby.length > 0 && (
        <section className="wrap mt-20">
          <SectionTitle title={`${t('Más en', 'More in')} ${region.name}`} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {nearby.map((n) => (
              <DestinationCard key={n.slug} d={n} lang={lang} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
