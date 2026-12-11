import { NextResponse, type NextRequest } from 'next/server';
import { affiliateUrl, clickSid, cleanSrc } from '@/lib/afiliados';
import { logClick } from '@/lib/clics';
import { outLink } from '@/lib/enlaces';
import { SITE_URL } from '@/lib/site';

// GET /ir/x/<clave>?src=<página>&lang=en
// Enlaces de afiliado que no son de un lugar de la base: tours, traslados, renta de autos (lib/enlaces.ts).
// Igual que /go/x/ de Tequis: redirige con 302 y la plantilla AFFILIATE_<PLATAFORMA> si existe. Es más
// específica que /ir/[slug]/[canal], así que Next la resuelve primero.
const HEADERS = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' };

export async function GET(request: NextRequest, ctx: RouteContext<'/ir/x/[clave]'>) {
  const { clave } = await ctx.params;
  const lang = request.nextUrl.searchParams.get('lang') === 'en' ? 'en' : 'es';
  const link = outLink(clave, lang);
  // Base fija: detrás de nginx, request.url es http://localhost:3010.
  if (!link) return NextResponse.redirect(new URL('/', SITE_URL), { status: 302, headers: HEADERS });
  const src = cleanSrc(request.nextUrl.searchParams.get('src'));
  const sid = clickSid(clave, src);
  logClick(request, { kind: 'enlace', target: clave, channel: link.platform, src, lang });
  return NextResponse.redirect(affiliateUrl(link.platform, link.url, sid), { status: 302, headers: HEADERS });
}
