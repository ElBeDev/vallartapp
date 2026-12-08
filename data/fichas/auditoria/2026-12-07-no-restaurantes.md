# Auditoría: las 43 fichas que no son restaurantes ni bares

Fecha: 7 de diciembre de 2026. Es el paso 2 del [plan de fichas](../../../docs/datos/plan-de-fichas.md) (sección 9).

**Alcance:** las 43 fichas de la base en `Hotels` (7), `Activities` (10), `Yacht Rentals` (5), `Beaches` (6), `Spas & Wellness` (5), `Shopping` (5) y `Car & Moto Rental` (5), según la copia de la base del 7 de diciembre.

**Cómo se revisó:** con buscador y lectura de páginas: sitio oficial, plataformas, prensa local de Puerto Vallarta y OpenStreetMap (Nominatim) para ubicar. **No se abrió nada en el navegador.** Que una ficha diga "existe" no basta para ponerle `verified_at`: falta corroborarla en el navegador (sección 8, paso 2).

**Veredictos:**
- `mantener`: es real; hay que reescribir la descripción y completar los datos.
- `borrar`: no existe o es un duplicado.
- `reemplazar`: es genérica; se borra y entra la real que se propone.
- `fusionar con <slug>`
- `cambiar categoría`

Los hoteles de Centro, Zona Romántica y el Sur, y los tours de Marietas y ballenas, los está investigando otro agente para escribirles ficha nueva. De esos aquí solo se confirma que existen y su zona.

---

## Hallazgos generales

1. **Fotos:**
   - Ninguna de las 43 trae Unsplash. Las 122 fotos de Unsplash que hay en la base son de restaurantes y bares.
   - Cada ficha trae una sola foto, la del destino (`puertovallartamagico.com/fotos/…`). En **30 de 43** es la foto de **otro** destino:
     - todos los hoteles llevan `nuevo-vallarta.jpg`, aunque ninguno está en Nuevo Vallarta;
     - las tiendas llevan `sayulita-pueblo.jpg`, y las cinco están en Puerto Vallarta;
     - los spas llevan `san-pancho.jpg`;
     - las rentas de autos llevan `rio-ameca.jpg`;
     - los tours llevan `islas-marietas.jpg` aunque no vayan a Marietas.

   En la columna "fotos", `sitio ✓` quiere decir que la foto es la del destino correcto, y `sitio ✗ → x.jpg` da la foto de respaldo que le toca, de las que ya están en `web/lib/photos.ts`.
2. **Zonas:**
   - Las 43 traen la zona como **nombre** ("Centro", "Hotel Zone", "Marina", "Punta Mita"…), ninguna como rawValue.
   - La web las normaliza, pero la app hace `Neighborhood(rawValue:) ?? .centro` (`ios/VallartApp/ListingRepository.swift:63`), así que **hoy la app muestra las 43 como "Centro"**. Pasarlas al rawValue lo corrige.
   - Hay errores de zona además del formato:
     - Garza Blanca, Mousai, Hilton, Conchas Chinas y Mismaloya están en "Hotel Zone";
     - Galleria Dante y Mundo de Cristal están en "Centro", y son de la Zona Romántica;
     - Xinalani está en "Centro", y es de Quimixto.
