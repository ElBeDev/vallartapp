import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Camera, Clock, Globe, MapPin, MessageCircle, Navigation, Phone, Star, Ticket } from 'lucide-react';
import { PlaceGrid } from '@/components/Cards';
import { PlacesMap } from '@/components/PlacesMap';
import { SectionTitle } from '@/components/PageHero';
import { placeCtas, type Channel } from '@/lib/cta';
import { catText, getPlace, getPlaces, getPlacesBy, priceLabel } from '@/lib/data';
import { alternates, href, langOf, tr } from '@/lib/i18n';
import { destinationBySlug } from '@/lib/destinations';
import { photo } from '@/lib/photos';
import { TOURS_BY_DESTINATION } from '@/lib/enlaces';
import { TourLinks } from '@/components/TourLinks';
import { SITE_URL } from '@/lib/site';
import { excerpt } from '@/lib/text';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal

export async function generateStaticParams() {
  return (await getPlaces()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/[lang]/lugar/[slug]'>): Promise<Metadata> {
  const prm = await params;
  const lang = langOf(prm);
  const p = await getPlace(prm.slug);
  if (!p) return { title: lang === 'en' ? 'Place not found' : 'Lugar no encontrado' };
  const dest = p.destination ? destinationBySlug(p.destination, lang) : undefined;
  return {
    title: `${p.name}${dest ? `, ${dest.name}` : ''}`,
    description: excerpt(p.description, 155) || `${catText(p.category, lang).singular} ${lang === 'en' ? 'in' : 'en'} ${dest?.name ?? 'Puerto Vallarta'}.`,
    alternates: alternates(lang, `/lugar/${p.slug}`),
    openGraph: p.photos[0] ? { images: [p.photos[0]] } : undefined,
  };
}

const ICONS: Record<Channel, typeof Globe> = { booking: Ticket, expedia: Ticket, whatsapp: MessageCircle, web: Globe, instagram: Camera, mapa: Navigation };

const SCHEMA_TYPE: Record<string, string> = { hoteles: 'Hotel', restaurantes: 'Restaurant', bares: 'BarOrPub', spas: 'DaySpa', compras: 'Store', playas: 'Beach', tours: 'TouristAttraction' };

export default async function PlacePage({ params }: PageProps<'/[lang]/lugar/[slug]'>) {
  const prm = await params;
  const lang = langOf(prm);
  const t = tr(lang);
  const h = (path: string) => href(lang, path);
  const place = await getPlace(prm.slug);
  if (!place) notFound();
  const ct = catText(place.category, lang);
  const dest = place.destination ? destinationBySlug(place.destination, lang) : undefined;
  const ctas = placeCtas(place, lang);
  const related = (await getPlacesBy({ destination: place.destination ?? undefined, category: place.destination ? undefined : place.category.key }))
    .filter((p) => p.id !== place.id)
    .sort((a, b) => Number(b.category.key === place.category.key) - Number(a.category.key === place.category.key))
    .slice(0, 4);
  const cover = place.photos[0];
  // Tours en línea de la zona en fichas de tours, lanchas y playas (nunca en bares: regla de Booking y
  // de las plataformas de tours con alcohol).
  const tourKeys = ['tours', 'yates', 'playas'].includes(place.category.key) && place.destination ? (TOURS_BY_DESTINATION[place.destination] ?? []).filter((k) => !k.startsWith('dc-') && !k.startsWith('expedia-')) : [];
  const fallback = photo(dest?.photo ?? 'bahia-de-banderas', lang);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': SCHEMA_TYPE[place.category.key] ?? 'LocalBusiness',
            name: place.name,
            description: place.description || undefined,
            url: `${SITE_URL}${h(`/lugar/${place.slug}`)}`,
            image: place.photos.length ? place.photos : undefined,
            telephone: place.phone ?? undefined,
            address: place.address ? { '@type': 'PostalAddress', streetAddress: place.address, addressCountry: 'MX' } : undefined,
            geo: place.lat && place.lng ? { '@type': 'GeoCoordinates', latitude: place.lat, longitude: place.lng } : undefined,
            aggregateRating: place.reviewCount > 0 ? { '@type': 'AggregateRating', ratingValue: place.rating, reviewCount: place.reviewCount } : undefined,
          }),
        }}
      />
      <section className="relative isolate flex min-h-[58vh] items-end overflow-hidden rounded-b-[var(--radius-hero)] bg-noche pb-10 pt-32 text-white">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt={place.name} className="hero-zoom absolute inset-0 -z-10 h-full w-full object-cover" />
        ) : (
          <Image src={fallback.src} alt={fallback.alt} fill priority sizes="100vw" className="hero-zoom -z-10 object-cover" />
        )}
        <span className="absolute inset-0 -z-10 bg-gradient-to-t from-noche/90 via-noche/30 to-noche/20" />
        <div className="wrap">
          <nav aria-label={t('Migas', 'Breadcrumb')} className="mb-4 flex flex-wrap gap-2 text-sm text-white/80">
            <Link href={h('/')}>{t('Inicio', 'Home')}</Link> <span aria-hidden>/</span>
            <Link href={h(`/que-hacer/${place.category.key}`)}>{ct.name}</Link>
            {dest && (
              <>
                <span aria-hidden>/</span> <Link href={h(`/destinos/${dest.slug}`)}>{dest.name}</Link>
              </>
            )}
          </nav>
          <p className="eyebrow text-mango">{ct.singular}</p>
          <h1 className="mt-2 max-w-4xl text-4xl font-extrabold leading-[1.02] sm:text-6xl">{place.name}</h1>
          <p className="mt-4 flex flex-wrap items-center gap-4 text-white/85">
            {place.rating > 0 && (
              <span className="flex items-center gap-1">
                <Star aria-hidden className="h-4 w-4 fill-mango text-mango" /> {place.rating.toFixed(1)}
                {place.reviewCount > 0 && <span className="text-white/60">({place.reviewCount})</span>}
              </span>
            )}
            <span>{priceLabel(place.priceRange, lang)}</span>
            {dest && (
              <span className="flex items-center gap-1">
                <MapPin aria-hidden className="h-4 w-4" /> {dest.name}
              </span>
            )}
            {place.isLgbtFriendly && <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-sm">LGBT+ friendly</span>}
          </p>
        </div>
      </section>

      <div className="wrap grid gap-12 py-14 lg:grid-cols-[1fr_380px]">
        <div>
          {place.description && (
            <div className="prose-vm">
              {place.description.split(/\n+/).map((p, i) => (
                <p key={i} className="!text-lg">
                  {p}
                </p>
              ))}
            </div>
          )}
          {place.photos.length > 1 && (
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {place.photos.slice(1, 7).map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
              ))}
            </div>
          )}
          {place.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {place.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-white px-3 py-1 text-sm text-tinta ring-1 ring-linea">
                  {tag}
                </span>
              ))}
            </div>
          )}
          {place.lat && place.lng && (
            <div className="mt-10">
              <PlacesMap label={t('Mapa', 'Map')} points={[{ id: place.id, name: place.name, href: h(`/lugar/${place.slug}`), subtitle: place.address ?? ct.singular, lat: place.lat, lng: place.lng }]} className="h-[320px]" />
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[var(--radius-xl2)] bg-white p-6 ring-1 ring-linea">
            <div className="space-y-3">
              {ctas.map((c) => {
                const Icon = ICONS[c.channel];
                return (
                  <a key={c.channel} href={c.href} target="_blank" rel={c.affiliate ? 'sponsored nofollow noopener' : 'noopener'} className={c.primary ? 'btn w-full' : 'btn-ghost w-full text-noche'}>
                    <Icon aria-hidden className="h-4 w-4" /> {c.label}
                  </a>
                );
              })}
            </div>
            <dl className="mt-6 space-y-3 border-t border-linea pt-5 text-sm">
              {place.address && (
                <div className="flex gap-3">
                  <dt className="sr-only">{t('Dirección', 'Address')}</dt>
                  <MapPin aria-hidden className="h-4 w-4 shrink-0 text-mango-2" />
                  <dd>{place.address}</dd>
                </div>
              )}
              {place.openHours && (
                <div className="flex gap-3">
                  <dt className="sr-only">{t('Horario', 'Hours')}</dt>
                  <Clock aria-hidden className="h-4 w-4 shrink-0 text-mango-2" />
                  <dd className="whitespace-pre-line">{place.openHours}</dd>
                </div>
              )}
              {place.phone && (
                <div className="flex gap-3">
                  <dt className="sr-only">{t('Teléfono', 'Phone')}</dt>
                  <Phone aria-hidden className="h-4 w-4 shrink-0 text-mango-2" />
                  <dd>
                    <a href={`tel:${place.phone.replace(/\s/g, '')}`} className="underline-offset-2 hover:underline">
                      {place.phone}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
            {ctas.some((c) => c.affiliate) && (
              <p className="mt-5 text-xs text-tinta">
                {t('Enlaces de afiliado: si reservas, recibimos una comisión sin costo extra para ti.', 'Affiliate links: if you book, we earn a commission at no extra cost to you.')}{' '}
                <Link href={`${h('/privacidad')}#afiliados`} className="underline">
                  {t('Más información', 'Learn more')}
                </Link>
                .
              </p>
            )}
          </div>
        </aside>
      </div>

      {tourKeys.length > 0 && (
        <div className="wrap mb-16">
          <TourLinks lang={lang} keys={tourKeys} src={`ficha-${place.slug}`} title={t('Más tours para reservar en línea', 'More tours to book online')} lead={lang === 'en' ? `Other options in ${dest?.name ?? 'the area'}, with online payment and cancellation.` : `Otras opciones en ${dest?.name ?? 'la zona'}, con pago y cancelación en línea.`} />
        </div>
      )}

      {related.length > 0 && (
        <section className="wrap">
          <SectionTitle title={dest ? `${t('Más en', 'More in')} ${dest.name}` : `${t('Más', 'More')} ${ct.name.toLowerCase()}`} />
          <PlaceGrid places={related} lang={lang} />
        </section>
      )}
    </>
  );
}
