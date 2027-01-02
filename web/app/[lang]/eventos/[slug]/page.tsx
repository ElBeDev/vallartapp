import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CalendarDays, MapPin, Ticket, User } from 'lucide-react';
import Link from 'next/link';
import { BookingWidget } from '@/components/BookingWidget';
import { EventRow } from '@/components/Cards';
import { PageHero, SectionTitle } from '@/components/PageHero';
import { hotelSearchFor } from '@/lib/afiliados';
import { eventText, getEvents, type EventItem } from '@/lib/data';
import { destinationBySlug } from '@/lib/destinations';
import { eventDetail } from '@/lib/eventos-detalle';
import { eventHotels } from '@/lib/hoteles-evento';
import { alternates, href, langOf, LOCALE, tr, type Lang } from '@/lib/i18n';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { eventDates, eventIso, eventWhen, formatDate, metaDescription, slugify } from '@/lib/text';
import { TourLinks } from '@/components/TourLinks';
import { linksForEvent } from '@/lib/enlaces';
import { EVENT_TITLE_ES } from '@/lib/titulos';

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
  const seo = eventDetail(e.slug, lang)?.seo;
  return { title: seo ? { absolute: seo.title } : eventTitle(e, lang), description: seo?.description ?? metaDescription(text.description), alternates: alternates(lang, `/eventos/${e.slug}`) };
}

// Search Console (dic 2026): "life fest puerto vallarta" salió 800 veces en el lugar 8 y casi nadie entró. Quien busca un
// evento quiere la fecha, los boletos o el horario: el título los dice, solo si la página los trae. Sin la marca si no cabe.
const MAX_TITLE = 65;
function eventTitle(e: EventItem, lang: Lang): string | { absolute: string } {
  const en = lang === 'en';
  const { title, recurrence } = eventText(e, lang);
  const own = en ? undefined : EVENT_TITLE_ES[e.slug];
  let full = own ?? title;
  if (own) {
    // Mercado con nombre en inglés: el título en español ya dice qué es y qué día (lib/titulos.ts).
  } else if (e.isRecurring) {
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
  const all = await getEvents();
  const e = all.find((x) => x.slug === p.slug);
  if (!e) notFound();
  const detail = eventDetail(e.slug, lang);
  // Los de fecha más cercana a este: la gente que viaja por un evento ve qué más hay, y Google y Bing llegan a todos.
  const near = all
    .filter((x) => x.id !== e.id && !x.isRecurring)
    .sort((a, b) => Math.abs(Date.parse(a.start) - Date.parse(e.start)) - Math.abs(Date.parse(b.start) - Date.parse(e.start)))
    .slice(0, 4)
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
  const dest = e.destination ? destinationBySlug(e.destination, lang) : undefined;
  const stayOn = eventHotels(e);
  const hotels = stayOn ? hotelSearchFor(e.destination ?? 'centro', dest?.name ?? 'Puerto Vallarta') : undefined;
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
            performer: detail?.lineup?.names.map((name) => ({ '@type': 'MusicGroup', name })),
            offers: e.ticketUrl && e.ticketPrice ? { '@type': 'Offer', url: e.ticketUrl, price: e.ticketPrice, priceCurrency: 'MXN', availability: 'https://schema.org/InStock' } : undefined,
          }),
        }}
      />
      {detail && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: detail.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
            }),
          }}
        />
      )}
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
          {detail?.lineup && (
            <section className="mt-12">
              <h2 className="mb-5 text-3xl font-extrabold">{detail.lineup.title}</h2>
              <ul className="flex flex-wrap gap-2">
                {detail.lineup.names.map((n) => (
                  <li key={n} className="rounded-full bg-white px-4 py-2 font-bold ring-1 ring-linea">
                    {n}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {detail && (
            <section className="mt-12">
              <h2 className="mb-5 text-3xl font-extrabold">{t('Lo que más preguntan', 'What people ask')}</h2>
              <dl className="space-y-3">
                {detail.faqs.map((f) => (
                  <div key={f.q} className="rounded-2xl bg-white p-5 ring-1 ring-linea">
                    <dt className="font-display text-lg font-bold">{f.q}</dt>
                    <dd className="mt-2 leading-relaxed text-tinta">{f.a}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {detail.links.map((l) => (
                  <Link key={l.href} href={href(lang, l.href)} className="font-bold underline">
                    {l.label}
                  </Link>
                ))}
              </p>
              <p className="mt-4 text-sm text-tinta">
                {t('Datos revisados el', 'Details checked on')} {formatDate(`${detail.reviewed}T12:00:00-06:00`, { day: 'numeric', month: 'long', year: 'numeric' }, lang)}.
              </p>
            </section>
          )}
        </div>
        <aside className="space-y-8 lg:self-start">
          <div className="space-y-4 rounded-[var(--radius-xl2)] bg-white p-6 ring-1 ring-linea">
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
          </div>
          {hotels && (
            <div>
              <p className="mb-3 font-display text-lg font-bold">{e.isRecurring ? t('Hoteles cerca', 'Hotels nearby') : t('Hoteles para esos días', 'Hotels for those dates')}</p>
              <BookingWidget compact lang={lang} defaultDestination={hotels.value} src={`evento-${e.slug}`} platform={stayOn!} />
            </div>
          )}
        </aside>
      </div>
      {near.length > 0 && (
        <section className="wrap mb-16">
          <SectionTitle title={t('Otros eventos por esas fechas', 'Other events around those dates')} />
          <div className="grid gap-4 sm:grid-cols-2">
            {near.map((x) => (
              <EventRow key={x.id} event={x} lang={lang} />
            ))}
          </div>
        </section>
      )}
      <div className="wrap mb-16">
        <TourLinks lang={lang} keys={linksForEvent(e.destination)} src={`evento-${e.slug}`} title={t('Qué más hacer esos días', 'What else to do while you’re here')} lead={t('Tours de la zona con reserva en línea.', 'Local tours you can book online.')} />
      </div>
    </>
  );
}
