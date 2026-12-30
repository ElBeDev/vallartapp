import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { BookingWidget } from '@/components/BookingWidget';
import { FaqBlock } from '@/components/FaqBlock';
import { FilteredPlaces } from '@/components/FilteredPlaces';
import { PageHero } from '@/components/PageHero';
import { CATEGORIES, catText, categoryByKey, getPlacesBy, type CategoryKey, type Place } from '@/lib/data';
import { destinationsFor } from '@/lib/destinations';
import { alternates, href, langOf, tr, type Lang } from '@/lib/i18n';
import { LINKS_BY_CATEGORY } from '@/lib/enlaces';
import { TourLinks } from '@/components/TourLinks';
import type { PhotoKey } from '@/lib/photos';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal
export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ categoria: c.key }));
}

const HERO: Record<CategoryKey, PhotoKey> = {
  hoteles: 'nuevo-vallarta',
  restaurantes: 'pescado-zarandeado',
  tours: 'islas-marietas',
  yates: 'marina-vallarta',
  playas: 'mismaloya',
  bares: 'malecon-atardecer',
  spas: 'san-pancho',
  compras: 'sayulita-pueblo',
  'renta-de-autos': 'rio-ameca',
};

export async function generateMetadata({ params }: PageProps<'/[lang]/que-hacer/[categoria]'>): Promise<Metadata> {
  const p = await params;
  const lang = langOf(p);
  const c = categoryByKey(p.categoria);
  if (!c) return {};
  const ct = catText(c, lang);
  // Google muestra unos 150 caracteres: la frase corta del listado se quedaba en 45 y no decía ni la ciudad.
  const description =
    ct.blurb.length >= 70
      ? ct.blurb
      : lang === 'en'
        ? `${ct.name} in Puerto Vallarta and the Riviera Nayarit. ${ct.blurb} What each place offers, where it is and how to get in touch.`
        : `${ct.name} en Puerto Vallarta y la Riviera Nayarit. ${ct.blurb} Qué ofrece cada lugar, dónde está y cómo contactarlo.`;
  return {
    title: lang === 'en' ? `${ct.name} in Puerto Vallarta and the Riviera Nayarit` : `${ct.name} en Puerto Vallarta y la Riviera Nayarit`,
    description,
    alternates: alternates(lang, `/que-hacer/${c.key}`),
  };
}

export default async function CategoryPage({ params }: PageProps<'/[lang]/que-hacer/[categoria]'>) {
  const p = await params;
  const lang = langOf(p);
  const t = tr(lang);
  const c = categoryByKey(p.categoria);
  if (!c) notFound();
  const ct = catText(c, lang);
  const places = await getPlacesBy({ category: c.key });

  return (
    <>
      <PageHero lang={lang} photoKey={HERO[c.key]} kicker={t('Qué hacer', 'Things to do')} title={`${ct.name} ${t('en la bahía', 'around the bay')}`} lead={ct.blurb} crumbs={[{ label: t('Qué hacer', 'Things to do'), href: '/que-hacer' }, { label: ct.name, href: `/que-hacer/${c.key}` }]} />
      <div className="wrap py-16">
        {c.key === 'hoteles' && (
          <div className="mb-14 grid items-center gap-8 rounded-[var(--radius-hero)] bg-noche p-8 text-white sm:p-12 lg:grid-cols-[1fr_420px]">
            <div>
              <h2 className="text-3xl font-extrabold sm:text-4xl">{t('Compara precios por fecha', 'Compare prices by date')}</h2>
              <p className="mt-3 max-w-md text-white/80">{t('Escoge el destino y tus fechas: te mostramos la disponibilidad de toda la zona.', 'Pick a destination and your dates to see availability across the area.')}</p>
            </div>
            <BookingWidget compact lang={lang} src="que-hacer-hoteles" />
          </div>
        )}
        {LINKS_BY_CATEGORY[c.key] && (
          <div className="mb-14">
            <TourLinks
              lang={lang}
              keys={LINKS_BY_CATEGORY[c.key]}
              src={`que-hacer-${c.key}`}
              title={c.key === 'bares' ? t('Tu regreso y otros planes', 'Your ride back and other plans') : t('Reserva en línea', 'Book online')}
              lead={
                c.key === 'tours'
                  ? t('Los catálogos completos de tours en Puerto Vallarta y la Riviera Nayarit, con pago y cancelación en línea.', 'The full tour catalogs for Puerto Vallarta and the Riviera Nayarit, with online payment and cancellation.')
                  : c.key === 'renta-de-autos'
                    ? t('Compara autos en el aeropuerto o deja listo tu traslado.', 'Compare cars at the airport or sort out your transfer.')
                    : c.key === 'bares'
                      ? t('Transporte para volver y recorridos con guía por la bahía.', 'A ride back and guided tours around the bay.')
                      : t('Actividades de la bahía que puedes reservar en línea.', 'Activities around the bay you can book online.')
              }
            />
          </div>
        )}
        <FilteredPlaces
          lang={lang}
          places={places}
          destinations={destinationsFor(lang).map((d) => ({ slug: d.slug, name: d.name }))}
          empty={t('Estamos cargando los lugares de esta categoría. Mientras, explora los destinos o descarga la app.', 'We’re still adding places in this category. In the meantime, explore the destinations or get the app.')}
        />
        {c.key === 'restaurantes' && (
          <div className="mt-20">
            <FaqBlock title={t('Dónde comer según lo que buscas', 'Where to eat, by what you’re after')} faqs={foodFaqs(places, lang)} />
            <p className="mt-6">
              <Link href={href(lang, '/guias/donde-comer-en-puerto-vallarta')} className="font-bold underline">
                {t('Guía: dónde comer en Puerto Vallarta', 'Guide: where to eat in Puerto Vallarta')}
              </Link>
            </p>
          </div>
        )}
      </div>
    </>
  );
}

