import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BedDouble, Bus, CalendarDays, Car, Lightbulb, Map, Plane } from 'lucide-react';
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
import { getEvents, getPlaces } from '@/lib/data';
import { eventDetail } from '@/lib/eventos-detalle';
import { destinationBySlug, TOP_DESTINATIONS } from '@/lib/destinations';
import { photo } from '@/lib/photos';
import { href, langOf, LOCALE, tr } from '@/lib/i18n';
import { APP_NAME, APP_STORE_URL, SITE_NAME, SITE_URL, siteDescription } from '@/lib/site';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal

const PLAN = [
  { label: 'Cómo llegar', en: 'Getting there', href: '/planea/como-llegar', icon: Plane, color: 'text-bugambilia' },
  { label: 'Cuándo ir', en: 'When to go', href: '/planea/cuando-ir', icon: CalendarDays, color: 'text-selva' },
  { label: 'Cómo moverse', en: 'Getting around', href: '/planea/moverse', icon: Bus, color: 'text-mar' },
  { label: 'Consejos', en: 'Travel tips', href: '/planea/consejos', icon: Lightbulb, color: 'text-bugambilia' },
  { label: 'Dónde hospedarse', en: 'Where to stay', href: '/guias/donde-hospedarse-en-puerto-vallarta', icon: BedDouble, color: 'text-mango-2' },
];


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
            {events.map((e) => (
              <EventRow key={e.id} event={e} lang={lang} />
            ))}
          </div>
        </section>
      )}

      {/* Mapa. */}
      <section className="wrap py-12">
        <Reveal className="relative overflow-hidden rounded-[var(--radius-hero)] bg-selva px-6 py-20 text-center text-white">
          <svg aria-hidden viewBox="0 0 1200 300" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-1/2 w-full text-noche/25">
            <path d="M0 220C180 140 320 260 520 200s360-150 560-90 120 40 120 40V300H0Z" fill="currentColor" />
            <path d="M0 260c220-60 380 30 600-20s420-80 600-20V300H0Z" fill="currentColor" />
          </svg>
          <div className="relative">
            <Map aria-hidden className="mx-auto h-10 w-10 text-mango" />
            <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold sm:text-5xl">{t('Explora la bahía en el mapa', 'Explore the bay on the map')}</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">{t('Todos los destinos y lugares de la guía, de Guayabitos a El Tuito, para armar tu viaje a tu manera.', 'Every destination and place in the guide, from Guayabitos to El Tuito, so you can plan your trip your way.')}</p>
            <Link href={h('/mapa')} className="btn mt-8">
              {t('Abrir el mapa', 'Open the map')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Planea tu viaje. */}
      <section className="wrap py-16">
        <div className="flex flex-wrap justify-center gap-5">
          {PLAN.map((item) => {
            const Icon = item.icon;
            const t = { ...item, label: lang === 'en' ? item.en : item.label };
            return (
              <Link key={t.href} href={h(t.href)} className="flex w-full items-center gap-5 rounded-[var(--radius-xl2)] bg-white px-6 py-5 ring-1 ring-linea transition-shadow hover:shadow-lg sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-0.85rem)]">
                <Icon aria-hidden strokeWidth={1.4} className={`h-12 w-12 shrink-0 ${t.color}`} />
                <span className={`font-display text-xl font-bold ${t.color}`}>{t.label}</span>
              </Link>
            );
          })}
          {/* Discover Cars: su comisión subida pide un enlace en la portada (docs/web/plan-afiliados.md). No lo quites sin revisar eso. */}
          <a
            href={`/ir/x/dc-pvr?src=portada${lang === 'en' ? '&lang=en' : ''}`}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="flex w-full items-center gap-5 rounded-[var(--radius-xl2)] bg-white px-6 py-5 ring-1 ring-linea transition-shadow hover:shadow-lg sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-0.85rem)]"
          >
            <Car aria-hidden strokeWidth={1.4} className="h-12 w-12 shrink-0 text-selva" />
            <span>
              <span className="flex items-center gap-1.5 font-display text-xl font-bold text-selva">
                {t('Rentar un auto', 'Rent a car')} <ArrowUpRight aria-hidden className="h-4 w-4 text-mango" />
              </span>
              <span className="mt-0.5 block text-xs text-tinta">{t('En el aeropuerto, con Discover Cars. Enlace de afiliado.', 'At the airport, with Discover Cars. Affiliate link.')}</span>
            </span>
          </a>
        </div>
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
