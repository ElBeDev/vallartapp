import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Car, Map } from 'lucide-react';
import { BookingWidget } from '@/components/BookingWidget';
import { DestinationCard, EventRow, PlaceGrid } from '@/components/Cards';
import { Carousel, CarouselItem } from '@/components/Carousel';
import { CollageReveal } from '@/components/home/CollageReveal';
import { Facts } from '@/components/home/Facts';
import { Hero } from '@/components/home/Hero';
import { InterestTabs } from '@/components/home/InterestTabs';
import { Reveal } from '@/components/motion/Reveal';
import { SectionTitle } from '@/components/PageHero';
import { FEATURED_GUIDES, articleBy } from '@/lib/articles';
import { getEvents, getPlaces, type EventItem } from '@/lib/data';
import { eventDetail } from '@/lib/eventos-detalle';
import { destinationBySlug, TOP_DESTINATIONS } from '@/lib/destinations';
import { photo, type PhotoKey } from '@/lib/photos';
import { href, langOf, LOCALE, tr } from '@/lib/i18n';
import { APP_NAME, APP_STORE_URL, SITE_NAME, SITE_URL, siteDescription } from '@/lib/site';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal

const PLAN: { label: string; en: string; href: string; photo: PhotoKey }[] = [
  { label: 'Cómo llegar', en: 'Getting there', href: '/planea/como-llegar', photo: 'bahia-de-banderas' },
  { label: 'Dónde hospedarse', en: 'Where to stay', href: '/guias/donde-hospedarse-en-puerto-vallarta', photo: 'zona-romantica' },
  { label: 'Cuándo ir', en: 'When to go', href: '/planea/cuando-ir', photo: 'ballena-jorobada' },
  { label: 'Cómo moverse', en: 'Getting around', href: '/planea/moverse', photo: 'sayulita-pueblo' },
  { label: 'Consejos', en: 'Travel tips', href: '/planea/consejos', photo: 'parque-lazaro-cardenas' },
];