/** Preguntas de la lista de restaurantes, armadas con las fichas corroboradas y sus etiquetas: nada escrito a mano. */
function foodFaqs(places: Place[], lang: Lang): { q: string; a: string }[] {
  const en = lang === 'en';
  const ok = places.filter((p) => p.verified);
  const zones = new Map(destinationsFor(lang).map((d) => [d.slug, d]));
  const zone = (p: Place) => (p.destination ? zones.get(p.destination) : undefined);
  const list = (items: string[]) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} ${en ? 'and' : 'y'} ${items[items.length - 1]}` : (items[0] ?? ''));
  const named = (ps: Place[], max = 7) => list(ps.slice(0, max).map((p) => (zone(p) ? `${p.name} (${zone(p)!.name})` : p.name)));
  const tagged = (tag: string) => ok.filter((p) => p.tags.includes(tag));
  const city = (ps: Place[]) => ps.filter((p) => zone(p)?.region === 'puerto-vallarta');
  const riviera = ok.filter((p) => zone(p) && zone(p)!.region !== 'puerto-vallarta');
  const counts = [...ok.reduce((m, p) => (zone(p) ? m.set(zone(p)!.name, (m.get(zone(p)!.name) ?? 0) + 1) : m), new Map<string, number>())].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const rows: [string, string, Place[]][] = en
    ? [
        ['Where can I eat good tacos in Puerto Vallarta?', 'Checked taquerias and taco spots:', city(tagged('tacos'))],
        ['Where should I go for seafood?', 'Among the places we have checked:', tagged('mariscos')],
        ['Which restaurants are on the beach or facing the sea?', 'These have sea views or tables on the sand:', tagged('frente al mar')],
        ['Where can I have breakfast?', 'These serve breakfast:', city(tagged('desayunos'))],
        ['Which restaurants are in the Riviera Nayarit?', 'North of Puerto Vallarta:', riviera],
      ]
    : [
        ['¿Dónde comer buenos tacos en Puerto Vallarta?', 'Taquerías y lugares de tacos que ya revisamos:', city(tagged('tacos'))],
        ['¿Dónde comer mariscos?', 'De los que ya revisamos:', tagged('mariscos')],
        ['¿Qué restaurantes están frente al mar?', 'Con vista al mar o mesas en la arena:', tagged('frente al mar')],
        ['¿Dónde desayunar?', 'Estos sirven desayuno:', city(tagged('desayunos'))],
        ['¿Qué restaurantes hay en la Riviera Nayarit?', 'Al norte de Puerto Vallarta:', riviera],
      ];
  const out = rows.filter(([, , ps]) => ps.length >= 2).map(([q, lead, ps]) => ({ q, a: `${lead} ${named(ps)}.` }));
  if (counts.length >= 3)
    out.unshift({
      q: en ? 'Which area has the most restaurants?' : '¿En qué zona hay más restaurantes?',
      a: en ? `Among the ones we have checked: ${list(counts.map(([n, k]) => `${n} (${k})`))}.` : `De los que ya revisamos: ${list(counts.map(([n, k]) => `${n} (${k})`))}.`,
    });
  return out;
}
