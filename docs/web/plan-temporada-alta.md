# Temporada alta: que todo Vallarta Mágico pueda ganar

Qué se ofrece, qué paga y qué falta. Empezó el 23 dic 2026. Programas y plantillas: [`plan-afiliados.md`](plan-afiliados.md). Hoteles, uno por uno: [`booking-inventario.md`](booking-inventario.md).

## Cómo estaba el 23 dic 2026

- De 357 páginas en español, 143 no tenían ningún enlace que pagara: restaurantes, bares, renta de autos, todos los eventos y casi todas las categorías. En inglés, lo mismo.
- Los botones de Hoteles.com (41 hoteles) y Discover Cars salían sin nuestro código.
- En inglés, los botones de las fichas mandaban a la página en español de Viator, Civitatis, GetYourGuide y Expedia.
- 22 tours y yates no tenían página en ninguna plataforma, y uno la tenía muerta.

## Hecho

- [x] Abrir en el navegador todo lo que se ofrece ([resultado](plan-afiliados.md#revisión-de-enlaces-del-23-dic-2026)).
- [x] Hoteles.com con nuestro código.
- [x] Expedia y Hoteles.com en 13 hoteles más.
- [x] Casa Kimberly sin Booking y Chica Locca sin Viator.
- [x] 25 enlaces nuevos en `web/lib/enlaces.ts`: 19 de Civitatis y 6 de Viator.
- [x] Viator en 5 fichas que no tenían nada: velero de Vallarta Adventures, Marea Surf School, Mike's Fishing, barco pirata y Canopy El Edén.
- [x] Enlaces que pagan en restaurantes, renta de autos, yates, eventos, categorías y guías.
- [x] En inglés, cada botón va a la página en inglés de la plataforma, si existe.
- [x] Primero salen las plataformas que ya pagan.

### Qué lleva cada tipo de página

| Página | Qué lleva |
|---|---|
| Hotel | Booking, Expedia y Hoteles.com |
| Tour y playa | Su plataforma, si tiene, y tours de la zona |
| Yate y pesca | Su plataforma, si tiene, y barcos privados o pesca |
| Restaurante | En la ciudad, tours de comida; fuera, tours de la zona |
| Renta de autos | Autos en Expedia, Discover Cars y traslados |
| Spa y compras | "Dónde dormir cerca" |
| Evento | Tours de la zona del evento |
| Bar y vida nocturna | Nada, a propósito (ver abajo) |

Las reglas están en `linksForPlace`, `linksForEvent` y `LINKS_BY_CATEGORY`, en `web/lib/enlaces.ts`.

## Falta

### Lo que decide o hace el dueño

- [ ] **Discover Cars:** su botón sale, pero no paga. Darse de alta directo en https://www.discovercars.com/es/affiliate o esperar a CJ. Con el código, se pone `AFFILIATE_DISCOVERCARS`.
- [ ] **Bares (43 fichas) y la guía de vida nocturna:** no llevan enlaces. Booking no permite su anuncio junto a alcohol y se decidió lo mismo para los tours. Se podrían poner tours de Civitatis, que también vende catas; primero habría que leer sus condiciones.
- [ ] **Tratos directos** con quien no está en ninguna plataforma: pesca, Diana Boat Tours, Rancho El Charro, Act2PV. Con un código o un WhatsApp que diga que el cliente llegó por nosotros.

### Lo que sigue en el sitio

- [ ] Abrir en el navegador 7 hoteles en Hoteles.com y Expedia (lista en el inventario).
- [ ] Buscar en Expedia Distrito 88 y La Bohème, y en Hoteles.com Villa del Palmar Flamingos.
- [ ] Hacer ficha propia de lo que más se vende en Civitatis y no tenemos: autobús turístico, tour panorámico, crucero por la bahía y Cirque du Soleil LUDÕ. Cada una con operador, fotos y datos de su sitio oficial, según [`plan-de-fichas.md`](../datos/plan-de-fichas.md).
- [ ] Buscador de hoteles en los eventos que atraen viajeros (UTMB, regatas, torneos), menos en los de fiesta.
- [ ] La app trae la copia vieja de los enlaces para cuando no hay internet; se renueva con `ios/scripts/contenido.sh` en la próxima versión.

### Fechas

| Cuándo | Qué |
|---|---|
| 31 ene 2027 | Civitatis deja de pagar 12 % en traslados |
| Marzo de 2027 | Volver a abrir todos los enlaces; revisar Casa Kimberly en Booking |
| Fin de marzo de 2027 | Termina la temporada de ballenas: bajar esos enlaces |

## Cómo saber si funciona

En el panel, **Clics** dice qué botón se usó y desde qué página. En cada plataforma, la etiqueta (`sid`, `cmp`, `pubref` o `campaign`) dice qué ficha dejó la venta.
