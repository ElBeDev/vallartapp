// Respuesta de las rutas de salida (/ir/ y /reservar). Desde la web es un 302. Desde la app, Safari abre
// el enlace sin página de origen y un 302 tampoco la pone: la red de afiliados recibiría el clic sin
// origen y CJ los revisa. Con afiliado se sirve una página mínima que redirige con JavaScript, y el origen
// queda en nuestro dominio. Igual que /go/ de Tequis. Sirve también para la app 1.1 ya instalada.
import { NextResponse } from 'next/server';
import { hasAffiliate, PLATFORMS, type Platform } from './afiliados';
import type { Lang } from './i18n';
import { SITE_NAME } from './site';

export const OUT_HEADERS = {
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  // El valor por defecto de los navegadores, explícito: el siguiente salto recibe nuestro dominio.
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

/** La app manda src=app, o src=app-<pantalla> para saber de dónde salió (docs/app-ios/plan-1.2.md). */
export function isApp(src?: string | null): boolean {
  return src === 'app' || !!src?.startsWith('app-');
}

export function leave(target: string, channel: string, src: string, lang: Lang): NextResponse {
  if (isApp(src) && (PLATFORMS as readonly string[]).includes(channel) && hasAffiliate(channel as Platform)) {
    return new NextResponse(handoffPage(target, lang), { status: 200, headers: { ...OUT_HEADERS, 'Content-Type': 'text/html; charset=utf-8' } });
  }
  return NextResponse.redirect(target, { status: 302, headers: OUT_HEADERS });
}

function handoffPage(target: string, lang: Lang): string {
  const en = lang === 'en';
  const js = JSON.stringify(target).replace(/</g, '\\u003c');
  const attr = target.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${SITE_NAME}</title></head><body style="font-family:system-ui,sans-serif;background:#f6f4ef;color:#0e1a2b;display:flex;min-height:100vh;align-items:center;justify-content:center;margin:0;text-align:center"><p>${en ? 'Taking you to the booking site…' : 'Te llevamos a la página de reservas…'}<br><a href="${attr}" style="color:inherit">${en ? 'Continue' : 'Continuar'}</a></p><script>location.replace(${js})</script></body></html>`;
}
