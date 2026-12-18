# Páginas de destino para Google

Las páginas `/destinos/[slug]` (y `/en/destinations/[slug]`) son lo que más impresiones recibe en Google después de los eventos. Este documento explica qué se les agregó el 17 dic 2026, de dónde salen los datos y cómo sumar destinos.

## Qué buscaba la gente (Search Console, 7 al 15 dic 2026)

| Búsqueda | Posición media | Qué le faltaba a la página |
| --- | --- | --- |
| punta mita, sayulita, nuevo vallarta, bucerias | 14 a 31 | Nada concreto: es el nombre solo, se compite por autoridad del dominio |
| cómo llegar a rincón de guayabitos, la cruz de huanacaxtle como llegar, el tuito jalisco como llegar | 8 a 9 | "Cómo llegar" era una línea en la barra lateral, sin encabezado |
| hoteles en islas marietas (varias formas) | 16 a 18 | No decía que en las islas no se puede dormir ni dónde hospedarse cerca |
| qué hacer en bucerías, actividades en punta mita | 41 a 93 | Solo cuatro puntos en "Qué hacer" |
| hospedaje en lo de marcos, bungalows en lo de marcos, quimixto hoteles | 12 a 18 | Pendiente: estos destinos todavía no tienen preguntas |

Las páginas con más impresiones sumando los dos idiomas: Islas Marietas (231), Punta de Mita (210), Nuevo Vallarta (148), Sayulita (140), Guayabitos (134), Bucerías (126), Las Ánimas (123), Boca de Tomatlán (98) y La Cruz de Huanacaxtle (74).

## Qué se agregó

- **Preguntas frecuentes** en los nueve destinos de arriba (y nueve más en la segunda tanda, abajo) (`web/lib/destination-faqs.ts`, en inglés `web/lib/en/destination-faqs-en.ts`), con datos estructurados `FAQPage`.
- **Descripción para Google** (meta description) propia en esos nueve, en vez de la frase corta de la tarjeta.
- **"Cómo llegar a {destino}"** ahora es un encabezado `h2` en todas las páginas de destino.
- **Guías para tu visita**: las guías, rutas y páginas de "Planea" que enlazan al destino, lo tienen en `related.destinations` o tienen una parada ahí (`articlesAbout()` en `web/lib/articles.ts`).
- **Islas Marietas**: el buscador de hoteles dice "Hoteles cerca de" y busca en Punta de Mita (`HOTELS_NEAR` en la página).

## Fuentes de los datos (consultadas el 17 dic 2026)

No se ponen precios ni horarios exactos de camión porque cambian seguido; se dice dónde preguntar.

