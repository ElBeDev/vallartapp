import { type NextRequest } from 'next/server';
import { affiliateUrl, bookingSearchUrl, clickSid, cleanSrc, expediaSearchUrl, HOTEL_DESTINATIONS } from '@/lib/afiliados';
import { isPerson, logClick } from '@/lib/clics';
import { leave } from '@/lib/salida';

// GET /reservar?destino=Sayulita&llegada=2026-12-20&salida=2026-12-23&adultos=2&ninos=0&cuartos=1&src=portada
// El buscador de hoteles: arma la búsqueda con las fechas y le pone nuestro afiliado. Abre Booking; con &en=expedia, Expedia
// (páginas de fiesta, lib/hoteles-evento.ts). La app no manda `en`: siempre Booking.
export function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  const wanted = q.get('destino') ?? '';
  const destino = HOTEL_DESTINATIONS.find((d) => d.value === wanted)?.value ?? (wanted.slice(0, 80) || 'Puerto Vallarta');
  const lang = q.get('lang') === 'en' ? 'en' : 'es';
  const platform = q.get('en') === 'expedia' ? 'expedia' : 'booking';
  const url = (platform === 'expedia' ? expediaSearchUrl : bookingSearchUrl)({
    ss: destino,
    checkin: q.get('llegada') ?? undefined,
    checkout: q.get('salida') ?? undefined,
    adults: Number(q.get('adultos') ?? 2),
    children: Number(q.get('ninos') ?? 0),
    rooms: Number(q.get('cuartos') ?? 1),
    lang,
  });
  const src = cleanSrc(q.get('src'));
  const sid = clickSid(`buscador-${destino}`, src);
  logClick(request, { kind: 'buscador', target: destino, channel: platform, src, lang });
  return leave(affiliateUrl(platform, url, sid, isPerson(request, src)), platform, src, lang);
}
