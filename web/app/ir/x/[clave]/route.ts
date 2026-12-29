import { NextResponse, type NextRequest } from 'next/server';
import { affiliateUrl, clickSid, cleanSrc } from '@/lib/afiliados';
import { isPerson, logClick } from '@/lib/clics';
import { outLink } from '@/lib/enlaces';
import { leave, OUT_HEADERS } from '@/lib/salida';
import { SITE_URL } from '@/lib/site';

// GET /ir/x/<clave>?src=<página>&lang=en
// Enlaces que no son de un lugar de la base: tours, traslados, renta de autos y el transporte propio (lib/enlaces.ts).
// Igual que /go/x/ de Tequis: redirige con 302 y la plantilla AFFILIATE_<PLATAFORMA> si existe. Es más
// específica que /ir/[slug]/[canal], así que Next la resuelve primero.

export async function GET(request: NextRequest, ctx: RouteContext<'/ir/x/[clave]'>) {
  const { clave } = await ctx.params;
  const lang = request.nextUrl.searchParams.get('lang') === 'en' ? 'en' : 'es';
  const link = outLink(clave, lang);
  // Base fija: detrás de nginx, request.url es http://localhost:3010.
  if (!link) return NextResponse.redirect(new URL('/', SITE_URL), { status: 302, headers: OUT_HEADERS });
  const src = cleanSrc(request.nextUrl.searchParams.get('src'));
  const sid = clickSid(clave, src);
  logClick(request, { kind: 'enlace', target: clave, channel: link.platform, src, lang });
  if (link.platform === 'messenger') {
    const mobile = /android|iphone|ipad|ipod|mobile/i.test(request.headers.get('user-agent') ?? '');
    return leave((!mobile && link.desktopUrl) || link.url, link.platform, src, lang);
  }
  return leave(affiliateUrl(link.platform, link.url, sid, isPerson(request, src)), link.platform, src, lang);
}
