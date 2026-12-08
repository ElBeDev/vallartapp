import { NextResponse, type NextRequest } from 'next/server';
import { enToEs } from './lib/i18n';

// Las páginas viven en app/[lang]/ con carpetas en español. El español se sirve sin prefijo
// (las URLs de siempre): /destinos → /es/destinos por dentro. El inglés llega con /en y rutas en
// inglés: /en/things-to-do/hotels → /en/que-hacer/hoteles por dentro. La URL que ve la persona no
// cambia (es un rewrite, no una redirección).
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();

  // /es/... no se redirige: el rewrite de abajo llega aquí como /es/... y redirigirlo haría un ciclo
  // (le pasó a Tequis el 9 nov 2026). La canónica de esas páginas ya apunta a la URL sin /es.
  if (pathname === '/es' || pathname.startsWith('/es/')) return NextResponse.next();

  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const internal = enToEs(pathname.slice(3));
    if (internal === pathname.slice(3) || (internal === '/' && pathname === '/en')) return NextResponse.next();
    url.pathname = `/en${internal === '/' ? '' : internal}`;
    return NextResponse.rewrite(url);
  }

  url.pathname = `/es${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Fuera: internos de Next y Vercel, las redirecciones de afiliado (/ir, /reservar) y cualquier
  // archivo con extensión (sitemap.xml, robots.txt, fotos, el worker de MapLibre).
  matcher: ['/((?!_next/|_vercel/|ir/|reservar|.*\\.[a-z0-9]+$).*)'],
};
