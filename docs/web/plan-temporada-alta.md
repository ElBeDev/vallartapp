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
- [x] Expedia y Hoteles.com en 13 hoteles más, todas abiertas en el navegador.
- [x] Casa Kimberly sin Booking y Chica Locca sin Viator.
- [x] 25 enlaces nuevos en `web/lib/enlaces.ts`: 19 de Civitatis y 6 de Viator.
- [x] Viator en 5 fichas que no tenían nada: velero de Vallarta Adventures, Marea Surf School, Mike's Fishing, barco pirata y Canopy El Edén.
- [x] Enlaces que pagan en restaurantes, renta de autos, yates, eventos, categorías y guías.
- [x] En inglés, cada botón va a la página en inglés de la plataforma. Los diez tours de Civitatis marcados "solo en español" sí tenían página en inglés: siete ya salen en `/en` y los otros tres no tienen fechas.
- [x] Fichas propias (`tours/lote-08`): autobús turístico, tour panorámico, crucero por la bahía y Cirque du Soleil LUDÕ.
- [x] Fuera los tours de Civitatis [sin fechas](#civitatis-tours-sin-fechas).
- [x] Primero salen las plataformas que ya pagan.

### Qué lleva cada tipo de página

| Página | Qué lleva |
|---|---|
| Hotel | Booking, Expedia y Hoteles.com; abajo, VC Escudo Vallarta (transporte propio) |
| Tour y playa | Su plataforma, si tiene, y tours de la zona |
| Yate y pesca | Su plataforma, si tiene, y barcos privados o pesca |
| Restaurante | En la ciudad, tours de comida; fuera, tours de la zona |
| Renta de autos | VC Escudo Vallarta (transporte propio), autos en Expedia, Discover Cars y traslados |
| Spa y compras | "Dónde dormir cerca" |
| Evento | Tours de la zona y, desde el 2 ene 2027, buscador de hoteles, menos en los de bares o barra libre ([detalle](plan-botones-que-pagan.md)) |
| Bar y vida nocturna | VC Escudo Vallarta para el regreso y, de afiliado, solo Civitatis: tequila, tacos, LUDÕ, bioluminiscencia, vinos (ver [Bares](#bares-solo-civitatis)) |

Las reglas están en `linksForPlace`, `linksForEvent` y `LINKS_BY_CATEGORY`, en `web/lib/enlaces.ts`.

## Transporte propio: VC Escudo Vallarta

Es la empresa del dueño. Desde el 23 dic 2026 el sitio la ofrece y todo se acuerda **por Messenger**: el dueño no quiere mandar a la gente a la página de Facebook.

- Claves en `web/lib/enlaces.ts`: `vc-transporte` (hoteles, renta de autos, traslados, cómo llegar, cómo moverse y consejos) y `vc-regreso` (bares y vida nocturna). Va primero, antes de los afiliados.
- En el celular abre `m.me` (la app de Messenger). En computadora abre `facebook.com/messages`, porque `m.me` pide otra sesión en messenger.com. En los dos casos hace falta tener cuenta de Facebook o Messenger.
- Fichas: solo las de la bahía por carretera (`VC_ZONES`), no la sierra ni los pueblos a los que se llega en lancha.
- El sitio dice que es un servicio propio, no un enlace de afiliado. No promete precio, horario ni recogida en el aeropuerto hasta tener los datos.
- Los clics se ven en el panel, en Clics: "Transporte propio (Messenger)".
- Civitatis no prohíbe anunciar un servicio propio, pero sí tratar por fuera con clientes que llegaron por ellos.

## Bares: solo Civitatis

Decidido el 23 dic 2026. Antes los bares no llevaban ningún enlace.

| Plataforma | En bares | Por qué |
|---|---|---|
| Civitatis | Sí | Sus [condiciones](https://www.civitatis.com/es/afiliados/condiciones_generales_afiliados/) (versión de enero de 2024) no mencionan alcohol ni bares. Prohíben lo pornográfico, violento, racista o ilegal, y se reservan rechazar lo "inadecuado" |
| Booking, Expedia, Hoteles.com | No | Booking prohíbe el alcohol; a las otras dos se les aplica la misma regla |
| Viator y GetYourGuide | No | No se pudo leer su contrato de afiliado. Si se lee y lo permite, se agregan en `NIGHT_TOURS` |

La lista es `NIGHT_TOURS`, en `web/lib/enlaces.ts`. Los bares de fuera de la ciudad (Sayulita, San Pancho, Bucerías…) llevan los tours de Civitatis de su zona.

## Civitatis: tours sin fechas

Una página de Civitatis puede abrir y mostrar precio, pero decir "Actualmente no tenemos fechas previstas" donde va el calendario. La revisión de la mañana del 23 dic 2026 no miró eso; la segunda, sí. Estos seis no se podían reservar:

| Tour | Qué se hizo |
|---|---|
| San Sebastián del Oeste, desde Puerto Vallarta | Cambiado por la salida desde Nuevo Vallarta, que sí tiene fechas |
| Crucero nocturno con cena (Ritmos de la Noche) | Quitado. Su ficha sigue con GetYourGuide y Viator; en bares lo reemplaza LUDÕ |
| Paseo en velero y Los Arcos en catamarán | Eran su único enlace: las fichas VM-Y013 y VM-Y014 quedaron sin verificar (con aviso y fuera de Google) |
| Santuario de las Guacamayas; Tequila y José Cuervo | Fuera de las listas |

Si vuelven a venderse, se ponen otra vez. Para revisarlo: `scripts/afiliados/fechas_civitatis.js`.

## Falta

### Lo que decide o hace el dueño

- [x] **Discover Cars:** cuenta directa aprobada el 28 dic 2026 y código puesto el 1 ene 2027. Ya cobra; detalle en [`plan-afiliados.md`](plan-afiliados.md#discover-cars-1-ene-2027).
- [ ] **Transporte propio (VC Escudo Vallarta):** ya está en el sitio, por Messenger (ver [Transporte propio](#transporte-propio-vc-escudo-vallarta)). Falta que el dueño confirme zonas, precios, horario y si puede recoger en el aeropuerto, para poder decirlo en los botones. Los irá pasando.
- [ ] **Sistema de reservas de transporte (después):** el dueño quiere uno propio para VC Escudo Vallarta. Mientras tanto se queda Messenger. Sin diseñar todavía; empezar cuando él lo pida.
- [ ] **Tratos directos** con quien no está en ninguna plataforma: pesca, Diana Boat Tours, Rancho El Charro, Act2PV. Con un código o un WhatsApp que diga que el cliente llegó por nosotros.

### Lo que sigue en el sitio

- [x] Buscador de hoteles en los eventos que atraen viajeros, menos en los de fiesta (29 dic 2026): CreActiva, charro, College Challenge, WesMex, UTMB y voleibol. Se enciende con `stay: true` en `web/lib/eventos-detalle.ts`. **Desde el 2 ene 2027** lo llevan 28 de 32: los de fiesta abren Expedia (`web/lib/hoteles-evento.ts`).
- [x] Fotos ya hechas en varios tamaños, para que la web deje de reiniciarse por memoria (28 dic 2026). Detalle: [`analitica.md`](analitica.md), revisión del 28 dic 2026.
- [ ] Horarios de los 12 eventos que no los tienen, cuando los organizadores los publiquen. Primero Life Fest (31 de enero), el que más aparece en Google. Revisado el 31 dic: el festival todavía no anuncia horario. Ojo con `lifefestvallarta.com`, que dice 14:00: el festival no lo enlaza. Su Instagram (@lifefestmx) manda a `tickets.vallartalifefest.com`, el mismo que usamos.
- [x] Descripciones para Google que terminen en una frase completa, en fichas y eventos (publicado el 31 dic 2026).
- [ ] La app trae la copia vieja de los enlaces para cuando no hay internet; se renueva con `ios/scripts/contenido.sh` en la próxima versión.

### Fechas

| Cuándo | Qué |
|---|---|
| 4 ene 2027 | Confirmar que la web no se ha reiniciado sola (`pm2 list`: 26 al publicar el 28 dic) |
| Enero de 2027 | Ver si los seis tours sin fechas de Civitatis volvieron |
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

Hasta el 31 dic 2026 era normal que `revisar_botones.py` avisara de Discover Cars sin código. Desde el 1 ene 2027 lo lleva: si avisa, hay que revisarlo.

## Cómo saber si funciona

Reservas y comisiones de Civitatis: https://www.civitatis.com/es/afiliados/v2/ (la cuenta del dueño, la misma de Tequis; todos los botones de Vallarta salen con ella, comprobado el 23 dic 2026).

En el panel, **Clics** dice qué botón se usó y desde qué página. En cada plataforma, la etiqueta (`sid`, `cmp`, `pubref` o `campaign`) dice qué ficha dejó la venta.

## San Valentín y Semana Santa 2027

Dos guías nuevas, en español e inglés, escritas el 29 dic 2026: `san-valentin-en-puerto-vallarta` y `semana-santa-en-puerto-vallarta`. Llevan fechas de 2027: hay que cambiarlas cada año. Las dos traen preguntas para Google (`faqs` en `web/lib/articles.ts`; la app las recibe en `/contenido/v1`, campo nuevo).

| Dato | Fuente |
|---|---|
| Vacaciones: 22 mar al 2 abr, clases el 5 abr. Puente del 30 ene al 1 feb | Calendario SEP, DOF 5793645 |
| Ballenas: 8 dic 2026 al 23 mar 2027 | DOF, sidof 5802601 |
| Marc Dupré, 14 feb, Mozzamare | tickettailor.com/events/spiralpv/2292462 y puertovallarta.net |
| LUDÕ, horarios del 12 al 14 feb | ticketspv.com/weekly/2027-02-08 |
| Ocupación 2026: Vallarta 75 a 80 %, Nuevo Nayarit 92 % | banderasnews.com ?p=42510 y srtn.nayarit.gob.mx |
| 28 guardavidas en 23 playas (2026) | banderasnews.com ?p=41981 |
| Reglas de playa (2024) | informador.mx y tribunadelabahia.com.mx |
| Viacrucis y procesiones (2026) | tribunadelabahia.com.mx y jalisco.quadratin.com.mx |
| Playa Escondida cierra lunes y martes | Conanp, descubreanp suri=80 |
| Clima | Tabla de "Cuándo ir" |

- La guía de San Valentín no nombra los cabarets de la Zona Romántica: lleva buscador de Booking, que no puede ir junto a bares.
- [ ] En marzo: poner las reglas de playa y el programa religioso de 2027 cuando salgan. Hoy la guía dice que son los de 2026.

## Eventos y guías del 31 dic 2026 (publicado)

| Página | Fuente | Qué falta |
|---|---|---|
| Banderas Bay Music Festival, 4 al 6 feb 2027 | banderasbaymusicfestival.org (sede, horario, boletos y preguntas) | Nada |
| Soleita Festival, 22 al 25 abr 2027 | soleitafestival.com y su Ticket Tailor | Cartel, sede del jueves y precio del pase: revisar en marzo y a inicios de abril |
| Three Hens and a Rooster, sábados hasta finales de febrero | visitpuertovallarta.com | El 26 feb 2027, último día publicado, es viernes: confirmar el último sábado |
| `/guias/vallarta-pride` | vallartapride.org (calendario y desfile de 2026) y visitpuertovallarta.com | **Fecha de 2027:** revisar cada mes. Al salir, cambiar título, primer bloque y preguntas, y cargar el evento |
| `/guias/restaurant-week-puerto-vallarta` | restaurantweekpv.com y visitpuertovallarta.com | **Fecha de 2027:** revisar cada mes desde marzo. Al salir, lo mismo, más precios y restaurantes |

- Las dos guías no llevan el año en la dirección, para usarlas cada vez. No llevan Booking: hablan de fiestas o de restaurantes con alcohol. Tampoco los dos festivales. El mercado sí.
- Sayulita Days quedó en `data/eventos/pendientes.json`: la fecha de 2027 solo la da un tercero.
- **Vista previa en la Mac:** la llave de `web/.env.local` es de la base vieja y responde 401, así que el sitio sale sin lugares ni eventos. Usar la `anon` de la app (`ios/VallartApp/`).
