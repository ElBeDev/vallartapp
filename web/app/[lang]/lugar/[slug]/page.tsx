import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Camera, Clock, Globe, Info, MapPin, MessageCircle, Navigation, Phone, Star, Ticket, Users } from 'lucide-react';
import { PlaceGrid } from '@/components/Cards';
import { PlacesMap } from '@/components/PlacesMap';
import { SectionTitle } from '@/components/PageHero';
import { placeCtas, type Channel } from '@/lib/cta';
import { catText, getPlace, getPlaces, getPlacesBy, placeDescription, priceLabel, type CategoryKey, type Place } from '@/lib/data';
import { alternates, href, langOf, tr, type Lang } from '@/lib/i18n';
import { destinationBySlug, type Destination } from '@/lib/destinations';
import { photo } from '@/lib/photos';
import { linksForPlace } from '@/lib/enlaces';
import { TourLinks } from '@/components/TourLinks';
import { StayDates } from '@/components/StayDates';
import { STAY_NEARBY_CATEGORIES, StayNearby, staysNear } from '@/components/StayNearby';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { PLACE_TITLE_EN } from '@/lib/titulos';
import { metaDescription, slugify } from '@/lib/text';
import { FaqBlock } from '@/components/FaqBlock';
import { placeDetail } from '@/lib/lugares-detalle';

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
  const seo = p.verified ? placeDetail(p.slug, lang)?.seo : undefined;
  return {
    title: seo ? { absolute: seo.title } : placeTitle(p, dest, lang),
    description: seo?.description ?? (metaDescription(placeDescription(p, lang)) || `${catText(p.category, lang).singular} ${lang === 'en' ? 'in' : 'en'} ${dest?.name ?? 'Puerto Vallarta'}.`),
    alternates: alternates(lang, `/lugar/${p.slug}`),
    // Sin foto propia, la misma del destino que abre la ficha. `openGraph: undefined` borraría la del layout.
    openGraph: { images: [p.photos[0] ?? photo(dest?.photo ?? 'bahia-de-banderas', lang).src] },
    // Solo las fichas corroboradas van a Google (plan de fichas): las demás se ven, pero no se indexan.
    ...(!p.verified && { robots: { index: false, follow: true } }),
  };
}

// Search Console (dic 2026): fichas con cientos de apariciones y casi ningún clic ("tuna azul", "la santa puerto
// vallarta", "colibri cocktail bar"). El título solo decía "Tuna Azul, Zona Romántica": ni qué es ni la ciudad que
// la gente escribe. Ahora dice las dos cosas y, si la ficha está corroborada y lo trae, teléfono y horario.
// Google corta cerca de los 60 caracteres: si con la marca no cabe, va sin ella; si tampoco, sin los extras.
const MAX_TITLE = 62;
const TITLE_KIND: CategoryKey[] = ['hoteles', 'restaurantes', 'bares', 'spas', 'compras'];
function placeTitle(p: Place, dest: Destination | undefined, lang: Lang): string | { absolute: string } {
  const en = lang === 'en';
  const city = !dest || dest.region === 'puerto-vallarta' ? 'Puerto Vallarta' : dest.name;
  const kind = catText(p.category, lang).singular;
  const saysKind = slugify(p.name).split('-').includes(slugify(kind));
  const saysCity = slugify(p.name).includes(slugify(city));
  const at = saysCity ? '' : ` ${en ? 'in' : 'en'} ${city}`;
  // "Hotel Mousai en Puerto Vallarta", "Tuna Azul · Restaurante en Puerto Vallarta", "Playa Camarones, Puerto Vallarta".
  const own = en ? PLACE_TITLE_EN[p.slug] : undefined;
  const base = own ? own : saysCity ? p.name : saysKind ? `${p.name}${at}` : TITLE_KIND.includes(p.category.key) ? `${p.name} · ${kind}${at}` : `${p.name}, ${city}`;
  const extras = p.verified ? ([p.phone && (en ? 'phone' : 'teléfono'), p.openHours && (en ? 'hours' : 'horario')].filter(Boolean) as string[]) : [];
  for (const text of extras.length ? [`${base}: ${extras.join(en ? ' and ' : ' y ')}`, base] : [base]) {
    if (`${text} · ${SITE_NAME}`.length <= MAX_TITLE) return text;
    if (text.length <= MAX_TITLE) return { absolute: text };
  }
  return { absolute: base };
}