- **Islas Marietas:** cupo de 116 personas al día en la Playa Escondida, acceso de miércoles a domingo, casco y chaleco, brazalete del parque que algunos tours cobran aparte. Sitios de operadores con permiso (islamarietas.com, islas-marietas.com, marietasvallartatours.com) y México Desconocido. Las fuentes no coinciden en si el parque cierra también los martes: por eso dice "suele abrir de miércoles a domingo".
- **Hora de Nayarit:** Rincón de Guayabitos (municipio de Compostela) usa America/Mazatlan, UTC−7, sin horario de verano (timeanddate.com, ttime.is): una hora menos que Puerto Vallarta. Bahía de Banderas (Nuevo Vallarta, Bucerías, La Cruz, Punta de Mita, Sayulita) usa la hora del centro, igual que Puerto Vallarta.
- **Camiones a Nayarit:** líneas Compostela (blanco con verde) y ATM (Autotransportes Medina), desde la central de autobuses y la parada de Walmart y Sam's Club junto al aeropuerto; cada 15 o 20 minutos; alrededor de una hora a Sayulita; en efectivo (Tribuna de la Bahía, rome2rio, guías de viaje de 2023 a 2026). A Guayabitos van las líneas hacia Tepic, como Pacífico, varias veces por hora, en una hora y cuarto a hora y media (checkmybus, busbud, horariodeautobuses.com.mx).
- **Las Ánimas:** panga de 15 a 20 minutos desde Boca de Tomatlán, de 30 a 40 desde el muelle de Los Muertos, sendero de hora y media a dos horas, y las lanchas de regreso pueden dejar de salir hacia las 5 de la tarde (puertovallarta.net, internetpv.com, pinatravels.org).
- **El Tuito:** camiones de Transportes del Tuito, con letrero "El Tuito", desde la calle Aguacate en la Zona Romántica, cada media hora a una hora, alrededor de una hora y diez minutos (rome2rio, reservamos.mx, veico.com). No se encontró si es Pueblo Mágico: no se dice.
- **Talpa de Allende:** 125 a 135 km por Mascota; camión ATM desde una terminal pequeña en la colonia Versalles, de tres a cinco salidas al día, de tres a cuatro horas; el último de regreso sale de Talpa por la tarde (vallarta-adventures.com, enpuertovallarta.com.mx, rome2rio).
- **Majahuitas:** el hotel Majahuitas Resort cerró porque la Comunidad Indígena de Chacala no le renovó el arrendamiento (página de Facebook del hotel); hoy la cala se visita por el día (puertovallarta.net).
- **San Pancho:** camión Compostela con letrero a San Pancho desde la central o cruzando el puente peatonal frente al aeropuerto, de una hora a hora y media (rome2rio, everthewanderer.com). El mercado artesanal de los martes sale de `data/eventos/2026-12-semanales.json` (corroborado el 10 dic 2026).
- **Quimixto, Mismaloya, Yelapa, Majahuitas, Lo de Marcos y San Pancho:** lo demás (hoteles, tiempos de panga, cascada, oleaje, camión de Mismaloya) sale de las fichas verificadas (`data/fichas/`), por ejemplo Amaca Beach Retreat, Xinalani y Barceló Puerto Vallarta.
- Lo demás (tiempos en auto, qué hacer, Pueblo Mágico desde 2015) ya estaba en `web/lib/destinations.ts` y en las guías.

## Para sumar preguntas a otro destino

1. Mira en Search Console → Rendimiento → filtro de página `destin` qué buscan para ese destino.
2. Agrega la entrada en `destination-faqs.ts` y su traducción en `en/destination-faqs-en.ts`, con la misma clave (el `slug`) y las preguntas en el mismo orden.
3. Pon solo datos que se puedan comprobar; anota la fuente aquí.

**17 dic 2026, segunda tanda:** Zona Romántica, Mismaloya, Yelapa, Quimixto, Majahuitas, Lo de Marcos, San Pancho, El Tuito y Talpa de Allende, por búsquedas como "hospedaje en lo de marcos", "quimixto hoteles", "vuelos a quimixto", "hoteles en mismaloya", "donde es mismaloya", "majahuitas resort" y "el tuito jalisco como llegar". Ya son 18 de 23 destinos.

**17 dic 2026, tercera tanda:** Centro y Malecón, Zona Hotelera, Marina Vallarta, San Sebastián del Oeste y Mascota, por búsquedas como "malecon puerto vallarta como llegar", "puerto vallarta downtown", "zona hotelera norte / sur", "marina vallarta beach", "altura de san sebastian del oeste" y "mascota river". **Ya están los 23 destinos.** Datos de las fichas verificadas (Playa de Oro, hoteles de la Marina y de la Zona Hotelera, el tour de San Sebastián, Hacienda Caudillos, Puerto Mágico) y del camión ATM por Mascota (ver Talpa arriba). Para no afirmar lo que no se confirmó, no se nombra el letrero exacto de los camiones de la avenida ni dónde empieza la Zona Hotelera Sur.

Pendiente de revisar: la entrada de Lo de Marcos en `destinations.ts` nombra las calas "Los Venados y Miramar", y la ficha de la playa dice "Los Venados y Las Minitas". Las preguntas solo mencionan Los Venados.

## Cuándo revisar

Las páginas se publicaron el 17 dic 2026. Volver a ver la posición de estas búsquedas a mediados de enero de 2027 (Search Console tarda en reflejar los cambios).
