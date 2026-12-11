import { NextResponse, type NextRequest } from 'next/server';
import { affiliateUrl, bookingSearchUrl, clickSid, cleanSrc, HOTEL_DESTINATIONS } from '@/lib/afiliados';
import { logClick } from '@/lib/clics';

// GET /reservar?destino=Sayulita&llegada=2026-12-20&salida=2026-12-23&adultos=2&ninos=0&cuartos=1&src=portada
// El buscador de hoteles: arma la búsqueda de Booking con las fechas y la envuelve con AFFILIATE_BOOKING.
export function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  const wanted = q.get('destino') ?? '';
  const destino = HOTEL_DESTINATIONS.find((d) => d.value === wanted)?.value ?? (wanted.slice(0, 80) || 'Puerto Vallarta');
  const url = bookingSearchUrl({
    ss: destino,
    checkin: q.get('llegada') ?? undefined,
    checkout: q.get('salida') ?? undefined,
    adults: Number(q.get('adultos') ?? 2),
    children: Number(q.get('ninos') ?? 0),
    rooms: Number(q.get('cuartos') ?? 1),
    lang: q.get('lang') === 'en' ? 'en' : 'es',
  });
  const src = cleanSrc(q.get('src'));
  const sid = clickSid(`buscador-${destino}`, src);
  logClick(request, { kind: 'buscador', target: destino, channel: 'booking', src, lang: q.get('lang') === 'en' ? 'en' : 'es' });
  return NextResponse.redirect(affiliateUrl('booking', url, sid), { status: 302, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } });
}