const ICONS: Record<Channel, typeof Globe> = {
  booking: Ticket,
  expedia: Ticket,
  hotelscom: Ticket,
  vrbo: Ticket,
  civitatis: Ticket,
  getyourguide: Ticket,
  viator: Ticket,
  suntransfers: Ticket,
  discovercars: Ticket,
  whatsapp: MessageCircle,
  web: Globe,
  instagram: Camera,
  facebook: Globe,
  mapa: Navigation,
};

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
  // Hoteles: los botones de reserva (y el WhatsApp) van con el selector de fechas, como en Tequis.
  const stayCtas = ctas.filter((c) => c.stay);
  const otherCtas = ctas.filter((c) => !c.stay);
  const stays = STAY_NEARBY_CATEGORIES.includes(place.category.key) ? staysNear(await getPlaces(), place.lat && place.lng ? { lat: place.lat, lng: place.lng } : null, place.id) : [];
  const related = (await getPlacesBy({ destination: place.destination ?? undefined, category: place.destination ? undefined : place.category.key }))
    .filter((p) => p.id !== place.id)
    .sort((a, b) => Number(b.category.key === place.category.key) - Number(a.category.key === place.category.key))
    .slice(0, 4);
  const cover = place.photos[0];
  // Tours, comida o autos de la zona (lib/enlaces.ts).
  const outKeys = linksForPlace({ slug: place.slug, name: place.name, category: place.category.key, destination: place.destination, links: place.links });
  const zone = dest?.name ?? 'Puerto Vallarta';
  const outText =
    place.category.key === 'hoteles'
      ? { title: t('¿Necesitas transporte?', 'Need a ride?'), lead: t('Acuérdalo por Messenger antes de tu viaje.', 'Arrange it on Messenger before your trip.') }
      : place.category.key === 'renta-de-autos'
        ? { title: t('Compara precios de renta', 'Compare rental prices'), lead: t('Autos en el aeropuerto de Puerto Vallarta y traslados, con reserva en línea.', 'Cars at the Puerto Vallarta airport and transfers you can book online.') }
        : place.category.key === 'bares'
          ? { title: t('Tu regreso y otros planes', 'Your ride back and other plans'), lead: t(`Transporte para volver y recorridos con guía en ${zone} y sus alrededores.`, `A ride back and guided tours in and around ${zone}.`) }
          : place.category.key === 'restaurantes'
            ? { title: t('También puedes reservar', 'You can also book'), lead: t(`Recorridos con guía en ${zone} y sus alrededores, con reserva en línea.`, `Guided tours in and around ${zone} you can book online.`) }
            : { title: t('Más tours para reservar en línea', 'More tours to book online'), lead: t(`Otras opciones en ${zone}, con pago y cancelación en línea.`, `Other options in ${zone}, with online payment and cancellation.`) };
  const fallback = photo(dest?.photo ?? 'bahia-de-banderas', lang);
  const description = placeDescription(place, lang);
  const credits = place.photoCredits.filter((c) => place.photos.includes(c.url));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': SCHEMA_TYPE[place.category.key] ?? 'LocalBusiness',
            name: place.name,
            description: description || undefined,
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
          {!place.verified && (
            <p className="mb-6 flex gap-3 rounded-2xl bg-arena-2 p-4 text-sm text-tinta">
              <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-mango-2" />
              {t('Estamos revisando esta ficha. Confirma horarios, precios y datos de contacto directamente con el lugar antes de ir.', 'We are still reviewing this listing. Please confirm hours, prices and contact details directly with the place before you go.')}
            </p>
          )}
          {description && (
            <div className="prose-vm">
              {description.split(/\n+/).map((p, i) => (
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
          {credits.length > 0 && (
            <p className="mt-4 text-xs text-tinta">
              {t('Fotos', 'Photos')}:{' '}
              {credits.map((c, i) => (
                <span key={c.url}>
                  {i > 0 && ' · '}
                  <a href={c.source} target="_blank" rel="noopener" className="underline">
                    {c.author}
                  </a>{' '}
                  ({c.license})
                </span>
              ))}
            </p>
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
            {stayCtas.length > 0 && (
              <div className="mb-5 border-b border-linea pb-5">
                <h2 className="mb-3 font-display text-xl font-bold">{t('Reserva tu estancia', 'Book your stay')}</h2>
                <StayDates lang={lang}>
                  <div className="space-y-3">
                    {stayCtas.map((c) => {
                      const Icon = ICONS[c.channel];
                      return (
                        // data-stay: StayDates le agrega las fechas del viaje. Sin noreferrer: las redes de afiliados revisan el origen.
                        <a key={c.channel} href={c.href} data-stay="" target="_blank" rel={c.affiliate ? 'sponsored nofollow noopener' : 'noopener'} className={c.primary ? 'btn w-full' : 'btn-ghost w-full text-noche'}>
                          <Icon aria-hidden className="h-4 w-4" /> {c.label}
                        </a>
                      );
                    })}
                  </div>
                </StayDates>
              </div>
            )}
            <div className="space-y-3">
              {otherCtas.map((c) => {
                const Icon = ICONS[c.channel];
                return (
                  <a key={c.channel} href={c.href} target="_blank" rel={c.affiliate ? 'sponsored nofollow noopener' : 'noopener'} className={c.primary ? 'btn w-full' : 'btn-ghost w-full text-noche'}>
                    <Icon aria-hidden className="h-4 w-4" /> {c.label}
                  </a>
                );
              })}
            </div>
            <dl className="mt-6 space-y-3 border-t border-linea pt-5 text-sm">
              {place.operator && (
                <div className="flex gap-3">
                  <dt className="sr-only">{t('Operador', 'Operator')}</dt>
                  <Users aria-hidden className="h-4 w-4 shrink-0 text-mango-2" />
                  <dd>
                    {t('Lo opera', 'Run by')} {place.operator}
                  </dd>
                </div>
              )}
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

      {place.verified && placeDetail(place.slug, lang) && (
        <div className="wrap mb-16">
          <FaqBlock title={t(`Lo que más preguntan de ${place.name}`, `What people ask about ${place.name}`)} faqs={placeDetail(place.slug, lang)!.faqs} />
        </div>
      )}

      {outKeys.length > 0 && (
        <div className="wrap mb-16">
          <TourLinks lang={lang} keys={outKeys} src={`ficha-${place.slug}`} title={outText.title} lead={outText.lead} />
        </div>
      )}

      <StayNearby stays={stays} src={`ficha-${place.slug}`} lang={lang} />

      {related.length > 0 && (
        <section className="wrap">
          <SectionTitle title={dest ? `${t('Más en', 'More in')} ${dest.name}` : `${t('Más', 'More')} ${ct.name.toLowerCase()}`} />
          <PlaceGrid places={related} lang={lang} />
        </section>
      )}
    </>
  );
}
