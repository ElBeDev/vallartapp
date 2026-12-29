// Conteo de clics de salida: /ir/<lugar>/<canal>, /ir/x/<clave> y el buscador /reservar.
// Cada clic deja un renglón en la tabla `clicks` (supabase/schema/2026-12-10-clics.sql) con la llave
// pública: la web solo puede insertar, leen los admins en el panel (Clics). Se manda con after(), cuando
// la redirección ya salió, así que nunca hace esperar a nadie; si la API falla, el clic se pierde sin
// romper nada. No guarda IP, cookies ni nada de la persona: qué botón, de qué página y en qué idioma.
import { after } from 'next/server';
import type { Lang } from './i18n';
import { isApp } from './salida';

const SUPABASE_URL = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://api.puertovallartamagico.com';
const SUPABASE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';

// Los buscadores no deberían entrar a /ir/ (robots.txt lo prohíbe), pero algunos lo hacen.
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|preview|monitor|curl|wget|python|headless/i;

// Muchos bots se disfrazan de navegador normal (del 10 al 19 dic 2026 fueron 6.096 de 6.099 salidas), así
// que el user agent no basta: solo cuenta el clic que trae la marca h=1, que pone components/ClickMark.tsx
// al hacer clic de verdad, o el que viene de la app (src=app o src=app-…, ios/VallartApp/Models.swift).
// También decide si el enlace lleva nuestro código de afiliado (affiliateUrl, lib/afiliados.ts).
export function isPerson(request: Request, src?: string | null): boolean {
  return isApp(src) || new URL(request.url).searchParams.get('h') === '1';
}

export type Click = {
  kind: 'lugar' | 'enlace' | 'buscador';
  target: string;
  channel?: string | null;
  refCode?: string | null;
  src?: string | null;
  lang: Lang;
};

export function logClick(request: Request, click: Click): void {
  if (!SUPABASE_KEY || BOT.test(request.headers.get('user-agent') ?? '')) return;
  if (!isPerson(request, click.src)) return;
  // Un prefetch del navegador no es un clic.
  if (request.headers.get('purpose') === 'prefetch' || request.headers.get('sec-purpose')?.includes('prefetch')) return;
  after(async () => {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/clicks`, {
        method: 'POST',
        headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({
          kind: click.kind,
          target: click.target.slice(0, 120),
          channel: click.channel?.slice(0, 40) ?? null,
          ref_code: click.refCode?.slice(0, 20) ?? null,
          src: click.src?.slice(0, 80) ?? null,
          lang: click.lang,
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) console.warn(`[clics] la API respondió ${res.status}`);
    } catch (error) {
      console.warn('[clics] no se pudo guardar el clic:', (error as Error).message);
    }
  });
}