/** La foto del destino de cada evento, sin repetir: dos del Centro salen con fotos distintas. */
function eventPhotos(events: EventItem[]): PhotoKey[] {
  const free: PhotoKey[] = ['malecon-atardecer', 'malecon-palmeras', 'atardecer-bahia', 'rio-cuale'];
  const used = new Set<PhotoKey>();
  return events.map((e) => {
    const own = e.destination ? destinationBySlug(e.destination)?.photo : undefined;
    const key = own && !used.has(own) ? own : free.find((k) => !used.has(k))!;
    used.add(key);
    return key;
  });
}

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const lang = langOf(await params);
  const t = tr(lang);
  const h = (p: string) => href(lang, p);
  const [places, upcoming] = await Promise.all([getPlaces(), getEvents()]);
  // Los tres más próximos y el que más se busca en Google (lib/eventos-detalle.ts), para que tenga un enlace desde la portada.
  const wanted = upcoming.slice(3).find((e) => eventDetail(e.slug, lang));
  const events = wanted ? [...upcoming.slice(0, 3), wanted] : upcoming.slice(0, 4);
  // "Recomendados": solo fichas corroboradas (plan de fichas); si no hay, el bloque no sale.
  const verified = places.filter((p) => p.verified);
  const featured = verified.filter((p) => p.isPremium || p.isFeatured).slice(0, 8);
  const picks = (featured.length >= 4 ? featured : verified).slice(0, 8);
  const shots = eventPhotos(events);
  const banner = photo('arcos-malecon', lang);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: `${SITE_URL}${lang === 'en' ? '/en' : ''}`, description: siteDescription(lang), inLanguage: LOCALE[lang] }) }}
      />
      <Hero lang={lang} />

      {/* Frase grande sobre fondo noche y collage que se abre al bajar. */}
      <section id="bahia" className="bg-noche pt-28 text-white">
        <Reveal className="wrap text-center">
          <p className="mx-auto max-w-5xl font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-bold leading-[1.1]">
            {t('Mar, selva, sierra, ballenas y tacos de marlin. Toda la Bahía de Banderas, a una lancha o una hora de camino.', 'Sea, jungle, mountains, whales and smoked marlin tacos. All of Banderas Bay, a boat ride or an hour’s drive away.')}
          </p>
        </Reveal>
      </section>
      <CollageReveal lang={lang} />

      <InterestTabs lang={lang} />

      {/* Buscador de hoteles sobre foto. */}
      <section className="relative isolate overflow-hidden py-24 text-white">
        <Image src={banner.src} alt={banner.alt} fill sizes="100vw" className="-z-10 object-cover" />
        <span className="absolute inset-0 -z-10 bg-gradient-to-r from-noche/85 via-noche/50 to-noche/10" />
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_440px]">
          <Reveal>
            <h2 className="text-4xl font-extrabold sm:text-6xl">{t('¿Qué esperas?', 'What are you waiting for?')}</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85">
              {t('Hoteles boutique, todo incluido y casas frente al mar, de Mismaloya a Guayabitos. Escoge fechas y compara precios.', 'Boutique hotels, all-inclusives and beach houses, from Mismaloya to Guayabitos. Pick your dates and compare prices.')}
            </p>
            <Link href={h('/guias/donde-hospedarse-en-puerto-vallarta')} className="mt-6 inline-flex items-center gap-2 font-bold text-mango">
              {t('¿En qué zona me quedo?', 'Which area should I stay in?')} <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <BookingWidget src="portada" lang={lang} />
        </div>
      </section>

      <Carousel title={t('Imperdibles', 'Must-sees')} lead={t('Los lugares que no te puedes perder en la bahía.', 'The places you can’t miss around the bay.')} labels={[t('Anteriores', 'Previous'), t('Siguientes', 'Next')]}>
        {TOP_DESTINATIONS.map((slug) => {
          const d = destinationBySlug(slug, lang)!;
          return (
            <CarouselItem key={slug}>
              <DestinationCard d={d} sizes="300px" lang={lang} />
            </CarouselItem>
          );
        })}
        <CarouselItem>
          <Link href={h('/destinos')} className="flex aspect-[4/5] flex-col items-center justify-center gap-3 rounded-[var(--radius-xl2)] bg-noche p-6 text-center font-display text-2xl font-bold text-white">
            {t('Todos los destinos', 'All destinations')} <ArrowRight className="h-7 w-7 text-mango" />
          </Link>
        </CarouselItem>
      </Carousel>

      <Facts lang={lang} />

      {/* Guías destacadas, en filas alternadas. */}
      <section className="bg-arena-2 py-24">
        <div className="wrap space-y-16">
          {FEATURED_GUIDES.map((slug, i) => {
            const a = articleBy('guias', slug, lang)!;
            const p = photo(a.photo, lang);
            return (
              <Reveal key={slug} className={`grid items-center gap-8 lg:grid-cols-2 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-xl2)]">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="rounded-[var(--radius-xl2)] bg-white p-8 sm:p-10">
                  <p className="eyebrow text-mango-2">{a.kicker}</p>
                  <h3 className="mt-3 text-3xl font-bold leading-tight">{a.title}</h3>
                  <p className="mt-4 leading-relaxed text-tinta">{a.description}</p>
                  <Link href={h(`/guias/${a.slug}`)} className="mt-6 inline-flex items-center gap-3 font-bold">
                    {t('Leer la guía', 'Read the guide')} <ArrowRight className="h-5 w-5 text-mango" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {picks.length > 0 && (
        <section className="wrap py-24">
          <SectionTitle
            title={t('Recomendados', 'Recommended')}
            lead={t('Hoteles, restaurantes y tours que la gente de aquí sí recomienda.', 'Hotels, restaurants and tours that locals actually recommend.')}
            action={
              <Link href={h('/que-hacer')} className="inline-flex items-center gap-2 font-bold">
                {t('Ver todo', 'See all')} <ArrowRight className="h-4 w-4 text-mango" />
              </Link>
            }
          />
          <PlaceGrid places={picks} lang={lang} />
        </section>
      )}

      {events.length > 0 && (
        <section className="wrap pb-12">
          <SectionTitle
            title={t('Esta semana en la bahía', 'This week around the bay')}
            action={
              <Link href={h('/eventos')} className="inline-flex items-center gap-2 font-bold">
                {t('Todos los eventos', 'All events')} <ArrowRight className="h-4 w-4 text-mango" />
              </Link>
            }
          />
          <div className="grid gap-4 md:grid-cols-2">
            {events.map((e, i) => (
              <EventRow key={e.id} event={e} lang={lang} photoKey={shots[i]} />
            ))}
          </div>
        </section>
      )}

      {/* Planea tu viaje: el auto en grande y lo demás alrededor, todo con foto. */}
      <section className="wrap py-16">
        <SectionTitle title={t('Planea tu viaje', 'Plan your trip')} />
        <div className="grid auto-rows-[10.5rem] grid-cols-2 gap-4 sm:auto-rows-[15rem] lg:grid-cols-3">
          {/* Discover Cars: su comisión subida pide un enlace en la portada (docs/web/plan-afiliados.md). No lo quites sin revisar eso. */}
          <a
            href={`/ir/x/dc-pvr?src=portada${lang === 'en' ? '&lang=en' : ''}`}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="group relative isolate col-span-2 row-span-2 flex flex-col justify-end overflow-hidden rounded-[var(--radius-xl2)] bg-noche p-6 text-white sm:p-9"
          >
            <Image src={photo('punta-de-mita').src} alt={photo('punta-de-mita', lang).alt} fill sizes="(min-width: 1024px) 800px, 100vw" className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 -z-10 bg-gradient-to-t from-noche/90 via-noche/40 to-transparent" />
            <h3 className="max-w-lg text-3xl font-extrabold leading-[1.05] sm:text-5xl">{t('Renta un auto y recorre la costa', 'Rent a car and drive the coast')}</h3>
            <p className="mt-3 max-w-md text-white/90">{t('Sayulita, Punta de Mita, El Tuito y los pueblos de la sierra, a tu ritmo.', 'Sayulita, Punta de Mita, El Tuito and the mountain towns, at your own pace.')}</p>
            <span className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="btn group-hover:bg-mango-2">
                <Car aria-hidden className="h-5 w-5" /> {t('Ver autos y precios', 'See cars and prices')} <ArrowUpRight aria-hidden className="h-4 w-4" />
              </span>
              <span className="text-xs text-white/85">{t('En el aeropuerto, con Discover Cars. Enlace de afiliado.', 'At the airport, with Discover Cars. Affiliate link.')}</span>
            </span>
          </a>
          {PLAN.map((item, i) => {
            const p = photo(item.photo, lang);
            return (
              <Link key={item.href} href={h(item.href)} className={`group relative isolate flex items-end overflow-hidden rounded-[var(--radius-xl2)] bg-noche p-4 text-white sm:p-6 ${i === PLAN.length - 1 ? 'col-span-2 lg:col-span-1' : ''}`}>
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 400px, 50vw" className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 -z-10 bg-gradient-to-t from-noche/85 via-noche/20 to-transparent" />
                <h3 className="text-xl font-bold leading-tight sm:text-2xl">{lang === 'en' ? item.en : item.label}</h3>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Mapa. */}
      <section className="wrap py-12">
        <Reveal className="relative isolate overflow-hidden rounded-[var(--radius-hero)] bg-noche px-6 py-24 text-center text-white">
          <Image src={photo('rio-ameca').src} alt={photo('rio-ameca', lang).alt} fill sizes="(min-width: 1240px) 1180px, 100vw" className="-z-10 object-cover" />
          <span className="absolute inset-0 -z-10 bg-noche/55" />
          <div className="relative">
            <Map aria-hidden className="mx-auto h-10 w-10 text-mango" />
            <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold sm:text-5xl">{t('Explora la bahía en el mapa', 'Explore the bay on the map')}</h2>
            <p className="mx-auto mt-4 max-w-xl text-white">{t('Todos los destinos y lugares de la guía, de Guayabitos a El Tuito, para armar tu viaje a tu manera.', 'Every destination and place in the guide, from Guayabitos to El Tuito, so you can plan your trip your way.')}</p>
            <Link href={h('/mapa')} className="btn mt-8">
              {t('Abrir el mapa', 'Open the map')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* La app. */}
      <section className="wrap py-12">
        <div className="grid items-center gap-10 overflow-hidden rounded-[var(--radius-hero)] bg-noche p-10 text-white sm:p-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow text-mango">{t('La app', 'The app')}</p>
            <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">{t('Lleva la bahía en el bolsillo', 'The bay in your pocket')}</h2>
            <p className="mt-4 max-w-lg text-white/80">
              {APP_NAME} {t('tiene los mismos lugares y eventos que esta guía, con mapa, favoritos y avisos de lo que pasa esta semana. Gratis para iPhone.', 'has the same places and events as this guide, with a map, favorites and alerts about what’s on this week. Free for iPhone.')}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={APP_STORE_URL} className="btn" rel="noopener">
                {t('Descargar en App Store', 'Download on the App Store')}
              </a>
              <Link href={h('/app')} className="btn-ghost">
                {t('Conoce la app', 'About the app')}
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-[9/16] w-52 overflow-hidden rounded-[2.2rem] border-[6px] border-white/15 shadow-2xl">
            <Image src={photo('sayulita-dron').src} alt="" fill sizes="220px" className="object-cover" />
            <span className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 p-3 text-noche">
              <span className="block text-[0.65rem] font-bold uppercase tracking-wider text-mango-2">Sayulita</span>
              <span className="block font-display text-sm font-bold">{t('Clase de surf al amanecer', 'Sunrise surf lesson')}</span>
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
