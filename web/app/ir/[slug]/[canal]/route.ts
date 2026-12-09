import { NextResponse, type NextRequest } from 'next/server';
import { cleanSrc, cleanStay } from '@/lib/afiliados';
import { channelTarget } from '@/lib/cta';
import { getPlace } from '@/lib/data';
import { SITE_URL } from '@/lib/site';

// GET /ir/<lugar>/<canal>?src=<página>&lang=en&ci=&co=&ad= → redirige al destino de ese botón (la página del
// lugar en Booking, Expedia, Civitatis… con afiliado y el ref_code en el sid; WhatsApp, web…). ci/co/ad son
// las fechas del viaje del selector de la ficha de hotel. Aquí se agregará el conteo de clics cuando haya analítica.
const HEADERS = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' };

export async function GET(request: NextRequest, ctx: RouteContext<'/ir/[slug]/[canal]'>) {
  const { slug, canal } = await ctx.params;
  const place = await getPlace(slug);
  const lang = request.nextUrl.searchParams.get('lang') === 'en' ? 'en' : 'es';
  const target = place ? channelTarget(place, canal, cleanSrc(request.nextUrl.searchParams.get('src')), lang, cleanStay(request.nextUrl.searchParams)) : null;
  const back = lang === 'en' ? (place ? `/en/place/${slug}` : '/en') : place ? `/lugar/${slug}` : '/';
  // Base fija: detrás de nginx, request.url es http://localhost:3010 y la redirección mandaba ahí.
  if (!target) return NextResponse.redirect(new URL(back, SITE_URL), { status: 302, headers: HEADERS });
  return NextResponse.redirect(target, { status: 302, headers: HEADERS });
}
