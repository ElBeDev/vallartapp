// Pronóstico de Puerto Vallarta para la agenda que pegan los negocios (/widget). Mismo código que Tequis Mágico.
// Fuente: MET Norway (api.met.no), gratis también para uso comercial con licencia CC BY 4.0: pide un User-Agent que
// identifique al sitio, caché de 1 h y dar el crédito. La API gratis de Open-Meteo no permite uso comercial.
//
// Días locales: México centro es UTC-6 todo el año (sin horario de verano desde 2022). Un día local
// D va de D 06:00 UTC a D+1 06:00 UTC: los bloques de 6 h de MET que empiezan a las 06, 12 y 18 UTC
// de D y a las 00 UTC de D+1. Esos bloques no se enciman, así que la lluvia se puede sumar.

import type { Lang } from './i18n';

const URL = 'https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=20.61&lon=-105.23&altitude=5';
const UA = 'puertovallartamagico.com https://puertovallartamagico.com';

export type WeatherKind = 'clear' | 'fair' | 'partly' | 'cloudy' | 'fog' | 'rain' | 'storm';
export type WeatherDay = { date: string; max: number; min: number; rain: number; kind: WeatherKind };

type Block = { time: string; data: { next_6_hours?: { summary: { symbol_code: string }; details: { air_temperature_max?: number; air_temperature_min?: number; precipitation_amount?: number } } } };

function kindOf(symbol: string): WeatherKind {
  const s = symbol.replace(/_(day|night|polartwilight)$/, '');
  if (s.includes('thunder')) return 'storm';
  if (s.includes('rain') || s.includes('sleet') || s.includes('snow')) return 'rain';
  if (s === 'fog') return 'fog';
  if (s === 'cloudy') return 'cloudy';
  if (s === 'partlycloudy') return 'partly';
  if (s === 'fair') return 'fair';
  return 'clear';
}

const addDays = (iso: string, n: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

/** Pronóstico por día local, de hoy en adelante (hasta ~9 días). `[]` si MET no responde. */
export async function getForecast(): Promise<WeatherDay[]> {
  let series: Block[];
  try {
    const res = await fetch(URL, { headers: { 'User-Agent': UA }, next: { revalidate: 3600 } });
    if (!res.ok) return [];
    series = (await res.json()).properties.timeseries;
  } catch {
    return [];
  }
  const byStart = new Map(series.filter((b) => b.data.next_6_hours).map((b) => [b.time.slice(0, 13), b.data.next_6_hours!]));
  const firstDay = series[0]?.time.slice(0, 10);
  if (!firstDay) return [];
  const days: WeatherDay[] = [];
  for (let i = -1; i < 11; i++) {
    const d = addDays(firstDay, i);
    const blocks = [`${d}T06`, `${d}T12`, `${d}T18`, `${addDays(d, 1)}T00`].map((k) => byStart.get(k));
    // Solo días con los cuatro bloques: un día a medias daría una máxima o una mínima falsas.
    if (blocks.some((b) => !b)) continue;
    const det = blocks.map((b) => b!.details);
    days.push({
      date: d,
      max: Math.round(Math.max(...det.map((x) => x.air_temperature_max ?? -99))),
      min: Math.round(Math.min(...det.map((x) => x.air_temperature_min ?? 99))),
      rain: Math.round(det.reduce((s, x) => s + (x.precipitation_amount ?? 0), 0) * 10) / 10,
      // El cielo de la tarde (12 a 18 h locales) es el que importa para salir.
      kind: kindOf(blocks[2]!.summary.symbol_code),
    });
  }
  return days;
}

export const WEATHER_LABEL: Record<WeatherKind, { es: string; en: string }> = {
  clear: { es: 'Despejado', en: 'Clear' },
  fair: { es: 'Casi despejado', en: 'Mostly clear' },
  partly: { es: 'Medio nublado', en: 'Partly cloudy' },
  cloudy: { es: 'Nublado', en: 'Cloudy' },
  fog: { es: 'Neblina', en: 'Fog' },
  rain: { es: 'Lluvia', en: 'Rain' },
  storm: { es: 'Tormenta', en: 'Thunderstorms' },
};

export const weatherCredit = (lang: Lang) => (lang === 'en' ? 'Forecast: MET Norway (CC BY 4.0)' : 'Pronóstico: MET Norway (CC BY 4.0)');
