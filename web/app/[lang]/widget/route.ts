import { getForecast, WEATHER_LABEL, weatherCredit, type WeatherDay } from '@/lib/clima';
import { eventText, getEvents, type EventItem } from '@/lib/data';
import { href, langOf, LOCALE, type Lang } from '@/lib/i18n';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { eventDates } from '@/lib/text';

// Agenda "Qué hay en Puerto Vallarta": hoteles y negocios la pegan en su web con un <iframe> (código en
// /para-negocios#sello). Clima de tres días y los próximos eventos. Es HTML sin JavaScript, para que pese poco en la
// página ajena. No se indexa: es un pedazo de otra página.
//
// Parámetros: `n` = slug del negocio que la pega (sale en Umami como utm_campaign) y `tema=oscuro`.

const SLUG = /^[a-z0-9-]{1,80}$/;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const COPY = {
  es: { title: 'Qué hay en Puerto Vallarta', today: 'Hoy', tomorrow: 'Mañana', events: 'Lo que viene', none: 'No hay eventos anunciados para los próximos días.', all: 'Ver todos los eventos', free: 'Gratis' },
  en: { title: 'What’s on in Puerto Vallarta', today: 'Today', tomorrow: 'Tomorrow', events: 'Coming up', none: 'No events announced for the next few days.', all: 'See all events', free: 'Free' },
} as const;

/** AAAA-MM-DD en la hora de Puerto Vallarta. */
const localDay = (d: Date) => d.toLocaleDateString('sv', { timeZone: 'America/Mexico_City' });

function dayName(date: string, today: string, lang: Lang): string {
  if (date === today) return COPY[lang].today;
  if (Date.parse(date) - Date.parse(today) === 86_400_000) return COPY[lang].tomorrow;
  const name = new Intl.DateTimeFormat(LOCALE[lang], { weekday: 'long', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
  return name.charAt(0).toUpperCase() + name.slice(1);
}

function render(lang: Lang, events: EventItem[], days: WeatherDay[], today: string, track: string, dark: boolean): string {
  const c = COPY[lang];
  const link = (path: string) => esc(`${SITE_URL}${href(lang, path)}${track}`);
  const weather = days
    .map((d) => `<li><span class="meta">${esc(dayName(d.date, today, lang))}</span><b>${d.max}°<span> / ${d.min}°</span></b><span class="meta">${esc(WEATHER_LABEL[d.kind][lang])}</span></li>`)
    .join('');
  const list = events
    .map((e) => `<li><a href="${link(`/eventos/${e.slug}`)}" target="_blank" rel="noopener"><strong>${esc(eventText(e, lang).title)}</strong><span class="meta">${esc(eventDates(e, lang))}${e.isFree ? ` · ${c.free}` : ''}</span></a></li>`)
    .join('');
  return `<!DOCTYPE html>
<html lang="${LOCALE[lang]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(c.title)} · ${esc(SITE_NAME)}</title>
<style>
@font-face{font-family:Titulo;src:url(/sello/bricolage.woff2) format("woff2");font-weight:200 800;font-display:swap}
@font-face{font-family:Texto;src:url(/sello/figtree.woff2) format("woff2");font-weight:300 900;font-display:swap}
:root{--fondo:${dark ? '#0e1a2b' : '#f6f4ef'};--caja:${dark ? '#16263c' : '#ffffff'};--tinta:${dark ? '#ffffff' : '#0e1a2b'};--chica:${dark ? '#c9d0da' : '#4a5363'}}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--fondo);color:var(--tinta);font:400 15px/1.4 Texto,system-ui,sans-serif;padding:18px;border-radius:20px}
html{background:transparent}
a{color:inherit;text-decoration:none}
a:focus-visible{outline:3px solid #f2941a;outline-offset:2px}
h1,h2{font-family:Titulo,system-ui,sans-serif;letter-spacing:-.02em;line-height:1.1}
h1{font-size:23px;font-weight:800}
h2{font-size:17px;font-weight:700;margin-top:18px}
ul{list-style:none;display:grid;gap:8px;margin-top:10px}
.dias{grid-template-columns:repeat(3,1fr)}
.dias li,.eventos a{background:var(--caja);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:2px}
b{font:700 21px/1.15 Titulo,system-ui,sans-serif}
b span{font-size:15px;font-weight:500;color:var(--chica)}
strong{font-weight:700}
.meta{color:var(--chica);font-size:13px}
.eventos a:hover strong{text-decoration:underline;text-underline-offset:3px}
.pie{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-top:14px}
.btn{background:#f2941a;color:#0e1a2b;border-radius:12px;padding:10px 16px;font-size:14px;font-weight:700}
.credito{margin-top:10px;font-size:11px}
</style>
</head>
<body>
<h1>${esc(c.title)}</h1>
${weather ? `<ul class="dias">${weather}</ul>` : ''}
<h2>${esc(c.events)}</h2>
${list ? `<ul class="eventos">${list}</ul>` : `<p class="meta">${esc(c.none)}</p>`}
<div class="pie"><a class="btn" href="${link('/eventos')}" target="_blank" rel="noopener">${esc(c.all)}</a><a class="meta" href="${link('/')}" target="_blank" rel="noopener">${esc(SITE_NAME)}</a></div>
${weather ? `<p class="meta credito">${esc(weatherCredit(lang))}</p>` : ''}
</body>
</html>`;
}

export async function GET(req: Request, { params }: { params: Promise<{ lang: string }> }) {
  const lang = langOf(await params);
  const q = new URL(req.url).searchParams;
  const n = q.get('n') ?? '';
  const track = `?utm_source=widget&utm_medium=embed${SLUG.test(n) ? `&utm_campaign=${n}` : ''}`;
  const today = localDay(new Date());
  const [events, forecast] = await Promise.all([getEvents().catch(() => [] as EventItem[]), getForecast()]);
  // Los que se repiten cada semana tapaban a los que tienen fecha: aquí no van.
  const next = events.filter((e) => !e.isRecurring && localDay(new Date(e.end ?? e.start)) >= today).slice(0, 3);
  const html = render(lang, next, forecast.filter((d) => d.date >= today).slice(0, 3), today, track, q.get('tema') === 'oscuro');
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=900', 'X-Robots-Tag': 'noindex' } });
}
