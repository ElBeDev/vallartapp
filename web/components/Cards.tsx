import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Repeat, Star } from 'lucide-react';
import { catText, eventText, placeDescription, priceLabel, type EventItem, type Place } from '@/lib/data';
import { destinationBySlug, type Destination } from '@/lib/destinations';
import { href, tr, type Lang } from '@/lib/i18n';
import { photo, type PhotoKey } from '@/lib/photos';
import { dayBadge, eventWhen, excerpt } from '@/lib/text';

/** Tarjeta de foto con título encima (destinos, rutas, guías). */
export function PhotoCard({
  href: link,
  photoKey,
  title,
  kicker,
  sizes = '(min-width: 1024px) 25vw, 70vw',
  className = 'aspect-[4/5]',
  lang = 'es',
}: {
  lang?: Lang;
  href: string;
  photoKey: PhotoKey;
  title: string;
  kicker?: string;
  sizes?: string;
  className?: string;
}) {
  const p = photo(photoKey, lang);
  return (
    <Link href={link} className={`group relative block overflow-hidden rounded-[var(--radius-xl2)] bg-noche ${className}`}>
      <Image src={p.src} alt={p.alt} fill sizes={sizes} className="object-cover transition-transform duration-700 ease-[var(--ease-suave)] group-hover:scale-105" />
      <span className="absolute inset-0 bg-gradient-to-t from-noche/85 via-noche/10 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 p-5 text-white">
        {kicker && <span className="eyebrow mb-1 block text-mango">{kicker}</span>}
        <span className="block font-display text-xl font-bold leading-tight sm:text-2xl">{title}</span>
      </span>
    </Link>
  );
}

export function DestinationCard({ d, sizes, lang = 'es' }: { d: Destination; sizes?: string; lang?: Lang }) {
  return <PhotoCard href={href(lang, `/destinos/${d.slug}`)} photoKey={d.photo} title={d.name} kicker={d.distance} sizes={sizes} lang={lang} />;
}

/** Ficha de un lugar de la base. Las fotos de la base son externas: <img> normal. */
export function PlaceCard({ place, lang = 'es' }: { place: Place; lang?: Lang }) {
  const t = tr(lang);
  const dest = place.destination ? destinationBySlug(place.destination, lang) : undefined;
  const cover = place.photos[0];
  return (
    <Link href={href(lang, `/lugar/${place.slug}`)} className="group flex flex-col overflow-hidden rounded-[var(--radius-xl2)] bg-white ring-1 ring-linea transition-shadow hover:shadow-lg">
      <span className="relative block aspect-[4/3] overflow-hidden bg-arena-2">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : dest ? (
          <Image src={photo(dest.photo).src} alt="" fill sizes="(min-width: 1024px) 25vw, 90vw" className="object-cover opacity-80" />
        ) : null}
        {(place.isPremium || place.isFeatured) && (
          <span className="absolute left-3 top-3 rounded-full bg-mango px-2.5 py-1 text-[0.7rem] font-bold text-noche">{place.isPremium ? t('Recomendado', 'Recommended') : t('Destacado', 'Featured')}</span>
        )}
      </span>
      <span className="flex flex-1 flex-col p-4">
        <span className="eyebrow text-mango-2">{catText(place.category, lang).singular}</span>
        <span className="mt-1 font-display text-lg font-bold leading-snug">{place.name}</span>
        <span className="mt-1 line-clamp-2 text-sm text-tinta">{excerpt(placeDescription(place, lang), 110)}</span>
        <span className="mt-auto flex items-center gap-3 pt-3 text-xs text-tinta">
          {dest && (
            <span className="flex items-center gap-1">
              <MapPin aria-hidden className="h-3.5 w-3.5" /> {dest.name}
            </span>
          )}
          {place.rating > 0 && (
            <span className="flex items-center gap-1">
              <Star aria-hidden className="h-3.5 w-3.5 fill-mango text-mango" /> {place.rating.toFixed(1)}
            </span>
          )}
          <span>{priceLabel(place.priceRange, lang)}</span>
        </span>
      </span>
    </Link>
  );
}

export function PlaceGrid({ places, empty, lang = 'es' }: { places: Place[]; empty?: string; lang?: Lang }) {
  if (places.length === 0) {
    return empty ? <p className="rounded-2xl bg-white p-6 text-tinta ring-1 ring-linea">{empty}</p> : null;
  }
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {places.map((p) => (
        <PlaceCard key={p.id} place={p} lang={lang} />
      ))}
    </div>
  );
}

/** `photoKey`: foto del destino a la izquierda, con la fecha encima (portada). */
export function EventRow({ event, lang = 'es', photoKey }: { event: EventItem; lang?: Lang; photoKey?: PhotoKey }) {
  const b = dayBadge(event.start, lang);
  const dest = event.destination ? destinationBySlug(event.destination, lang) : undefined;
  const text = eventText(event, lang);
  return (
    <Link href={href(lang, `/eventos/${event.slug}`)} className={`group flex rounded-[var(--radius-xl2)] bg-white ring-1 ring-linea transition-shadow hover:shadow-lg ${photoKey ? 'min-h-36 items-center gap-5 overflow-hidden pr-5' : 'gap-4 p-4'}`}>
      {photoKey && (
        <span className="relative w-32 shrink-0 self-stretch overflow-hidden sm:w-44">
          <Image src={photo(photoKey).src} alt={photo(photoKey, lang).alt} fill sizes="180px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        </span>
      )}
      <span className={`${photoKey ? '-ml-13' : ''} relative flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-noche text-white`}>
        {event.isRecurring ? (
          // Los que se repiten no tienen "un" día: el ícono y la periodicidad lo dicen.
          <Repeat aria-label={lang === 'en' ? 'Recurring' : 'Se repite'} className="h-7 w-7 text-mango" />
        ) : (
          <>
            <span className="font-display text-2xl font-bold leading-none">{b.day}</span>
            <span className="eyebrow mt-1 text-mango">{b.month}</span>
          </>
        )}
      </span>
      <span className={`min-w-0 ${photoKey ? 'py-3' : ''}`}>
        <span className="block font-display text-lg font-bold leading-snug group-hover:text-mango-2">{text.title}</span>
        <span className="mt-1 block text-sm text-tinta">
          {text.recurrence ?? eventWhen(event, lang, true)}
          {dest ? ` · ${dest.name}` : ''}
          {event.isFree ? (lang === 'en' ? ' · Free' : ' · Gratis') : ''}
        </span>
      </span>
    </Link>
  );
}
