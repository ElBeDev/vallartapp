# Botones que pagan: qué lleva cada página

Plan del 2 de enero de 2027 para Vallarta Mágico. Ese día, 714 de las 733 páginas ya tenían al menos un botón que paga. Este archivo dice qué lleva cada tipo de página y qué se completó. Los programas y comisiones están en [`plan-afiliados.md`](plan-afiliados.md).

## Cómo ganamos

1. Alguien entra a una página nuestra.
2. Toca un botón nuestro y llega a Booking, Expedia, Civitatis u otra plataforma. El botón lleva nuestro código.
3. Si reserva, la plataforma nos paga una comisión. Al visitante le cuesta lo mismo.

Nosotros no cobramos ni tocamos dinero o tarjetas. Los cambios y cancelaciones los atiende la plataforma.

## Qué se puso el 2 de enero de 2027

En español y en inglés:

| Página | Qué lleva ahora | Estado |
|---|---|---|
| `/destinos` | Buscador de hoteles (Booking) | ✅ 2 ene 2027 |
| `/planea` | Buscador de hoteles (Booking) | ✅ 2 ene 2027 |
| `/guias` | Seis tours de Civitatis | ✅ 2 ene 2027 |
| `/rutas` | Cuatro tours, renta de auto y hoteles en Expedia | ✅ 2 ene 2027 |
| 28 de 32 eventos (antes, siete) | Buscador de hoteles: 22 abren Booking; los seis de fiesta, Expedia | ✅ 2 ene 2027 |
| `/planea/supermercados-farmacias-y-emergencias` | Transporte propio, traslado del aeropuerto y renta de auto | ✅ 2 ene 2027 |

## Lo que ya tenían

| Página | Qué lleva |
|---|---|
| Portada | Buscador de hoteles, tarjeta grande de Discover Cars y tours |
| Destinos | Buscador de hoteles y tours de la zona |
| Eventos | Tours de la zona |
| Fichas de hotel | Booking, Expedia y Hoteles.com |
| Fichas de tours, playas y yates | Su plataforma y tours de la zona |
| Restaurantes | Tours de comida o de la zona |
| Bares y vida nocturna | Transporte propio y Civitatis |
| Guías, rutas y artículos | Tours, traslados o autos del tema |

## Las que no llevan, a propósito

- `/app`, `/para-negocios`, `/privacidad` y `/mapa` (sus puntos llevan a las fichas, que sí tienen).
- **Cuatro eventos sin buscador de hoteles:** BeefDip, los dos de Mantamar y la Peacock Gala. Son en bares o con barra libre. Llevan sus tours.

## Reglas

- **Booking nunca junto a alcohol,** y en lo que hable de bares, solo Civitatis. Por eso `/guias` no lleva buscador de hoteles.
- **No quitar la tarjeta de Discover Cars de la portada.**
- Antes de poner un tour, ver que tenga fechas a la venta (`scripts/afiliados/fechas_civitatis.js`).

**En el código:** los tours de cada página están en `web/lib/enlaces.ts` (`LINKS_BY_INDEX`, `LINKS_BY_ARTICLE`, `LINKS_BY_CATEGORY`). El buscador en banda azul es `web/components/StayBanner.tsx`. Qué plataforma abre cada evento lo decide `web/lib/hoteles-evento.ts`: un evento nuevo que hable de alcohol se queda sin buscador solo.

## Cómo revisarlo

- `python3 scripts/afiliados/auditar_paginas.py`: qué páginas no tienen ningún enlace que pague.
- `python3 scripts/afiliados/revisar_botones.py`: que todos los botones salgan con código.

## Después

- [ ] Renta de autos en los eventos de fuera de la ciudad (Sayulita, San Pancho, Punta de Mita).

## Fechas

- **12 de enero de 2027:** primera revisión de los clics de estas páginas.
- **Fin de marzo de 2027:** termina la temporada de ballenas. Quitar `civ-ballenas` también de `LINKS_BY_INDEX`.
