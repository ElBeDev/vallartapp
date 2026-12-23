import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { CATEGORIES, catText, getPlaces, type CategoryKey } from '@/lib/data';
import { alternates, href, langOf, tr } from '@/lib/i18n';
import type { PhotoKey } from '@/lib/photos';
import { PhotoCard } from '@/components/Cards';
import { TourLinks } from '@/components/TourLinks';
import { TOUR_CATALOGS } from '@/lib/enlaces';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal

export async function generateMetadata({ params }: PageProps<'/[lang]/que-hacer'>): Promise<Metadata> {
  const lang = langOf(await params);
  const t = tr(lang);
  return {
    title: t('Qué hacer en Puerto Vallarta y la Riviera Nayarit', 'Things to do in Puerto Vallarta and the Riviera Nayarit'),
    description: t(
      'Hoteles, restaurantes, tours, yates, playas, bares, spas y compras en toda la Bahía de Banderas.',
      'Hotels, restaurants, tours, yachts, beaches, bars, spas and shopping all around Banderas Bay.',
    ),
    alternates: alternates(lang, '/que-hacer'),
  };
}

const CATEGORY_PHOTO: Record<CategoryKey, PhotoKey> = {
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

export default async function ThingsToDoPage({ params }: PageProps<'/[lang]/que-hacer'>) {
  const lang = langOf(await params);
  const t = tr(lang);
  const places = await getPlaces();
  const count = (key: CategoryKey) => places.filter((p) => p.category.key === key).length;
  return (
    <>
      <PageHero lang={lang} photoKey="malecon-palmeras" kicker={t('Qué hacer', 'Things to do')} title={t('Escoge tu plan', 'Pick your plan')} lead={t('Todo lo que hay en la bahía, de la lancha a la cena.', 'Everything the bay has to offer, from the boat ride to dinner.')} crumbs={[{ label: t('Qué hacer', 'Things to do'), href: '/que-hacer' }]} />
      <div className="wrap grid gap-6 py-20 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((c) => (
          <div key={c.key} className="flex flex-col overflow-hidden rounded-[var(--radius-xl2)] bg-white ring-1 ring-linea">
            <PhotoCard lang={lang} href={href(lang, `/que-hacer/${c.key}`)} photoKey={CATEGORY_PHOTO[c.key]} title={catText(c, lang).name} className="aspect-[16/10] rounded-none" sizes="(min-width: 1024px) 33vw, 100vw" />
            <div className="flex flex-1 flex-col p-5">
              <p className="text-tinta">{catText(c, lang).blurb}</p>
              <Link href={href(lang, `/que-hacer/${c.key}`)} className="mt-4 inline-flex items-center gap-2 font-bold">
                {count(c.key) > 0 ? t(`Ver ${count(c.key)} lugares`, `See ${count(c.key)} places`) : t('Ver', 'See')} <ArrowRight className="h-4 w-4 text-mango" />
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="wrap mb-16">
        <TourLinks lang={lang} keys={TOUR_CATALOGS} src="que-hacer" title={t('Reserva en línea', 'Book online')} lead={t('Los catálogos completos de tours, con pago y cancelación en línea.', 'The full tour catalogs, with online payment and cancellation.')} />
      </div>
    </>
  );
}