3. **Datos de contacto inventados:** el script que cargó las fichas puso teléfonos, Instagram y direcciones verosímiles pero falsos. Algunas pistas:
   - Budget y "Vallarta Car Rental" comparten la dirección (Medina Ascencio 1728), que no es la de Budget;
   - "Boca Spa & Wellness PV" usa el teléfono viejo de Terra Noble (322 223 0308, según Fodor's);
   - el sitio de Wildlife Connection en la ficha (`.com.mx`) no existe, y el teléfono del Mariposario y su Instagram tampoco coinciden con los reales.

   **En las fichas que se mantienen, ningún dato de contacto vale sin volver a sacarlo de la fuente oficial.**
4. **El Marigalante se hundió** el 10 de octubre de 2025. Desde enero de 2026 opera el *Marigalante II*. Ver la tabla de yates.
5. **Para corregir en otros documentos:**
   - El ejemplo de `data/fichas/LEEME.md` pone el Hotel Mousai en `zonaRomantica` con dirección en Amapas. El Mousai está en el km 7.5 de la carretera a Barra de Navidad, dentro de Garza Blanca Preserve, que OpenStreetMap ubica en Mismaloya. Le toca `mismaloya`.
   - La sección 10 del plan pone el Hilton Vallarta Riviera en la Zona Hotelera. Está en el sur, en el km 4.5.
6. **Calificaciones:** como dice el plan, `rating` y `review_count` de las 43 se ponen en 0.

---

## Tours y actividades (`Activities`, 10)

| ref_code | slug | nombre | ¿existe? | zona correcta | categoría correcta | fotos | veredicto | notas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VM-T001 | marietas-islands-snorkeling-y-hidden-beach | Marietas Islands Snorkeling & Hidden Beach | La experiencia existe, pero la ficha no tiene operador: es genérica. El teléfono (322 297 1212) no aparece como de Vallarta Adventures, cuyo número actual es 322 889 6077 ([VA](https://www.vallarta-adventures.com/tour/marietas-eco-discovery/)) | `islasMarietas` | Activities | sitio ✓ (islas-marietas) | **borrar** (duplicado de VM-T005) | Se queda la de Eco Explorer (T005), que tiene operador real. El agente de tours decide si entra otra experiencia de Marietas (Vallarta Adventures por Viator, lancha desde Punta de Mita…) con su propio slug |
| VM-T002 | canopy-river-zip-line-y-atv | Canopy River Zip-line & ATV | Sí. Parque de tirolesas en el río Cuale, en [Civitatis](https://www.civitatis.com/es/puerto-vallarta/tour-aventura-canopy-river/) (`civ-canopy-river` en `enlaces.ts`). Su sitio canopyriver.com da error 526 | `centro` (el parque está río Cuale arriba, cerca del puente Jorullo, 20.575, −105.199 en OSM; recoge en Centro) | Activities | sitio ✗ → `rio-cuale.jpg` | **mantener** | Nombre: "Canopy River". La dirección está mal: no es la carretera a Boca de Tomatlán sino Camino Los Llanitos km 4.5, Los Almacenes, según los revendedores. El paquete de Civitatis es tirolesas (11), mula y tequila; la cuatrimoto es aparte. Falta un teléfono oficial |
| VM-T003 | whale-watching-pv | Whale Watching PV | No como negocio: nombre genérico, sin web ni teléfono | `marina` | Activities | sitio ✗ (islas-marietas) | **borrar** (duplicado de VM-T009) | Las ballenas las cubren Wildlife Connection (T009) y los enlaces `civ-ballenas` y `gyg-ballenas` |
| VM-T004 | sayulita-surf-school | Sayulita Surf School | **No se pudo confirmar.** Solo sale en directorios: [Yumping](https://www.yumping.com/en/water-sports/sayulita-surf-school--e19718696) (sin web, sin teléfono, sin reseñas fechadas). Su página de SayulitaLife ya da 404 y no hay sitio oficial | `sayulita` | Activities | sitio ✗ → `sayulita-dron.jpg` | **reemplazar** | Por **Marea Surf School**: [mareasayulita.com](https://www.mareasayulita.com/), Calle Pelícanos 5, Sayulita, WhatsApp +52 322 354 0303, @mareasurfschool, desde 2015, con reseñas de 2025. También está la [clase de surf de Civitatis en Sayulita](https://www.civitatis.com/en/sayulita/surfing-class) |
| VM-T005 | marietas-islands-snorkel-y-hidden-beach | Marietas Islands Snorkel & Hidden Beach | Sí: lo opera **Eco Explorer Vallarta** (@ecoexplorerpv), con oficina en Proa s/n, local 21, Condominio Marina del Rey, Marina Vallarta ([Yumping](https://www.yumping.com/en/water-sports/eco-explorer--e19656325), [Expedia](https://www.expedia.com/things-to-do/marietas-islands-snorkel-tour-hidden-beach.a2459731.activity-details)) | `islasMarietas` (sale de `marina`) | Activities | sitio ✓ (islas-marietas) | **mantener** (lo escribe el agente de tours) | La ficha dice que sale de la marina de La Cruz y da un teléfono 329: **sale de Marina Vallarta**. Teléfono en Trip.com: +52 322 221 3257 (por confirmar). No se encontró sitio propio |
| VM-T006 | butterfly-sanctuary-y-museum | Butterfly Sanctuary & Museum | Sí, pero se llama **Mariposario Jardín Mágico** ([jardinmagico.mx](https://jardinmagico.mx/)); está en [Civitatis](https://www.civitatis.com/mx/puerto-vallarta/visita-guiada-mariposario-jardin-magico/) y en [Viator](https://www.viator.com/tours/Puerto-Vallarta/Butterfly-Sanctuary-Guided-Tour/d630-290799P2) | `marina` (la más cercana: Las Mojoneras, junto al aeropuerto, 20.686, −105.212 en OSM). Ver duda 6 | Activities | sitio ✗ → `marina-vallarta.jpg` | **mantener** | Todo lo de contacto está mal. Lo real: Calle Golondrina 60, Fracc. Campo Verde (Rancho Madre Tierra), 48290; +52 322 239 3921; @mariposario_puerto_vallarta. En su sitio la reseña más reciente es de 2022: confirmar actividad reciente en sus redes |
| VM-T007 | horseback-riding-sierra-madre | Horseback Riding Sierra Madre | No: nombre genérico; @pvhorseriding no aparece | — | Activities | sitio ✗ (islas-marietas) | **reemplazar** | Por **Rancho El Charro**: [ranchoelcharro.com](https://www.ranchoelcharro.com/), Vicente Guerrero 494, Col. Playa Grande (El Pitillal), +52 322 294 1689, cabalgatas de 3 y 5 horas a río y cascada. Su sitio no tiene fechas: confirmar actividad 2025–2026. Zona sugerida: `hotelZone` (la más cercana; no hay zona para El Pitillal). Alternativa: Hacienda Doña Engracia, que se vende en cruceros y en [puertovallarta.net](https://www.puertovallarta.net/tour/horseback-riding-hacienda-dona-engracia/) |
| VM-T008 | bioluminescence-night-tour-los-arcos | Bioluminescence Night Tour — Los Arcos | La experiencia existe; el nombre y @pvbioluminescence son inventados | `mismaloya` (Los Arcos) | Activities | sitio ✗ → `mismaloya.jpg` | **reemplazar** | Por la experiencia real de [Civitatis: paseo en lancha al atardecer y bioluminiscencia en Los Arcos de Mismaloya](https://www.civitatis.com/es/puerto-vallarta/paseo-lancha-bioluminiscencia-arcos-mismaloya/) (punto de encuentro en Constitución 363, Zona Romántica; la lancha sale de Mismaloya; 3 horas). En Expedia la opera Vallarta Bionature Tours. No sale del muelle de Los Muertos, como dice la ficha |
| VM-T009 | whale-watching-wildlife-connection | Whale Watching — Wildlife Connection | Sí: [wildlifeconnection.com](https://wildlifeconnection.com/), con biólogos marinos y publicaciones de julio de 2025 | `marina` | Activities | sitio ✓ (ballena-jorobada) | **mantener** (lo escribe el agente de tours) | El sitio de la ficha (`wildlifeconnection.com.mx`) **no existe**: el bueno es `.com`. El teléfono también está mal: el real es +52 322 225 3621. Oficina en Paseo de la Marina Sur 214, Marina Vallarta |
| VM-T010 | los-arcos-snorkeling-y-cliff-jumping | Los Arcos Snorkeling & Cliff Jumping | La experiencia existe; el nombre y @losarcossnorkel son inventados | `mismaloya` | Activities | sitio ✗ → `mismaloya.jpg` | **reemplazar** | Por el tour de **Mismaloya Xtreme** (snorkel, clavados y playa desde Playa Mismaloya; [Expedia](https://www.expedia.com/things-to-do/los-arcos-5-islands-snorkeling-cliff-jumping-and-hidden-beach.a50078333.activity-details); sin sitio propio) o por el [snorkel en Los Arcos de Civitatis](https://www.civitatis.com/es/puerto-vallarta/snorkel-arcos-mismaloya/) (`civ-snorkel-arcos`, ya en `enlaces.ts`) |

## Yates y lanchas (`Yacht Rentals`, 5)

| ref_code | slug | nombre | ¿existe? | zona correcta | categoría correcta | fotos | veredicto | notas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VM-Y001 | private-yacht-charter-marietas | Private Yacht Charter — Marietas | No: genérico, sin web; el teléfono no aparece | `marina` | Yacht Rentals | sitio ✓ (marina-vallarta) | **reemplazar** | Por los **yates privados de Vallarta Adventures** ([vallarta-adventures.com/en/day-yacht-charters](https://www.vallarta-adventures.com/en/day-yacht-charters)), que salen de Marina Vallarta, del muelle de Los Muertos y de Nuevo Vallarta. Alternativa independiente: los yates de Marina Vallarta en Sailo o GetMyBoat (son mercados, no operadores) |
| VM-Y002 | sunset-sailing-cruise-pv | Sunset Sailing Cruise PV | No: genérico ("Dock B"); el teléfono no aparece | `marina` | Yacht Rentals | sitio ✓ (marina-vallarta) | **reemplazar** | Por el **velero al atardecer de Vallarta Adventures**, solo adultos, 3 horas en Beneteau o Leopard, sale de Marina Vallarta (Calle Mástil 13) y de Nuevo Vallarta ([VA](https://www.vallarta-adventures.com/tour/luxury-sunset-sailing/)). Ver duda 7 |
| VM-Y003 | pirate-ship-marigalante | Pirate Ship Marigalante | Sí, con cambios. El barco original **se hundió el 10 de octubre de 2025** ([Banderas News](https://banderasnews.com/?p=39204)). Lo sustituyó el *Marigalante II*, que según [Visit Puerto Vallarta](https://visitpuertovallarta.com/blog/three-new-must-see-experiences-in-puerto-vallarta-for-sea-lovers) zarpa desde el 6 de enero de 2026. Su sitio, [pirateshipvallarta.com](https://pirateshipvallarta.com/), vende el tour de día y el de noche | `marina` (sale de la Terminal Marítima) | Yacht Rentals según el plan; ver duda 8 | sitio ✓ (marina-vallarta) | **mantener** | Hay que actualizar todo: sitio `pirateshipvallarta.com` (no `marigalante.com.mx`), tel. +52 322 120 6798, @PirateShipVallarta. Check-in frente al estacionamiento de Puerto Mágico. La descripción no debe dar a entender que es el galeón de madera original. Confirmar en el navegador que el *Marigalante II* sigue zarpando |
| VM-Y004 | sport-fishing-charter-pv | Sport Fishing Charter PV | No: genérico ("Charter Dock"); @pvfishingcharters y el teléfono 322 225 8888 son inventados | `marina` | Yacht Rentals | sitio ✓ (marina-vallarta) | **reemplazar** | Por **Master Baiter's Sportfishing & Tackle**: [masterbaiters.com.mx](https://www.masterbaiters.com.mx/), Marina Vallarta, Las Palmas I, local 3, +52 322 209 1128, desde 2000, con reportes de pesca hasta noviembre de 2026 |
| VM-Y005 | luxury-catamaran-snorkel-tour | Luxury Catamaran Snorkel Tour | No: genérico ("Pier 3"); @pvluxurycatamaran es inventado | `majahuitas` | **Activities** (es un tour, no una renta) | sitio ✓ por la salida; mejor `lancha-majahuitas.jpg` | **reemplazar** y **cambiar categoría** | Por el tour **Yelapa y Majahuitas**: de Vallarta Adventures en Viator (`via-yelapa-va`) o en Civitatis (`civ-yelapa-majahuitas`), ya en `enlaces.ts`. Entra en el lote de tours de la costa sur (plan, paso 4) |

## Playas (`Beaches`, 6)

Las playas existen todas. Solo hay que corregir la zona y reescribir la descripción. Hay fotos de Commons para varias (sección 5 del plan).

| ref_code | slug | nombre | ¿existe? | zona correcta | categoría correcta | fotos | veredicto | notas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VM-P001 | playa-sayulita | Playa Sayulita | Sí (playa pública) | `sayulita` | Beaches | sitio ✗ (`zona-romantica.jpg`) → `sayulita-dron.jpg` | **mantener** | Lleva la foto de la Zona Romántica |
| VM-P002 | playa-los-muertos | Playa Los Muertos | Sí | `zonaRomantica` | Beaches | sitio ✓ (zona-romantica) | **mantener** | "Blue Chairs" en la descripción: confirmar que sigue con ese nombre antes de mencionarlo |
| VM-P003 | playa-bucerias | Playa Bucerías | Sí | `bucerías` | Beaches | sitio ✓ (bucerias) | **mantener** | — |
| VM-P004 | playa-punta-mita | Playa Punta Mita | Sí, pero el nombre es vago. La playa pública del pueblo es **El Anclote** ([Expedia](https://www.expedia.com/Playa-El-Anclote-Punta-de-Mita.d553248621532630089.Guia-Turistica)); la descripción mezcla las playas de los resorts (Four Seasons) | `puntaMita` | Beaches | sitio ✓ (punta-de-mita) | **mantener** | Ver duda 9: renombrar a "Playa El Anclote" (el slug no se cambia) o dejarla como la playa del pueblo de Punta de Mita. La descripción no debe vender las playas privadas de los resorts como públicas |
| VM-P005 | playa-conchas-chinas | Playa Conchas Chinas | Sí | **`zonaRomantica`** (hoy dice "Hotel Zone"; la regla del `LEEME.md` es que Conchas Chinas y Amapas van en `zonaRomantica`) | Beaches | sitio ✓ (zona-romantica) | **mantener** | Está al sur de Los Muertos (20.588, −105.243 en OSM), no en la Zona Hotelera |
| VM-P006 | playa-mismaloya | Playa Mismaloya | Sí | **`mismaloya`** (hoy dice "Hotel Zone") | Beaches | sitio ✓ (mismaloya) | **mantener** | — |

## Hoteles (`Hotels`, 7)

Casa Kimberly, Hacienda San Ángel, Garza Blanca, Mousai y el Hilton los investiga el agente de hoteles: aquí solo se confirma que existen y su zona. El W Punta de Mita va en el lote 3 (sección 11 del plan).

| ref_code | slug | nombre | ¿existe? | zona correcta | categoría correcta | fotos | veredicto | notas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VM-H001 | w-punta-de-mita | W Punta de Mita | Sí ([Marriott](https://www.marriott.com/en-us/hotels/pvrwh-w-punta-de-mita/overview)) | `puntaMita` | Hotels | sitio ✗ (`nuevo-vallarta.jpg`) → `punta-de-mita.jpg` | **mantener** | La dirección está mal. La real: Carretera Punta de Mita km 8.5, Desarrollo Costa Banderas, 63734; tel. +52 329 226 8333. Va el sitio de Marriott (la ficha no tiene) |
| VM-H002 | casa-kimberly | Casa Kimberly | Sí ([casakimberly.com](https://www.casakimberly.com/); Llave Michelin 2026) | `centro` | Hotels | sitio ✗ → `templo-de-guadalupe.jpg` | **mantener** (agente de hoteles) | Zaragoza 445 y +52 322 222 1336 coinciden con su sitio |
| VM-H003 | garza-blanca-preserve-resort-y-spa | Garza Blanca Preserve Resort & Spa | Sí ([garzablancaresort.com](https://www.garzablancaresort.com/puerto-vallarta/spa)) | **`mismaloya`** (hoy "Hotel Zone"). Km 7.5 de la carretera a Barra de Navidad; OSM lo ubica en Mismaloya (20.555, −105.263) | Hotels | sitio ✗ → `mismaloya.jpg` | **mantener** (agente de hoteles) | El sitio de la ficha es `garzablanca.com`; el oficial es `garzablancaresort.com`. Recibe el spa (VM-S001) |
| VM-H004 | hilton-vallarta-riviera | Hilton Vallarta Riviera | Sí: Hilton Vallarta Riviera All-Inclusive Resort ([OSM](https://nominatim.openstreetmap.org/search?q=Hilton+Vallarta+Riviera&format=json)) | **`mismaloya`**, ver duda 5 (hoy "Hotel Zone") | Hotels | sitio ✗ → `mismaloya.jpg` | **mantener** (agente de hoteles) | La dirección de la ficha (Medina Ascencio 4205, Zona Hotelera) **está mal**. Está en la carretera a Barra de Navidad km 4.5, 48390 (20.569, −105.251), entre Conchas Chinas y Punta Negra. Es un hotel del **Sur**, no de la Zona Hotelera como dice la sección 10 del plan. El sitio de la ficha es `hilton.com` a secas: poner su página |
| VM-H005 | hotel-encanto | Hotel Encanto | **No.** No sale en Booking, Expedia, Hoteles.com ni TripAdvisor, y el dominio de la ficha (`encantopv.com`) no resuelve | — | — | sitio ✗ | **borrar** | Si se quiere uno del mismo tipo (boutique solo para adultos en la loma), **Casa Cúpula**, en Amapas, Zona Romántica (LGBT+, solo adultos; en [Expedia](https://www.expedia.com/Puerto-Vallarta-Hotels-Casa-Cupula-Luxury-LGBT-Boutique-Hotel.h1621985.Hotel-Information)). Le toca al agente de hoteles |
| VM-H006 | hacienda-san-angel | Hacienda San Angel | Sí ([Michelin](https://guide.michelin.com/en/hotels-stays/puerto-vallarta/hacienda-san-angel-11730), reseñas de 2025) | `centro` | Hotels | sitio ✗ → `templo-de-guadalupe.jpg` | **mantener** (agente de hoteles) | Nombre con acento: "Hacienda San Ángel". Miramar 336, Centro |
| VM-H007 | hotel-mousai | Hotel Mousai | Sí ([Preferred Hotels](https://preferredhotels.com/hotels/mexico/hotel-mousai-puerto-vallarta-tafer-resort), [Michelin](https://guide.michelin.com/en/hotels-stays/puerto-vallarta/hotel-mousai-8158)) | **`mismaloya`** (hoy "Hotel Zone"; km 7.5, Torre 6 de Garza Blanca Preserve) | Hotels | sitio ✗ → `mismaloya.jpg` | **mantener** (agente de hoteles) | El ejemplo de `data/fichas/LEEME.md` la pone en `zonaRomantica` y en Amapas: hay que corregirlo. Teléfono del Mousai: +52 322 176 0738; el de la ficha es el general del resort |

## Spas (`Spas & Wellness`, 5)

| ref_code | slug | nombre | ¿existe? | zona correcta | categoría correcta | fotos | veredicto | notas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VM-S001 | garza-blanca-spa | Garza Blanca Spa | Existe, pero se llama **Spa Imagine**. Está en el piso 15 del Hotel Mousai, dentro de Garza Blanca Preserve ([garzablancaresort.com/puerto-vallarta/spa](https://www.garzablancaresort.com/puerto-vallarta/spa)) | `mismaloya` | — | sitio ✗ (`san-pancho.jpg`) | **fusionar con `garza-blanca-preserve-resort-y-spa`** | Su página habla solo de "huéspedes", los servicios se cargan a la habitación y no aceptan efectivo: no parece abierto al público. Mejor como etiqueta `con spa` en el hotel. Ver duda 3 |
| VM-S002 | spa-xinalani | Spa Xinalani | Sí: **Xinalani Retreat**, retiro de yoga y spa frente al mar en Quimixto, al que solo se llega en lancha ([xinalaniretreat.com](https://xinalaniretreat.com/), retiros con fechas en diciembre) | **`quimixto`** (hoy "Centro") | **Hotels** (con etiqueta `con spa`), ver duda 4 | sitio ✗ → `quimixto.jpg` | **cambiar categoría** | Es un hotel-retiro que se reserva por noche (está en Hoteles.com y Trip.com), así que como hotel puede llevar Booking o Expedia. Para visitantes de un día tiene un "Wellness Day Pass". `xinalani.com` redirige a `xinalaniretreat.com`; Instagram @xinalani (no @xinalaniretreat). El plan lo pone también en "Hoteles, solo en lancha" |
| VM-S003 | casa-de-los-suenos-wellness | Casa de los Sueños Wellness | **No.** Con ese nombre en Amapas solo hay un departamento en venta ([Pincali](https://www.pincali.com/en/home/casa-de-los-suenos-amapas)); @casasuenoswellness no aparece | — | Spas & Wellness | sitio ✗ | **reemplazar** | Por **Terra Noble**, centro de arte y sanación con spa, temazcal y ceremonias de cacao, en lo alto de la loma con vista a la bahía: [terranoble.com](https://terranoble.com/), Tulipanes 595, Col. 5 de Diciembre, +52 777 563 9376, zona `centro`. Su sitio dice © 2023 y no tiene eventos próximos: **confirmar que sigue activo** |
| VM-S004 | temazcal-ritual-y-yoga-pv | Temazcal Ritual & Yoga PV | No: genérico; @temazcalpv y el teléfono son inventados | — | Spas & Wellness | sitio ✗ | **reemplazar** | Por **Temazcal Sagrado de Amor** (Casa de Sanación Balam, Puerto Vallarta; en [Airbnb Experiencias](https://www.airbnb.com/experiences/356566) con 4.98 y unas 296 reseñas; en español e inglés). No paga afiliado. Con afiliado está el temazcal de [Viator/TripAdvisor](https://www.tripadvisor.com/Attraction_Review-g150793-d16745699-Reviews-Temazcal_Puerto_Vallarta-Puerto_Vallarta.html) (2 h 30, desde 85 USD), pero el anuncio es viejo y está por confirmar. La zona depende de cuál se elija |
| VM-S005 | boca-spa-y-wellness-pv | Boca Spa & Wellness PV | No: genérico. Su teléfono (322 223 0308) es el viejo de Terra Noble según [Fodor's](https://www.fodors.com/world/mexico-and-central-america/mexico/puerto-vallarta/review-461015.html) | — | Spas & Wellness | sitio ✗ | **reemplazar** | Por **Metamorfosis Day Spa**: Francisca Rodríguez 159, Zona Romántica, entre Los Muertos y el borde de la Zona Romántica; masajes y pedicura; sale en la lista de spas de [Hoteles.com](https://www.hotels.com/go/mexico/best-spas-puerto-vallarta). Zona `zonaRomantica`. No tiene sitio propio en los resultados: confirmar sus redes |

## Compras (`Shopping`, 5)

| ref_code | slug | nombre | ¿existe? | zona correcta | categoría correcta | fotos | veredicto | notas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VM-C001 | mercado-de-artesanias | Mercado de Artesanías | Sí, pero su nombre es **Mercado Municipal Río Cuale** ([puertovallarta.net](https://www.puertovallarta.net/what_to_do/cuale-river-municipal-market)) | `centro` | Shopping | sitio ✗ (`sayulita-pueblo.jpg`) → `rio-cuale.jpg` | **mantener** | Dirección: Agustín Rodríguez s/n, Centro (no el 164), en la orilla norte del río, con fondas en el piso de arriba. No confundirlo con los puestos de la Isla del Río Cuale, que son otro mercado |
| VM-C002 | galeria-dante | Galería Dante | Sí: **Galleria Dante** ([galleriadante.com](https://www.galleriadante.com/)); participa en el South Side Shuffle de febrero de 2026 ([Out and About PV](https://outandaboutpv.com/?p=162830)) | **`zonaRomantica`** (hoy "Centro"; Basilio Badillo 269) | Shopping | sitio ✗ → `zona-romantica.jpg` | **mantener** | El sitio de la ficha está mal escrito (`galeriadante.com`, con una sola l). Tel. (322) 222 2477. Arriba está su bar de vinos, Di Vino Dante |
| VM-C003 | la-comer-supermarket | La Comer Supermarket | Existe La Comer en Puerto Vallarta, pero en Av. Francisco Villa 1285, Fluvial ([Rappi](https://www.rappi.com.mx/tiendas/marca-la-comer-supermercado)); la dirección de la ficha está mal | `hotelZone` si se queda | Shopping | sitio ✗ | **borrar** | Un supermercado no es una recomendación de guía y no aporta como ficha. Si se quiere esa información, va en una guía de "Planea" (compras para estancias largas). Ver duda 2 |
| VM-C004 | mundo-de-cristal | Mundo de Cristal | Sí ([mundodecristal.com.mx](https://www.mundodecristal.com.mx/), © 2026, imágenes subidas en 2026) | **`zonaRomantica`** (hoy "Centro"; Insurgentes 333, esquina con Basilio Badillo) | Shopping | sitio ✗ → `zona-romantica.jpg` | **mantener** | Vidrio soplado de Jalisco y Guanajuato, y talavera de Puebla: la descripción actual dice que todo es de Jalisco y Guanajuato. Tel. 322 222 4157 (coincide); WhatsApp 322 124 2409 |
| VM-C005 | flea-market-malecon | Flea Market Malecon | **No.** No hay un mercado de fin de semana en el malecón | — | Shopping | sitio ✗ | **reemplazar** | Por el **Olas Altas Farmers' Market** (antes Old Town Farmers' Market): sábados de 9:00 a 14:00, de noviembre de 2025 a abril de 2026, en el parque Lázaro Cárdenas, Zona Romántica ([Visit Puerto Vallarta](https://visitpuertovallarta.com/events/olas-altas-farmers-market-2025-2026)). Zona `zonaRomantica`, foto `parque-lazaro-cardenas.jpg`. Es de temporada: decirlo en la descripción |

## Renta de autos (`Car & Moto Rental`, 5)

| ref_code | slug | nombre | ¿existe? | zona correcta | categoría correcta | fotos | veredicto | notas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VM-A001 | moto-rent-pv | Moto Rent PV | No: genérico; @motorentpv y el teléfono 322 222 1234 son inventados | — | Car & Moto Rental | sitio ✗ (`rio-ameca.jpg`) | **borrar** | No se encontró una arrendadora de motos con nombre y sitio propio que se pueda confirmar. Solo hay anuncios sin nombre de Italika en Mezcales, Nayarit ([Riderly](https://riderly.com/rentals/details/italika-vitalia-150-mezcales-mexico-clg24xglek/)) y los scooters eléctricos de [Levy](https://www.levyelectric.com/electric-scooter-rentals/puerto-vallarta), por app. Si se quiere ocupar el lugar: carritos de golf en Punta de Mita (Yalku Tours, en [Expedia](https://www.expedia.com/zh/things-to-do/punta-de-mita-golf-cart-rentals.a47437047.activity-details)) |
| VM-A002 | vallarta-car-rental | Vallarta Car Rental | **No.** Ningún negocio con ese nombre; comparte la dirección con Budget | — | Car & Moto Rental | sitio ✗ | **reemplazar** | Por **Gecko Rent a Car**, arrendadora local: [geckorentcar.com](http://www.geckorentcar.com/). Oficinas en Las Palmas 140, Villa Las Flores, Puerto Vallarta (+52 322 315 9830) y en Héroe de Nacozari 15, Bucerías (+52 329 298 0339). Reseñas de enero y febrero de 2026. Zona `marina` (la oficina de Puerto Vallarta está junto al aeropuerto) o `bucerías` |
| VM-A003 | budget-rent-a-car-puerto-vallarta | Budget Rent a Car Puerto Vallarta | Sí ([budget.com](https://www.budget.com/en/locations/mx/puerto-vallarta)) | **`marina`** (hoy "Hotel Zone"; las dos oficinas están junto al aeropuerto) | Car & Moto Rental | sitio ✗ → `marina-vallarta.jpg` | **mantener** | La dirección está mal. Las reales: mostrador en el aeropuerto (Km 7.5 Carretera a Tepic, 24 horas) y oficina en Francisco Medina Ascencio 141, Villa Las Flores, +52 322 221 1210. El sitio `budget.com.mx` no se comprobó; la página oficial de la sucursal es la de budget.com. El botón que paga es el de Discover Cars a PVR |
| VM-A004 | pv-golf-carts-y-utv-rentals | PV Golf Carts & UTV Rentals | No: genérico; @pvgolfcarts es inventado | — | Car & Moto Rental (con etiqueta de carrito de golf) | sitio ✗ | **reemplazar** | Por **Pacific Coast Golf Car Rental**, en Sayulita: carritos eléctricos de 4 y 6 plazas, calle Pescadores, en [SayulitaLife](https://www.sayulitalife.com/pacificcoast) desde 2013. No tiene sitio propio y las reseñas son de 2019: confirmar que sigue. Alternativas en Sayulita: Ocean, Nava o Mexico Golf Carts (todas en SayulitaLife). Zona `sayulita`, foto `sayulita-dron.jpg`. En Nuevo Vallarta casi no se usan carritos; el plan los pide en Sayulita y Punta de Mita |
| VM-A005 | cycling-pv-bike-tours-y-rentals | Cycling PV — Bike Tours & Rentals | No: genérico; @cyclingpv y el teléfono son inventados | — | **Activities** (es sobre todo tours) | sitio ✗ | **reemplazar** y **cambiar categoría** | Por **EcoRide Mexico**: tours en bici de montaña y eléctrica, caminatas a El Salto y Las Ánimas, y renta de bicis. [ecoridemex.com](https://www.ecoridemex.com/), Guerrero 349, Centro, WhatsApp +52 322 241 7160, @ecoridemex, desde 2002, con reseñas de noviembre de 2025 y febrero de 2026. Zona `centro`. Está en [Civitatis](https://www.civitatis.com/en/puerto-vallarta/bicycle-tour), por confirmar si es el mismo operador |

---

## Resumen

| Veredicto | Cuántas | Fichas |
| --- | --- | --- |
| **Mantener** | **21** | T002, T005, T006, T009 · Y003 · P001–P006 · H001, H002, H003, H004, H006, H007 · C001, C002, C004 · A003 |
| **Borrar** | **5** | T001 y T003 (duplicados) · H005 (Hotel Encanto, no existe) · C003 (La Comer) · A001 (Moto Rent PV, sin reemplazo confiable) |
| **Reemplazar** | **15** | T004, T007, T008, T010 · Y001, Y002, Y004, Y005 · S003, S004, S005 · C005 · A002, A004, A005 |
| **Fusionar** | **1** | S001 (Garza Blanca Spa) con `garza-blanca-preserve-resort-y-spa` |
| **Solo cambiar categoría** | **1** | S002 (Xinalani) a Hotels |
| **Total** | **43** | |

Además, cambian de categoría dos de las que se reemplazan: Y005 pasa a Activities (tour Yelapa y Majahuitas) y A005 pasa a Activities (EcoRide).

**Zona** (las 43 se pasan al rawValue). Además, cambian de zona:
- a `mismaloya`: H003, H004, H007, P006 (y S001, que se fusiona);
- a `zonaRomantica`: P005, C002, C004;
- a `quimixto`: S002;
- a `marina`: A003 y T006;
- a `islasMarietas`: T001 (se borra) y T005.

**Fotos:** ninguna de Unsplash. 30 de las 43 llevan la foto de respaldo de otro destino; para las que se quedan, la tabla da la que corresponde. Ninguna tiene foto propia del lugar.

### Lo que se borra o se reemplaza

| Ficha actual | Veredicto | Entra en su lugar |
| --- | --- | --- |
| VM-T001 Marietas Islands Snorkeling & Hidden Beach | borrar (duplicado) | — (queda VM-T005, Eco Explorer) |
| VM-T003 Whale Watching PV | borrar (duplicado) | — (queda VM-T009, Wildlife Connection) |
| VM-T004 Sayulita Surf School | reemplazar | Marea Surf School (mareasayulita.com) |
| VM-T007 Horseback Riding Sierra Madre | reemplazar | Rancho El Charro (ranchoelcharro.com) |
| VM-T008 Bioluminescence Night Tour — Los Arcos | reemplazar | Bioluminiscencia en Los Arcos de Mismaloya (Civitatis) |
| VM-T010 Los Arcos Snorkeling & Cliff Jumping | reemplazar | Mismaloya Xtreme o snorkel en Los Arcos (Civitatis, `civ-snorkel-arcos`) |
| VM-Y001 Private Yacht Charter — Marietas | reemplazar | Yates privados de Vallarta Adventures |
| VM-Y002 Sunset Sailing Cruise PV | reemplazar | Velero al atardecer de Vallarta Adventures |
| VM-Y004 Sport Fishing Charter PV | reemplazar | Master Baiter's Sportfishing (masterbaiters.com.mx) |
| VM-Y005 Luxury Catamaran Snorkel Tour | reemplazar (a Activities) | Tour Yelapa y Majahuitas (Viator o Civitatis) |
| VM-H005 Hotel Encanto | borrar | (opcional) Casa Cúpula, agente de hoteles |
| VM-S003 Casa de los Sueños Wellness | reemplazar | Terra Noble (terranoble.com) |
| VM-S004 Temazcal Ritual & Yoga PV | reemplazar | Temazcal Sagrado de Amor (Airbnb) o el temazcal de Viator |
| VM-S005 Boca Spa & Wellness PV | reemplazar | Metamorfosis Day Spa (Zona Romántica) |
| VM-C003 La Comer Supermarket | borrar | — |
| VM-C005 Flea Market Malecon | reemplazar | Olas Altas Farmers' Market |
| VM-A001 Moto Rent PV | borrar | (opcional) carritos de golf en Punta de Mita (Yalku Tours) |
| VM-A002 Vallarta Car Rental | reemplazar | Gecko Rent a Car (geckorentcar.com) |
| VM-A004 PV Golf Carts & UTV Rentals | reemplazar | Pacific Coast Golf Car Rental (Sayulita) |
| VM-A005 Cycling PV — Bike Tours & Rentals | reemplazar (a Activities) | EcoRide Mexico (ecoridemex.com) |

### Dudas para el dueño

1. **¿Se borran o se reemplazan las genéricas?** (Ya está en la sección 12 del plan.) Aquí se propone reemplazar donde hay un negocio real claro y borrar donde no.
2. **Supermercado (La Comer):** se propone borrarlo. ¿Quieres fichas "prácticas" (súper, farmacia, cajero) en Compras, o eso va en una guía de Planea?
3. **Spas de hotel:** el Spa Imagine de Garza Blanca solo cobra a la habitación. ¿Se fusiona con el hotel, como aquí se propone, o los spas de los hoteles grandes van como ficha aparte (la sección 10 del plan los cuenta para la meta de 15 spas)? Si van aparte, solo deberían entrar los que aceptan a visitantes que no se hospedan.
4. **Xinalani:** ¿Hotels (con `con spa`, cobrando Booking o Expedia) o Spas? Se propone Hotels. Con el pase de día podría tener las dos fichas, pero no conviene duplicar.
5. **Hotel Zone Sur:** no hay zona para la franja entre Conchas Chinas y Punta Negra. El Hilton Vallarta Riviera (km 4.5) queda entre las dos. Con la regla del `LEEME.md` se propone `mismaloya`, pero un viajero lo pensaría "cerca de la Zona Romántica". ¿`mismaloya` o `zonaRomantica`?
6. **Lugares fuera de las zonas:** el Mariposario (Las Mojoneras, junto al aeropuerto), Rancho El Charro (El Pitillal) y Canopy River (río Cuale arriba) no caen en ninguna zona. Se proponen `marina`, `hotelZone` y `centro`. ¿Vale, o se crea una zona "Sierra / Puerto Vallarta interior"?
7. **Vallarta Adventures:** dos de los reemplazos de yates (yate privado y velero al atardecer) son suyos, y vende por Viator, donde aún falta darse de alta. ¿Está bien, o prefieres operadores independientes aunque no paguen afiliado?
8. **Marigalante:** el plan lo pone en Yates. Es un tour con show y no se renta. ¿Se queda en `Yacht Rentals` o pasa a `Activities`?
9. **Playa Punta Mita:** ¿se renombra a "Playa El Anclote" (el slug `playa-punta-mita` se queda), o se borra y entra El Anclote con su propio slug, como está en la lista de la sección 10?
10. **Temazcal:** el reemplazo con más reseñas (Temazcal Sagrado de Amor) solo se vende en Airbnb y no paga afiliado. ¿Se prefiere el de Viator, aunque su anuncio sea viejo?
11. **Zonas solo de la web** (`islasMarietas`, `quimixto`, `majahuitas`): la app las muestra como "Centro" hasta que su enum las tenga. ¿Se agregan a la app en la próxima versión?

### Lo que falta para cerrar estas 43

- Corroborar en el navegador las que se mantienen y los reemplazos (sitio, redes con actividad 2025–2026, páginas en Civitatis, GetYourGuide y Viator), como pide la sección 8 del plan.
- Volver a sacar teléfono, Instagram, sitio y dirección de la fuente oficial en todas las que se mantienen: los de la base no sirven.
- Coordenadas de OpenStreetMap: las de la base no tienen fuente.
- Descripciones nuevas en español y en inglés (sección 6 del plan) y etiquetas del vocabulario cerrado (sección 7).
