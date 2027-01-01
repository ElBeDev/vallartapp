import type { Lang } from './i18n';

/** "Zona Romántica" → "zona-romantica". */
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' y ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Primer párrafo recortado a `max` caracteres sin partir palabras. */
export function excerpt(text: string, max = 150): string {
  const first = text.split(/\n+/)[0]?.trim() ?? '';
  if (first.length <= max) return first;
  return `${first.slice(0, max).replace(/\s+\S*$/, '')}…`;
}

const ABBR = /(?:^|\s)(?:av|blvd|calz|col|dr|dra|esq|ing|km|lic|mr|mrs|no|núm|sr|sra|sta|sto|st|aprox|\p{Lu})\.$/iu;

/** Descripción para Google: siempre frases completas. Google no pone límite de largo; si sobra, él la corta al enseñarla. */
export function metaDescription(text: string, max = 158): string {
  const first = text.split(/\n+/)[0]?.trim() ?? '';
  if (first.length <= max) return first;
  const ends = [...first.matchAll(/[.!?](?=\s+[\p{Lu}¿¡"“\d])/gu)].map((m) => m.index + 1).filter((i) => i >= 40 && !ABBR.test(first.slice(0, i)));
  const end = ends.filter((i) => i >= 70 && i <= max).pop() ?? [...ends, first.length].find((i) => i >= 70 && i <= 320) ?? ends[0];
  return end ? first.slice(0, end) : excerpt(first, max);
}

const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MONTHS_EN = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** Fechas en la hora de Puerto Vallarta (America/Mexico_City para el lado de Jalisco). */
export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' }, lang: Lang = 'es'): string {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-MX', { timeZone: 'America/Mexico_City', ...opts }).format(new Date(iso));
}

type EventDates = { start: string; end: string | null };

const localDate = (iso: string) => new Date(iso).toLocaleDateString('sv', { timeZone: 'America/Mexico_City' }); // AAAA-MM-DD
const localTime = (iso: string) => new Date(iso).toLocaleTimeString('sv', { timeZone: 'America/Mexico_City', hour: '2-digit', minute: '2-digit' });

/** Un evento sin hora se guarda de 00:00 a 23:59: esa medianoche no es un horario y no se enseña (28 dic 2026). */
export const isAllDay = (e: EventDates) => localTime(e.start) === '00:00' && (!e.end || localTime(e.end) === '23:59');

/** ¿Cae en un solo día? Lo que termina de madrugada es de la noche anterior: no cuenta como otro día. */
export const isOneDay = (e: EventDates) => !e.end || localDate(e.start) === localDate(e.end) || Date.parse(e.end) - Date.parse(e.start) < 18 * 3600_000;

/** "31 de enero", "4 al 6 de marzo", "31 de diciembre al 1 de enero" · "March 4–6", "December 31 – January 1". */
export function eventDates(e: EventDates, lang: Lang = 'es'): string {
  if (isOneDay(e)) return formatDate(e.start, undefined, lang);
  const part = (iso: string, o: Intl.DateTimeFormatOptions) => formatDate(iso, o, lang);
  const [d1, m1, d2, m2] = [part(e.start, { day: 'numeric' }), part(e.start, { month: 'long' }), part(e.end!, { day: 'numeric' }), part(e.end!, { month: 'long' })];
  if (lang === 'en') return m1 === m2 ? `${m1} ${d1}–${d2}` : `${m1} ${d1} – ${m2} ${d2}`;
  return m1 === m2 ? `${d1} al ${d2} de ${m1}` : `${d1} de ${m1} al ${d2} de ${m2}`;
}

/** Cuándo es, para leerse: con hora solo si la hay. `short` es para tarjetas que ya enseñan el día y el mes. */
export function eventWhen(e: EventDates, lang: Lang = 'es', short = false): string {
  if (!isOneDay(e)) return lang === 'en' ? eventDates(e, lang) : `Del ${eventDates(e, lang)}`;
  return formatDate(
    e.start,
    { weekday: 'long', ...(!short && { day: 'numeric', month: 'long' }), ...(!isAllDay(e) && { hour: 'numeric', minute: '2-digit' }) },
    lang,
  );
}

/** Fechas para los datos de Google: sin hora, solo el día. */
export const eventIso = (e: EventDates): EventDates => (isAllDay(e) ? { start: localDate(e.start), end: e.end && localDate(e.end) } : { start: e.start, end: e.end });

export function dayBadge(iso: string, lang: Lang = 'es'): { day: string; month: string } {
  const d = new Date(new Date(iso).toLocaleString('en-US', { timeZone: 'America/Mexico_City' }));
  return { day: String(d.getDate()), month: (lang === 'en' ? MONTHS_EN : MONTHS)[d.getMonth()] };
}
