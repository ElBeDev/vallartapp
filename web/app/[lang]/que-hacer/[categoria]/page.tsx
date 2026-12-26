import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BookingWidget } from '@/components/BookingWidget';
import { FilteredPlaces } from '@/components/FilteredPlaces';
import { PageHero } from '@/components/PageHero';
import { CATEGORIES, catText, categoryByKey, getPlacesBy, type CategoryKey } from '@/lib/data';
import { destinationsFor } from '@/lib/destinations';
import { alternates, langOf, tr } from '@/lib/i18n';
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
      </div>
    </>
  );
}
