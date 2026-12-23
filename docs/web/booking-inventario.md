# Booking: inventario de hoteles

Qué hotel está ligado a qué página de Booking (y de Expedia y Hoteles.com), cómo se comprobó y qué falta. **Es la fuente de verdad para Booking**, igual que `docs/negocio/afiliados/booking-inventario.md` de Tequis. Se actualiza cada vez que se carga un lote de hoteles o se revisa. Programas y plantillas: [`plan-afiliados.md`](plan-afiliados.md). Cómo se hacen las fichas: [`../datos/plan-de-fichas.md`](../datos/plan-de-fichas.md).

**Última revisión:** 23 dic 2026, en el navegador (Chrome); ver [Revisión del 23 dic 2026](#4-revisión-del-23-dic-2026). **Siguiente:** marzo de 2027 (cada tres meses).

## Estado en una línea

**58 hoteles verificados**, **53 con su página de Booking** ligada y comprobada en el navegador, casi todos también con Expedia y Hoteles.com (23 dic 2026). Lotes 1, 2a, 2b y 3: de Mismaloya a San Pancho, más Quimixto y San Sebastián del Oeste.

## Dónde sale Booking en el sitio

| Lugar | Cómo | Nota |
|---|---|---|
| Ficha de hotel | Bloque "Reserva tu estancia" con fechas (`StayDates`): Booking primero, luego Expedia, Hoteles.com y Vrbo (`web/lib/cta.ts`) | Si la ficha tiene su página en `listing_links`, el botón va directo a ella con las fechas; si no, Booking busca el nombre del hotel (solo si no tiene página en ninguna otra plataforma, desde el 23 dic 2026) |
| "Dónde dormir cerca" (`StayNearby`) | Fichas de tours, yates, playas, spas y compras: hasta 4 hoteles verificados con plataforma, a menos de 25 km | Nunca en bares ni restaurantes (Booking prohíbe su anuncio junto a alcohol) |
| Buscador de hoteles (`/reservar`) y destinos | Búsqueda de Booking por destino, con fechas | Ver `plan-afiliados.md` |

Cada clic sale por `/ir/<slug>/booking?src=ficha&ci=…&co=…&ad=…` con la plantilla `AFFILIATE_BOOKING` (CJ) y el `sid` `<ref_code>_<página>-<idioma>`, por ejemplo `vm-h002_ficha-es`. **El sid dice en el reporte de CJ qué ficha dejó la reserva.**

## Cómo se comprueba

En el navegador, desde booking.com (Booking bloquea a los scripts): se abre cada `/hotel/mx/<slug>.es.html` y se leen sus datos estructurados (`application/ld+json`) y su punto del mapa (`data-atlas-latlng`). Pasa si el **nombre** es el del hotel, la **dirección** coincide y el punto queda a **menos de 300 m** de las coordenadas de la ficha. Expedia y Hoteles.com: la página abre en su dominio y el título es el del hotel. Las reseñas de Booking solo sirven para saber cuánto mueve cada hotel; **no se publican**.

## 1. Hoteles con Booking

Comprobados el 7 dic 2026 en el navegador: nombre y dirección de los datos estructurados de Booking, y su punto del mapa a menos de 300 m del de la ficha (o, si la ficha no tenía coordenadas, las de Booking). Detalle de cada uno (nombre en Booking, slugs viejos, por qué se cambió algo) en `notes` de su JSON en `data/fichas/hoteles/`.

| Ref | Hotel | Zona | Booking `/hotel/mx/…` | Expedia | Hoteles.com |
|---|---|---|---|---|---|
| H001 | W Punta de Mita | `puntaMita` | `w-punta-de-mita` | h15281436 | ho596278 |
| H003 | Garza Blanca Preserve Resort & Spa | `mismaloya` | `garza-blanca-preserve-resort-spa` | h2614708 | ho313626 |
| H004 | Hilton Vallarta Riviera | `mismaloya` | `hilton-vallarta-riviera-all-inclusive-resort` | h11547659 | ho532173 |
| H006 | Hacienda San Angel | `centro` | `hacienda-san-angel` | h9780009 | ho488422 |
| H007 | Hotel Mousai Puerto Vallarta | `mismaloya` | `mousai` | h7277386 | ho448946 |
| H008 | Villa Premiere Boutique Hotel & Romantic Getaway | `centro` | `villa-premiere-boutique-hotel-and-romantic-getaway` | h428592 | ho186678 |
| H009 | Playa Los Arcos Hotel Beach Resort & Spa | `zonaRomantica` | `playa-los-arcos` | h173577 | ho230686 |
| H010 | Almar Resort | `zonaRomantica` | `almar-resort-luxury-all-suites-amp-spa` | h12488321 | ho556952 |
| H011 | Blue Chairs Beachfront Resort | `zonaRomantica` | `blue-chairs-resort-by-the-sea` | h1683671 | ho256152 |
| H012 | Casa Doña Susana | `zonaRomantica` | `casa-dona-susana` | h14920 | ho230679 |
| H013 | Grand Miramar All Luxury Suites & Residences | `zonaRomantica` | `grand-miramar-club` | h3438648 | ho340842 |
| H014 | Hyatt Ziva Puerto Vallarta | `zonaRomantica` | `hyatt-ziva-puerto-vallarta` | h8822832 | ho470986 |
| H015 | Barceló Puerto Vallarta | `mismaloya` | `barcelo-la-jolla-de-mismaloya` | h16535 | ho198977 |
| H016 | Dreams Vallarta Bay Resort & Spa | `hotelZone` | `dreams-vallarta-bay-resorts-spa` | h4943508 | ho403481 |
| H017 | Hotel Mio Vallarta | `hotelZone` | `mio-vallarta` | h39488040 | ho1264617280 |
| H018 | Sheraton Buganvilias Puerto Vallarta | `hotelZone` | `sheraton-buganvillas-resort-convention-center` | h24197 | ho193782 |
| H019 | Fiesta Americana Puerto Vallarta All Inclusive & Spa | `hotelZone` | `fiesta-americana-puerto-vallarta` | h19131 | ho203386 |
| H020 | Plaza Pelícanos Grand Beach Resort | `hotelZone` | `plaza-pelicanos-grand-beach-resort` | h3920992 | ho364674 |
| H021 | Sunset Plaza Beach Resort & Spa | `hotelZone` | `sunset-plaza-beach-resort-spa` | h3817000 | ho355624 |
| H022 | Krystal Puerto Vallarta | `hotelZone` | `nh-krystal-puerto-vallarta` | h11999 | ho115035 |
| H023 | Fiesta Inn Puerto Vallarta Isla | `hotelZone` | `fiesta-inn-puerto-vallarta-isla` | h16589425 | ho647117 |
| H024 | The Westin Playa Vallarta | `marina` | `the-westin-playa-vallarta-an-all-inclusive-resort` | h118832691 | ho3803646112 |
| H025 | Marriott Playa Vallarta | `marina` | `marriott-casamagna-puerto-vallarta-resort` | h26471 | ho121147 |
| H026 | Casa Velas | `marina` | `casa-vellas-boutique` | h5653 | ho241403 |
| H027 | Velas Vallarta | `marina` | `velas-vallarta-suite-resort-all-inclusive` | h1681 | ho198978 |
| H028 | Meliá Puerto Vallarta | `marina` | `melia-puerto-vallarta` | h69945 | ho135226 |
| H029 | Grand Park Royal Puerto Vallarta | `mismaloya` | `grand-park-royal-luxury-puerto-vallarta` | h27346450 | ho876086400 |
| H030 | Hotel Rosita | `centro` | `rosita` | h889365 | ho196848 |
| H031 | Grand Velas Riviera Nayarit | `nuevaVallarta` | `grand-velas-all-suites-spa-resort` | h996714 | ho220535 |
| H033 | Hotel Riu Palace Pacifico | `nuevaVallarta` | `riu-palace-pacifico-all-inclusive-adults-only` | h1928037 | ho266507 |
| H034 | Hard Rock Hotel Vallarta | `nuevaVallarta` | `vallarta-palace` | h5216008 | ho412636 |
| H035 | Paradise Village Beach Resort & Spa | `nuevaVallarta` | `paradise-village` | h1729 | ho140620 |
| H036 | Marival Distinct All-Suites & World Spa | `nuevaVallarta` | `marival-distinct-luxury-residence-all-inclusive1` | h3030483 | ho332735 |
| H037 | Villa del Palmar Flamingos Beach Resort & Spa | `nuevaVallarta` | `villa-del-palmar-flamingos-beach-resort` | h1071939 | ho220645 |
| H038 | Villa La Estancia Beach Resort & Spa Riviera Nayarit | `nuevaVallarta` | `villa-la-estancia-beach-resort` | h1737201 | ho257866 |
| H039 | Hotel Villa Varadero | `nuevaVallarta` | `villa-varadero` | h73268 | ho259981 |
| H040 | Grand Decameron Complex Bucerías | `bucerías` | `grand-decameron-complex-bucerias-a-trademark-all-inclusive-resort` | h485427 | ho213983 |
| H041 | Hotel Palmeras Bucerías | `bucerías` | `palmeras` | h53714404 | ho1719860928 |
| H042 | Delta Hotels Riviera Nayarit | `laCruz` | `delta-by-marriott-riviera-nayarit-an-all-inclusive-resort` | h70035775 | ho2242144800 |
| H043 | Villa Bella B&B Suites | `laCruz` | `villa-bella-bed-amp-breakfast-inn` | h968223 | ho476135 |
| H044 | Four Seasons Resort Punta Mita | `puntaMita` | `four-seasons-resort-punta-mita` | h519048 | ho327568 |
| H045 | The St. Regis Punta Mita Resort | `puntaMita` | `the-st-regis-punta-mita-resort` | h1929211 | ho267783 |
| H046 | Conrad Punta de Mita | `puntaMita` | `conrad-playa-mita` | h40733092 | ho1304458944 |
| H047 | Susurros del Corazón, Auberge Collection | `puntaMita` | `susurros-del-corazon-auberge-resorts-collection-punta-de-mita` | h76431352 | ho2446803264 |
| H048 | Iberostar Selection Playa Mita | `puntaMita` | `iberostar-playa-mita` | h6735547 | ho442659 |
| H050 | Armony Marival Resort & Spa Punta de Mita, MGallery | `puntaMita` | `marival-armony-resort-and-suites-punta-de-mita` | h35660692 | ho1142142144 |
| H053 | Hotel Boutique Distrito 88 | `sayulita` | `distrito-88-boutique-solo-adultos` | h34823930 | ho1115365760 |
| H054 | La Bohème Sayulita | `sayulita` | `la-boheme-sayulita` | h104078008 | ho3331496256 |
| H055 | Hotel Cielo Rojo | `sanPancho` | `cielo-rojo` | h19423375 | ho622548000 |
| H056 | Hotel Casa San Pancho | `sanPancho` | `hotel-casa-san-pancho` | h12808472 | ho559375 |
| H057 | Amaca Beach Retreat | `quimixto` | `el-grullo-natutista-vegan-wellness-centre-spa` | h40282704 | ho1290046528 |
| H058 | Hotel Hacienda Caudillos | `sanSebastian` | `hacienda-matel-san-sebastian-del-oeste` | — | — |
| S002 | Xinalani Retreat | `quimixto` | `xinalani-retreat-puerto-vallarta` | h20164705 | ho646270560 |

## 2. Hoteles sin Booking (5)

Llevan Expedia u Hoteles.com si los tienen, y entonces el botón de Booking no sale. Si no están en ninguna (Vidanta, Playa Escondida), Booking busca su nombre.

| Ref | Hotel | Zona | Booking | Expedia | Hoteles.com |
|---|---|---|---|---|---|
| H002 | Casa Kimberly | `centro` | — (no admite reservas ahí) | h14919137 | ho582215 |
| H032 | Vidanta Nuevo Vallarta | `nuevaVallarta` | — | — | — |
| H049 | Imanta Resorts Punta de Mita | `puntaMita` | — | h4507132 | ho385731 |
| H051 | Haramara Retreat | `sayulita` | — | h115486702 | ho3696574464 |
| H052 | Hotel Playa Escondida | `sayulita` | — | — | — |

Por qué: la página de Casa Kimberly en Booking (`casa-kimberly`) existe, pero dice que no admite reservas (23 dic 2026); Vidanta vende solo en su sitio; Imanta y Haramara no están en Booking; la página de Booking de Playa Escondida ya no existe.

## 3. Fuera, con motivo

| Hotel | Por qué |
|---|---|
| Hotel Encanto (H005, ficha vieja) | No existe en Puerto Vallarta: su dominio no resuelve y el nombre solo aparece en otras ciudades. Ficha cerrada (`is_open = false`) el 7 dic 2026 |
| Hotel Posada Río Cuale | El hotel se demolió; hoy es un edificio de condominios con el mismo nombre |
| Verana (Yelapa), Hacienda Jalisco, Hotel Lagunita, Casa Pericos | Dominio caído o vendido, o no aceptan reservas: no se pudo confirmar que operen |
| Krystal Grand Puerto Vallarta, Villa del Palmar Puerto Vallarta | Varias páginas que se confunden entre sí o sitio que no responde: pendientes para otro lote |
| Hotel Catedral Vallarta | Sigue en Booking (`catedral-vallarta`), Expedia y Hoteles.com, pero su dominio redirige a un sitio ajeno, no tiene redes ni teléfono oficial: no se pudo confirmar que opere |

## 4. Revisión del 23 dic 2026

Se abrieron las páginas directas, sin código de afiliado, para no ensuciar los reportes con clics falsos.

| Plataforma | Resultado |
|---|---|
| Booking | 54 de 54 páginas existen. Con fechas (19 al 21 ene 2027, 2 adultos), 52 dan cuartos y precio. **Casa Kimberly** no admite reservas: quitada. **Amaca** estaba llena esas noches; en otras cinco fechas sí vende |
| Expedia | 44 de 44 existen con su nombre. Con las mismas fechas, 43 muestran precios; Haramara no cargó, pero en Hoteles.com sí muestra precio |
| Hoteles.com | 41 de 41 existen con su nombre |

**Cambiaron de dirección en Booking** (redirigía bien; puesta la nueva): Dreams Vallarta Bay y Grand Decameron.

**Páginas agregadas** a 13 hoteles que solo tenían Booking, o Booking y Expedia:

- Abiertas en Hoteles.com con precio: W Punta de Mita, Four Seasons, St. Regis, Conrad.
- Abiertas sin fechas, con el nombre correcto: Armony, Amaca.
- Abiertas en una segunda vuelta el mismo día, en Expedia y Hoteles.com, con nombre, dirección y precio correctos para el 19 al 21 ene 2027: Susurros del Corazón, Iberostar Playa Mita, Cielo Rojo, Casa San Pancho, Xinalani, Distrito 88 y La Bohème; y W Punta de Mita en Expedia.
- Encontradas en esa vuelta y agregadas: Distrito 88 y La Bohème en Expedia, y Villa del Palmar Flamingos en Hoteles.com. No queda ninguna por abrir.

**Para la próxima:** Expedia y Hoteles.com bloquean después de unas 60 páginas seguidas. Conviene revisar por partes. En los hoteles nuevos, el número de Hoteles.com suele ser el de Expedia × 32 + 1,000,000.
