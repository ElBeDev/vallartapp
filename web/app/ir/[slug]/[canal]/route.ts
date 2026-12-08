import { NextResponse, type NextRequest } from 'next/server';
import { cleanSrc } from '@/lib/afiliados';
import { channelTarget } from '@/lib/cta';
import { getPlace } from '@/lib/data';

// GET /ir/<lugar>/<canal>?src=<página> → redirige al destino de ese botón (Booking o Expedia con afiliado,
// WhatsApp, web…). Aquí se agregará el conteo de clics cuando haya analítica.
const HEADERS = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' };

export async function GET(request: NextRequest, ctx: RouteContext<'/ir/[slug]/[canal]'>) {
  const { slug, canal } = await ctx.params;
  const place = await getPlace(slug);
  const lang = request.nextUrl.searchParams.get('lang') === 'en' ? 'en' : 'es';
  const target = place ? channelTarget(place, canal, cleanSrc(request.nextUrl.searchParams.get('src')), lang) : null;
  const back = lang === 'en' ? (place ? `/en/place/${slug}` : '/en') : place ? `/lugar/${slug}` : '/';
  if (!target) return NextResponse.redirect(new URL(back, request.url), { status: 302, headers: HEADERS });
  return NextResponse.redirect(target, { status: 302, headers: HEADERS });
}
