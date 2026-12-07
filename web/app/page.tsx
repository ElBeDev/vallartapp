import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BedDouble, Bus, CalendarDays, Lightbulb, Map, Plane } from 'lucide-react';
import { BookingWidget } from '@/components/BookingWidget';
import { DestinationCard, EventRow, PlaceGrid } from '@/components/Cards';
import { Carousel, CarouselItem } from '@/components/Carousel';
import { CollageReveal } from '@/components/home/CollageReveal';
import { Facts } from '@/components/home/Facts';
import { Hero } from '@/components/home/Hero';
import { InterestTabs } from '@/components/home/InterestTabs';
import { Reveal } from '@/components/motion/Reveal';
import { SectionTitle } from '@/components/PageHero';
import { articleBy } from '@/lib/articles';
import { getEvents, getPlaces } from '@/lib/data';
import { destinationBySlug, TOP_DESTINATIONS } from '@/lib/destinations';
import { photo } from '@/lib/photos';
import { APP_NAME, APP_STORE_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal

const PLAN = [
  { label: 'Cómo llegar', href: '/planea/como-llegar', icon: Plane, color: 'text-bugambilia' },
  { label: 'Cuándo ir', href: '/planea/cuando-ir', icon: CalendarDays, color: 'text-selva' },
  { label: 'Cómo moverse', href: '/planea/moverse', icon: Bus, color: 'text-mar' },
  { label: 'Consejos', href: '/planea/consejos', icon: Lightbulb, color: 'text-bugambilia' },
  { label: 'Dónde hospedarse', href: '/guias/donde-hospedarse-en-puerto-vallarta', icon: BedDouble, color: 'text-mango-2' },
];

const FEATURED_GUIDES = ['temporada-de-ballenas', 'tour-islas-marietas'];

export default async function Home() {
  const [places, events] = await Promise.all([getPlaces(), getEvents(4)]);
  const featured = places.filter((p) => p.isPremium || p.isFeatured).slice(0, 8);
  const picks = (featured.length >= 4 ? featured : places).slice(0, 8);
  const banner = photo('arcos-malecon');

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: SITE_URL, description: SITE_DESCRIPTION, inLanguage: 'es-MX' }) }}
      />
      <Hero />

      {/* Frase grande sobre fondo noche y collage que se abre al bajar. */}
      <section id="bahia" className="bg-noche pt-28 text-white">
        <Reveal className="wrap text-center">
          <p className="mx-auto max-w-5xl font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-bold leading-[1.1]">
            Mar, selva, sierra, ballenas y tacos de marlin. Toda la Bahía de Banderas, a una lancha o una hora de camino.
          </p>
        </Reveal>
      </section>
      <CollageReveal />

      <InterestTabs />

      {/* Buscador de hoteles sobre foto. */}
      <section className="relative isolate overflow-hidden py-24 text-white">
        <Image src={banner.src} alt={banner.alt} fill sizes="100vw" className="-z-10 object-cover" />
        <span className="absolute inset-0 -z-10 bg-gradient-to-r from-noche/85 via-noche/50 to-noche/10" />
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_440px]">
          <Reveal>
            <h2 className="text-4xl font-extrabold sm:text-6xl">¿Qué esperas?</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85">
              Hoteles boutique, todo incluido y casas frente al mar, de Mismaloya a Guayabitos. Escoge fechas y compara precios.
            </p>
            <Link href="/guias/donde-hospedarse-en-puerto-vallarta" className="mt-6 inline-flex items-center gap-2 font-bold text-mango">
              ¿En qué zona me quedo? <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <BookingWidget src="portada" />
        </div>
      </section>

      <Carousel title="Imperdibles" lead="Los lugares que no te puedes perder en la bahía.">
        {TOP_DESTINATIONS.map((slug) => {
          const d = destinationBySlug(slug)!;
          return (
            <CarouselItem key={slug}>
              <DestinationCard d={d} sizes="300px" />
            </CarouselItem>
          );
        })}
        <CarouselItem>
          <Link href="/destinos" className="flex aspect-[4/5] flex-col items-center justify-center gap-3 rounded-[var(--radius-xl2)] bg-noche p-6 text-center font-display text-2xl font-bold text-white">
            Todos los destinos <ArrowRight className="h-7 w-7 text-mango" />
          </Link>
        </CarouselItem>
      </Carousel>

      <Facts />

      {/* Guías destacadas, en filas alternadas. */}
      <section className="bg-arena-2 py-24">
        <div className="wrap space-y-16">
          {FEATURED_GUIDES.map((slug, i) => {
            const a = articleBy('guias', slug)!;
            const p = photo(a.photo);
            return (
              <Reveal key={slug} className={`grid items-center gap-8 lg:grid-cols-2 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-xl2)]">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="rounded-[var(--radius-xl2)] bg-white p-8 sm:p-10">
                  <p className="eyebrow text-mango-2">{a.kicker}</p>
                  <h3 className="mt-3 text-3xl font-bold leading-tight">{a.title}</h3>
                  <p className="mt-4 leading-relaxed text-tinta">{a.description}</p>
                  <Link href={`/guias/${a.slug}`} className="mt-6 inline-flex items-center gap-3 font-bold">
                    Leer la guía <ArrowRight className="h-5 w-5 text-mango" />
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
            title="Recomendados"
            lead="Hoteles, restaurantes y tours que la gente de aquí sí recomienda."
            action={
              <Link href="/que-hacer" className="inline-flex items-center gap-2 font-bold">
                Ver todo <ArrowRight className="h-4 w-4 text-mango" />
              </Link>
            }
          />
          <PlaceGrid places={picks} />
        </section>
      )}

      {events.length > 0 && (
        <section className="wrap pb-12">
          <SectionTitle
            title="Esta semana en la bahía"
            action={
              <Link href="/eventos" className="inline-flex items-center gap-2 font-bold">
                Todos los eventos <ArrowRight className="h-4 w-4 text-mango" />
              </Link>
            }
          />
          <div className="grid gap-4 md:grid-cols-2">
            {events.map((e) => (
              <EventRow key={e.id} event={e} />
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
            <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold sm:text-5xl">Explora la bahía en el mapa</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">Todos los destinos y lugares de la guía, de Guayabitos a El Tuito, para armar tu viaje a tu manera.</p>
            <Link href="/mapa" className="btn mt-8">
              Abrir el mapa <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Planea tu viaje. */}
      <section className="wrap py-16">
        <div className="flex flex-wrap justify-center gap-5">
          {PLAN.map((t) => {
            const Icon = t.icon;
            return (
              <Link key={t.href} href={t.href} className="flex w-full items-center gap-5 rounded-[var(--radius-xl2)] bg-white px-6 py-5 ring-1 ring-linea transition-shadow hover:shadow-lg sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-0.85rem)]">
                <Icon aria-hidden strokeWidth={1.4} className={`h-12 w-12 shrink-0 ${t.color}`} />
                <span className={`font-display text-xl font-bold ${t.color}`}>{t.label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* La app. */}
      <section className="wrap py-12">
        <div className="grid items-center gap-10 overflow-hidden rounded-[var(--radius-hero)] bg-noche p-10 text-white sm:p-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow text-mango">La app</p>
            <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">Lleva la bahía en el bolsillo</h2>
            <p className="mt-4 max-w-lg text-white/80">
              {APP_NAME} tiene los mismos lugares y eventos que esta guía, con mapa, favoritos y avisos de lo que pasa esta semana. Gratis para iPhone.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={APP_STORE_URL} className="btn" rel="noopener">
                Descargar en App Store
              </a>
              <Link href="/app" className="btn-ghost">
                Conoce la app
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-[9/16] w-52 overflow-hidden rounded-[2.2rem] border-[6px] border-white/15 shadow-2xl">
            <Image src={photo('sayulita-dron').src} alt="" fill sizes="220px" className="object-cover" />
            <span className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 p-3 text-noche">
              <span className="block text-[0.65rem] font-bold uppercase tracking-wider text-mango-2">Sayulita</span>
              <span className="block font-display text-sm font-bold">Clase de surf al amanecer</span>
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
