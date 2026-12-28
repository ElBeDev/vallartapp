import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CalendarDays, MapPin, Ticket, User } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { eventText, getEvents, type EventItem } from '@/lib/data';
import { destinationBySlug } from '@/lib/destinations';
import { alternates, href, langOf, LOCALE, tr, type Lang } from '@/lib/i18n';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { eventDates, eventIso, eventWhen, excerpt, slugify } from '@/lib/text';
import { TourLinks } from '@/components/TourLinks';
import { linksForEvent } from '@/lib/enlaces';

export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal

async function getEvent(slug: string) {
  return (await getEvents()).find((e) => e.slug === slug);
}

export async function generateMetadata({ params }: PageProps<'/[lang]/eventos/[slug]'>): Promise<Metadata> {
  const p = await params;
  const lang = langOf(p);
  const e = await getEvent(p.slug);
  if (!e) return { title: lang === 'en' ? 'Event not found' : 'Evento no encontrado' };
  const text = eventText(e, lang);
  return { title: eventTitle(e, lang), description: excerpt(text.description, 155), alternates: alternates(lang, `/eventos/${e.slug}`) };
}

// Search Console (dic 2026): "life fest puerto vallarta" salió 800 veces en el lugar 8 y casi nadie entró. Quien busca un
// evento quiere la fecha, los boletos o el horario: el título los dice, solo si la página los trae. Sin la marca si no cabe.
const MAX_TITLE = 65;
function eventTitle(e: EventItem, lang: Lang): string | { absolute: string } {
  const en = lang === 'en';
  const { title, recurrence } = eventText(e, lang);
  let full = title;
  if (e.isRecurring) {
    const zone = (e.destination && destinationBySlug(e.destination, lang)) || undefined;
    const city = !zone || zone.region === 'puerto-vallarta' ? 'Puerto Vallarta' : zone.name;
    const place = slugify(title).includes(slugify(city)) ? title : `${title}, ${city}`;
    full = recurrence && /\d/.test(recurrence) ? `${place}: ${en ? 'days and hours' : 'días y horario'}` : place;
    if (full.length > MAX_TITLE) full = place;
  } else {
    full = `${title}: ${eventDates(e, lang)}`;
    const tickets = `${full}${en ? ' and tickets' : ' y boletos'}`;
    if (e.ticketUrl && e.isFree === false && tickets.length <= MAX_TITLE) full = tickets;
    if (full.length > MAX_TITLE + 8) full = title;
  }
  return `${full} · ${SITE_NAME}`.length <= MAX_TITLE ? full : { absolute: full };
}

export default async function EventPage({ params }: PageProps<'/[lang]/eventos/[slug]'>) {
  const p = await params;
  const lang = langOf(p);
  const t = tr(lang);
  const e = await getEvent(p.slug);
  if (!e) notFound();
  const dest = e.destination ? destinationBySlug(e.destination, lang) : undefined;
  const text = eventText(e, lang);
  const when = text.recurrence ?? eventWhen(e, lang);
  const iso = eventIso(e);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Event',
            name: text.title,
            description: text.description || undefined,
            startDate: iso.start,
            endDate: iso.end ?? undefined,
            url: `${SITE_URL}${href(lang, `/eventos/${e.slug}`)}`,
            image: e.photos.length ? e.photos : undefined,
            location: { '@type': 'Place', name: dest?.name ?? 'Puerto Vallarta', address: e.address ?? dest?.name ?? 'Puerto Vallarta, Jalisco' },
            organizer: e.organizer ? { '@type': 'Organization', name: e.organizer } : undefined,
            isAccessibleForFree: e.isFree ?? undefined,
          }),
        }}
      />
      <PageHero lang={lang} photoKey={dest?.photo ?? 'malecon-atardecer'} kicker={t('Evento', 'Event')} title={text.title} crumbs={[{ label: t('Eventos', 'Events'), href: '/eventos' }]} />
      <div className="wrap grid gap-12 py-14 lg:grid-cols-[1fr_360px]">
        <div>
          {e.photos[0] && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={e.photos[0]} alt="" className="mb-8 aspect-[16/9] w-full rounded-[var(--radius-xl2)] object-cover" />
          )}
          <div className="prose-vm">
            {text.description.split(/\n+/).map((para, i) => (
              <p key={i} className="!text-lg">
                {para}
              </p>
            ))}
          </div>
        </div>
        <aside className="space-y-4 rounded-[var(--radius-xl2)] bg-white p-6 ring-1 ring-linea lg:self-start">
          <p className="flex gap-3">
            <CalendarDays aria-hidden className="h-5 w-5 shrink-0 text-mango-2" />
            <span className="first-letter:uppercase">{when}</span>
          </p>
          {(e.address || dest) && (
            <p className="flex gap-3">
              <MapPin aria-hidden className="h-5 w-5 shrink-0 text-mango-2" />
              <span>{[e.address, dest?.name].filter(Boolean).join(' · ')}</span>
            </p>
          )}
          {e.organizer && (
            <p className="flex gap-3">
              <User aria-hidden className="h-5 w-5 shrink-0 text-mango-2" />
              <span>{e.organizer}</span>
            </p>
          )}
          {e.isFree !== null && (
            <p className="flex gap-3">
              <Ticket aria-hidden className="h-5 w-5 shrink-0 text-mango-2" />
              <span>{e.isFree ? t('Entrada libre', 'Free entry') : e.ticketPrice ? `${t('Desde', 'From')} $${e.ticketPrice.toLocaleString(LOCALE[lang])} MXN` : t('Con boleto', 'Ticketed')}</span>
            </p>
          )}
          {e.ticketUrl && (
            <a href={e.ticketUrl} target="_blank" rel="noopener" className="btn w-full">
              {t('Comprar boletos', 'Buy tickets')}
            </a>
          )}
        </aside>
      </div>
      <div className="wrap mb-16">
        <TourLinks lang={lang} keys={linksForEvent(e.destination)} src={`evento-${e.slug}`} title={t('Qué más hacer esos días', 'What else to do while you’re here')} lead={t('Tours de la zona con reserva en línea.', 'Local tours you can book online.')} />
      </div>
    </>
  );
}
