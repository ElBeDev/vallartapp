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
| Bar y vida nocturna | Solo Civitatis: tequila, tacos, cena con show, bioluminiscencia, vinos (ver [Bares](#bares-solo-civitatis)) |

Las reglas están en `linksForPlace`, `linksForEvent` y `LINKS_BY_CATEGORY`, en `web/lib/enlaces.ts`.

## Bares: solo Civitatis

Decidido el 23 dic 2026. Antes los bares no llevaban ningún enlace.

| Plataforma | En bares | Por qué |
|---|---|---|
| Civitatis | Sí | Sus [condiciones](https://www.civitatis.com/es/afiliados/condiciones_generales_afiliados/) (versión de enero de 2024) no mencionan alcohol ni bares. Prohíben lo pornográfico, violento, racista o ilegal, y se reservan rechazar lo "inadecuado" |
| Booking, Expedia, Hoteles.com | No | Booking prohíbe el alcohol; a las otras dos se les aplica la misma regla |
| Viator y GetYourGuide | No | No se pudo leer su contrato de afiliado. Si se lee y lo permite, se agregan en `NIGHT_TOURS` |

La lista es `NIGHT_TOURS`, en `web/lib/enlaces.ts`. Los bares de fuera de la ciudad (Sayulita, San Pancho, Bucerías…) llevan los tours de Civitatis de su zona.

## Falta

### Lo que decide o hace el dueño

- [ ] **Discover Cars:** su botón sale, pero no paga. Darse de alta directo en https://www.discovercars.com/es/affiliate o esperar a CJ. Con el código, se pone `AFFILIATE_DISCOVERCARS`.
- [ ] **Transporte propio:** habrá una empresa propia para traslados. Para ponerla en el sitio faltan nombre, WhatsApp o página de reserva, zonas, precios y horario. Donde más sirve: `/planea/traslados`, "Cómo llegar", renta de autos, hoteles y el regreso de noche en bares. Mientras tanto siguen los traslados de Civitatis, Suntransfers y Booking. Las condiciones de Civitatis no prohíben anunciar un servicio propio, pero sí tratar por fuera con los clientes que llegan por ellos.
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

## Cómo revisarlo

Desde la raíz del repo. Ninguno genera clics en las plataformas:

```bash
python3 scripts/afiliados/auditar_paginas.py     # qué páginas no tienen nada que pague
python3 scripts/afiliados/revisar_botones.py     # si cada botón lleva nuestro código y va al idioma correcto
node web/scripts/revisar_contenido.mjs           # si la app recibe enlaces que existen
```

Para cambiar los enlaces de las fichas: se editan en `data/fichas/` y se cargan con `web-admin/scripts/cargar_fichas.mjs --solo-enlaces` (uso al inicio del archivo). No prueban que la página de la plataforma siga ahí: eso se abre en el navegador, por partes, porque Expedia y Hoteles.com bloquean si se va rápido.

Avisos normales de `revisar_botones.py`: Discover Cars sin código, y cinco fichas que Civitatis no tiene en inglés (bioluminiscencia, ALMA, velero, Los Arcos en catamarán y yate privado).

## Cómo saber si funciona

En el panel, **Clics** dice qué botón se usó y desde qué página. En cada plataforma, la etiqueta (`sid`, `cmp`, `pubref` o `campaign`) dice qué ficha dejó la venta.
