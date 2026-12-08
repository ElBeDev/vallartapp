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

const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MONTHS_EN = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** Fechas en la hora de Puerto Vallarta (America/Mexico_City para el lado de Jalisco). */
export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' }, lang: Lang = 'es'): string {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-MX', { timeZone: 'America/Mexico_City', ...opts }).format(new Date(iso));
}

export function dayBadge(iso: string, lang: Lang = 'es'): { day: string; month: string } {
  const d = new Date(new Date(iso).toLocaleString('en-US', { timeZone: 'America/Mexico_City' }));
  return { day: String(d.getDate()), month: (lang === 'en' ? MONTHS_EN : MONTHS)[d.getMonth()] };
}
