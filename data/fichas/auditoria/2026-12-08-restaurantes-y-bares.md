# Auditoría: restaurantes y bares (79 de la base y 19 nuevos)

Fecha: 8 de diciembre de 2026. Es el paso 10 del [plan de fichas](../../../docs/datos/plan-de-fichas.md): los 43 restaurantes y 36 bares que había en la base (salidos de los scripts viejos) y los restaurantes nuevos para llegar a la meta.

**Cómo se hizo:**
1. **Investigación** con buscador y lectura de páginas, en paralelo por grupos: A (restaurantes del Centro), B (restaurantes fuera del Centro), C (bares de la Zona Romántica), D (bares fuera de ella), E1 (restaurantes nuevos de Puerto Vallarta) y E2 (restaurantes nuevos de Nayarit). Sus tablas van abajo, tal como quedaron; los archivos que mencionan (`lote-A-…json`, etc.) ya están en `restaurantes/` y `bares/`.
2. **Comprobación en el navegador** (Chrome, con sesión en Instagram y Facebook): perfil de cada lugar y fecha de su publicación más reciente, datos de su página de Facebook, su sitio web, si Google lo marca cerrado (solo eso: no se copió nada de Google), las fotos de Commons revisadas a ojo y las coordenadas. El registro está en la última sección. **Lo comprobado en el navegador manda sobre lo que dicen las tablas de los agentes.**

## Resultado

| | Había | Se cargan | Verificadas | Pendientes (no se cargan) | Se cierran en la base |
| --- | --- | --- | --- | --- | --- |
| Restaurantes | 43 | 31 que ya estaban (2 vienen de bares) + 18 nuevos = **49** | 38 | 3 | 13 (Salud Super Food ya estaba cerrada) |
| Bares | 36 | **14** (y 2 pasan a restaurantes) | 13 | 1 | 20 (incluye De Cántaro y Antropology, que quedan en pendientes) |

Archivos: `restaurantes/lote-01-auditoria.json`, `restaurantes/lote-02-nuevos.json`, `restaurantes/pendientes.json`, `bares/lote-01-auditoria.json`, `bares/pendientes.json`.

**Datos de la base:** casi todo lo de contacto era inventado (en el grupo A, 19 de 21 teléfonos y 19 de 21 direcciones). Las 63 fichas que se cargan llevan datos sacados de nuevo de la fuente oficial. Las fotos de Unsplash se van todas: 32 fichas llevan fotos de Commons revisadas a ojo y las demás usan la del destino.

**Enlaces de afiliado:** ninguno. Ningún restaurante ni bar vende **su propia** experiencia en Civitatis, GetYourGuide, Viator ni Expedia (búsqueda de los agentes y búsqueda en Viator desde el navegador). Lo que hay son tours de otros operadores que pasan por ahí (tacos, bares gay), que no cuentan. Booking nunca.

### Cambios tras la comprobación en el navegador

- **Se cierran por lo que se vio en el navegador:**
  - Mark's Bar & Grill (VM-R041): su Facebook dice "Cerrado definitivamente".
  - L'Angolo di Napoli: su Instagram dice "Solo servicio a domicilio" y no publica desde abril de 2025.
- **A pendientes** (no se cargan; se cierran en la base hasta que se confirme):
  - De Cántaro: Google lo marca "Cerrado temporalmente".
  - Mariscos Tino's Pitillal (nueva): Google la marca "Cerrado temporalmente".
  - Salud Super Food: no se sabe dónde atiende hoy.
  - Antropology (VM-B005): club de striptease; queda fuera de la guía mientras no se decida otra cosa.
- **Restaurantes de hotel sin sitio ni redes propias:** se cierran y van dentro de la ficha del hotel, igual que los spas. Son UMAI, Gaviotas y La Villita (Sheraton Buganvilias), Mi Pueblito (Playa Los Arcos) y Champions (Marriott). Se quedan los de hotel que tienen marca y público propios: Mar y Vino, Noroc, iK, La Cappella, Karuma, The Top y el club de playa de Blue Chairs.
- **Teléfonos cambiados por el que publica el lugar:**
  - Sonorita: 322 159 3478.
  - Karen's Place: 329 298 3176.
  - Café San Ángel: WhatsApp 322 294 0417.
  - Tuk Tuk's: 322 170 4859.
  - Bar La Playa: 322 100 2272.
  - Mandala: el WhatsApp de su boletera, 56 4980 2193.
- **Teléfonos quitados** porque solo salían en directorios: Pipi's, Martini en Fuego, CC Slaughters y Twisted Palms.
- **Redes y sitios:**
  - CC Slaughters gana su Instagram (@ccslaughterspv, enlazado desde su Facebook).
  - Se quitan Instagram, Facebook o sitios muertos o que no son suyos:
    - el Instagram de Paco's Ranch (2016) y el de Tacos on the Street (sin publicaciones en 2026);
    - el "Facebook" de El Barracuda, que es un perfil personal de 2010;
    - los sitios de Serrano's Grill y Paco's Ranch, que dan 403 o Cloudflare también en Chrome.
- **Fotos de Commons quitadas** por no mostrar claramente el lugar: 7 (Café San Ángel, The Palm, Andale's, CC Slaughters, Nacho Daddy, La Noche y Le Bistro). La de Mar y Sol se quitó porque salen personas de frente.
- **Coordenadas:**
  - Del sitio oficial: Raíces, La Peska y Mar y Sol.
  - De OpenStreetMap: Trio (nodo 'Trio'), Mezzogiorno (cruce de las dos calles de su esquina) y Don Pedro's (extremo de la calle Marlín junto a la playa).
  - De sus fotos de Commons, tomadas frente a la fachada: Tintoque.
- **Etiquetas nuevas en el vocabulario** (sección 7 del plan): `italiana`, `española`, `asiática` y `cortes` en restaurantes; `drag` y `para bailar` en bares.

### Las 13 que entran sin verificar (y por qué)

| Ficha | Falta |
| --- | --- |
| La Madalena, Serrano's Grill, Mesón Ibérico, Juan Tiburón, Campomar, La Cappella, Pie in the Sky, La Casa by Thierry Blouet | Coordenadas: no están en OpenStreetMap y su sitio no publica el punto. Todo lo demás está comprobado |
| Tacos on the Street | Coordenadas, y su Instagram no publica en 2026 (Google sí lo muestra abierto) |
| El Itacate | Se mudó a Av. Revolución 15 (su Facebook); el punto de OSM es el del local anterior |
| Marisma Fish Taco | No tiene ningún canal oficial y no está en OSM |
| Paco's Ranch | No tiene ningún canal oficial que abra; la dirección no coincide (237 o 278) |

Para verificarlas basta poner el punto en el panel (de OpenStreetMap o de lo que el negocio publique) y marcar "Verified in the browser".

### Para reponer

Se cerraron 20 bares (inventados, cerrados o duplicados) y quedan 14. Los agentes dejaron candidatos sin investigar: Bar Morelos, El Colibrí, La Vaquita, Rakata, Chicabal (el club de playa del grupo Mandala), El Torito, Barchelata, Vallarta Beer Garden. En restaurantes quedaron por revisar: Mr. & Mrs. Fish, Sandrina's, Tacos Junior y Luna Luna (Bucerías); La Rustica y Casa Lvnae (Sayulita); Bistro Orgánico (San Pancho), y Tino's La Laguna (Nuevo Vallarta).

---

## Auditoría: restaurantes de la base en `centro` (grupo A-rest-centro, 21)

Fecha: 8 de diciembre de 2026. Paso 10 del [plan de fichas](../../../docs/datos/plan-de-fichas.md): auditoría de los 79 restaurantes y bares. Este grupo son los 21 restaurantes que la base tenía en la zona `centro`.

**Cómo se revisó:** con buscador y lectura de páginas (sitio oficial, Guía Michelin, AAA, prensa local, Wanderlog/HappyCow para fechas de reseñas) y OpenStreetMap (Overpass y Nominatim) para ubicar. Las fotos se buscaron en las categorías de Commons de cada lugar. **No se abrió nada en el navegador.** OpenTable no respondió a los scripts y el buscador se agotó a media auditoría, así que algunos datos se quedaron en `por_comprobar`.

**Resultado:** los 21 existen y se quedan (`mantener`). Ninguno cerró y ninguno es duplicado de otro de la lista. Pero **13 de 21 no estaban en el Centro** y **2 que la base daba por cerrados siguen abiertos**.

| Veredicto | Cuántos |
| --- | --- |
| mantener | 21 (13 con cambio de zona) |
| borrar | 0 |
| cambiar categoría | 0 |
| fusionar | 0 |

---

### Tabla

| ref_code | slug | nombre | ¿existe? | zona correcta | categoría correcta | veredicto | notas |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VM-R001 | cafe-des-artistes | Café des Artistes | Sí. [Sitio oficial](https://cafedesartistes.com/en/experiencias); renovación por sus 35 años en 2025 ([Foresyte](https://foresyteapp.com/cafe-des-artistes-puerto-vallarta/)); en Restaurant Week 2026 ([GayPV](https://gaypv.com/?p=74895)) | `centro` ✓ (Guadalupe Sánchez 740; [OSM](https://www.openstreetmap.org/node/1803067499)) | Restaurants | **mantener** | Dirección, teléfono fijo, sitio e Instagram de la base eran reales. Se pone el WhatsApp del sitio (+52 322 159 5675). Foto de la fachada en Commons. Sin experiencia propia en plataformas (la cena con el chef está solo en Airbnb) |
| VM-R004 | barcelona-tapas | Barcelona Tapas | Sí. [Sitio oficial](https://barcelonatapas.net) con © 2026 y posadas 2026; Restaurant Week 2026 | `centro` ✓, pero en **Matamoros 906** (loma), no en Morelos 531 | Restaurants | **mantener** | Teléfono fijo y sitio de la base eran reales; el Instagram no (`@barcelonatapaspv`, no `@barcelonatapas_pv`). Flamenco lunes y jueves: buscar si se vende en Viator o GetYourGuide (pendiente). Sin foto en Commons |
| VM-R006 | umai-asian-cuisine | UMAI | Sí, pero es un restaurante **del hotel Sheraton Buganvilias** ([Marriott](https://www.marriott.com/en-us/hotels/pvrsi-sheraton-buganvilias-puerto-vallarta/dining)) | **`hotelZone`** (Medina Ascencio 999), no Centro | Restaurants | **mantener** | Dirección (Insurgentes 109), teléfono e Instagram de la base inventados. Coordenadas: las del hotel en [OSM](https://www.openstreetmap.org/way/315547732) |
| VM-R008 | la-madalena | La Madalena | Sí: steakhouse con cocina mexicana e internacional, reseñas de abril a julio de 2026 ([Wanderlog](https://wanderlog.com/place/details/898027), [AAA](https://ww1.aaa.com/tripcanvas/restaurant/la-madalena-puerto-vallarta-AA19842)) | **`hotelZone`** (Medina Ascencio 2125, Las Glorias), no Centro | Restaurants | **mantener** | La base lo describía como restaurante "colonial" en Juárez 512: inventado. Número exterior dudoso (2125 o 2025). No está en OSM |
| VM-R010 | gaviotas-restaurant | Gaviotas | Sí: el restaurante de alta cocina del **Sheraton Buganvilias**, AAA Cuatro Diamantes y premio World Culinary Awards 2024 ([Visit Puerto Vallarta](https://visitpuertovallarta.com/blog/puerto-vallarta-restaurant-recognized-as-best-fine-dining-hotel-restaurant-in-latam)) | **`hotelZone`**, no el malecón | Restaurants | **mantener** | No hay ningún Gaviotas en el malecón: la dirección (Paseo Díaz Ordaz 660), el teléfono y el Instagram de la base son inventados |
| VM-R012 | mi-pueblito-restaurante | Mi Pueblito | Sí: restaurante de playa del **hotel Playa Los Arcos** ([sitio del hotel](https://www.playalosarcos.com/), [AAA](https://www.aaa.com/tripcanvas/restaurant/mi-pueblito-AA89324)) | **`zonaRomantica`** (Olas Altas 380), no el malecón | Restaurants | **mantener** | Actividad 2025–2026 sin confirmar (el sitio del hotel dice © 2024). Teléfono: se puso el del hotel |
| VM-R013 | pancho-s-takos | Pancho's Takos | **Sí, abierto**: entró a la selección de la [Guía Michelin México 2026](https://guide.michelin.com/us/en/jalisco/puerto-vallarta/restaurant/pancho-s-takos) ([Out & About PV, 27 may 2026](https://outandaboutpv.com/puerto-vallartas-icu-and-panchos-takos-make-2026-michelin-selection/)) | **`zonaRomantica`** (Basilio Badillo 162), no Centro | Restaurants | **mantener** | **La base lo tiene como cerrado: está abierto.** Dirección (Madero 570), teléfono e Instagram de la base inventados. Dos fotos en Commons (letrero 2025 y tacos) |
| VM-R014 | salud-super-food | Salud Super Food | **Sí, abierto**: reseñas en [HappyCow](https://www.happycow.net/reviews/salud-super-food-puerto-vallarta-30338) hasta el 19 feb 2026 | **`zonaRomantica`** (mercado municipal, local 13; antes Olas Altas 534) | Restaurants | **mantener** | **La base lo tiene como cerrado: no hay rastro de cierre.** Una reseña de enero de 2026 dice que la ubicación de HappyCow está mal: confirmar el local. La dirección de la base (Constitución 310) no sale en ninguna fuente |
| VM-R015 | serranos-grill | Serrano's Grill | Sí, reseñas hasta octubre de 2026 ([Wanderlog](https://wanderlog.com/place/details/2806312)) | `centro` ✓, pero porque **se mudó** a Bolivia 1217, piso 6, col. 5 de Diciembre ([GayPV](https://gaypv.com/?p=74550)) | Restaurants | **mantener** | Abrió en 2021 en el antiguo Vista Grill (Púlpito 377, Altavista) y de ahí se cambió. La dirección de la base (Francisco Rodríguez 239) y el teléfono eran inventados. **Afecta a VM-B018** (ver abajo) |
| VM-R016 | le-bistro-restaurant | Le Bistro | Sí: lo lleva Grupo La Palapa desde 2024 ([sitio oficial](https://lebistropv.com/), © 2026, reseñas de 2026; [GayPV, abr 2025](https://gaypv.com/?p=71895)) | `centro` (isla del río Cuale; se sigue el criterio del mercado de la isla en `compras/lote-01`). El sitio dice "Zona Romántica" | Restaurants | **mantener** | Sitio e Instagram de la base reales; teléfono no. El sitio anuncia reapertura el 11 de noviembre (2026): confirmar. Dos fotos en Commons (feb 2025) |
| VM-R017 | meson-iberico | Mesón Ibérico | Sí: abrió en junio de 2024 ([Vallarta Lifestyles](https://vallartalifestyles.com/meson-iberico-a-corner-of-spain-in-puerto-vallarta)); en Restaurant Week 2026 | **`marina`** (Paseo de la Marina 245, local 113), no Centro | Restaurants | **mantener** | La base lo ponía en Corona 182-B, Centro: inventado, igual que teléfono e Instagram (el real es `@meson.iberico`). No está en OSM |
| VM-R018 | raices-resto-bar | Raíces Resto Bar | Sí ([sitio oficial](https://raicespuertovallarta.mx), [GayPV](https://gaypv.com/?p=72471)) | **`zonaRomantica`** (Venustiano Carranza 518, Emiliano Zapata) | Restaurants (es restaurante con barra) | **mantener** | Dirección (Allende 218) y teléfono de la base inventados; el Instagram era real. No está en OSM |
| VM-R019 | juan-tiburon | Juan Tiburón | Sí: cevichería, reseña del 30 dic 2025 ([sitio oficial](https://juantiburon.com.mx/), [Wanderlog](https://wanderlog.com/place/details/2008531)) | **`hotelZone`** (Viena 131, col. Valentín Gómez Farías, junto a Versalles) | Restaurants | **mantener** | La base lo describía como bar de playa en Morelos 854: inventado. No está en OSM |
| VM-R021 | pepe-s-tacos | Pepe's Tacos | Sí ([Casago](https://casago.com/puerto-vallarta/restaurants/pepes-tacos), [Spinach Guide](https://spinach.guide/venues/pepe-s-tacos-219493/), [OSM](https://www.openstreetmap.org/node/3215293431)) | `centro` ✓ (Honduras 145-C, col. 5 de Diciembre) | Restaurants | **mantener** | La dirección de la base (Basilio Badillo 101) es la de Noroc; teléfono e Instagram inventados (el real es `@pepestacopv`). Sin reseñas fechadas recientes: confirmar actividad en sus redes |
| VM-R027 | the-blue-shrimp-puerto-vallarta | The Blue Shrimp | Sí ([sitio del grupo](https://theblueshrimpgroup.com/theblueshrimp-pv), [Wikipedia](https://en.wikipedia.org/wiki/The_Blue_Shrimp)) | **`zonaRomantica`** (Olas Altas 336, junto a Playa Los Muertos), no el malecón | Restaurants | **mantener** | Abrió en 1999 en Morelos y desde 2010 está en Olas Altas (la base decía "desde 1994" y Paseo Díaz Ordaz 648). Mismo grupo que Si Señor (VM-R036): no es duplicado. Dos fotos en Commons. Actividad 2025–2026 sin fechas: confirmar |
| VM-R029 | noroc | Noroc | Sí ([AAA](https://ww1.aaa.com/tripcanvas/restaurant/noroc-AA35649), [OSM](https://www.openstreetmap.org/way/1426296325)) | **`zonaRomantica`** (Basilio Badillo 101, frente al mar, junto al Playa Los Arcos) | Restaurants | **mantener** | Dirección (Leona Vicario 227) y teléfono inventados; `@norocpv` no se confirmó. La fuente más reciente con fecha es de 2022 (y una foto de Commons de marzo de 2023): confirmar actividad. Foto de la fachada en Commons |
| VM-R030 | tuk-tuks-un-sabor-de-asia | Tuk Tuk's Un Sabor de Asia | Sí: visita de agosto de 2026, con avisos de vacaciones ([Take Me To Puerto Vallarta](https://takemetopuertovallarta.com/best-restaurants-in-versalles-puerto-vallarta)) | **`hotelZone`** (Morelia 137, Versalles; [OSM](https://www.openstreetmap.org/node/13130261601)) | Restaurants | **mantener** | La base lo ponía en Agustín Rodríguez 252, Centro: inventado. Solo tiene [Facebook](https://www.facebook.com/p/TUK-TUK-un-sabor-de-Asia-61555753896077/) |
| VM-R034 | l-angolo-di-napoli | L'Angolo di Napoli | Sí: reseñas hasta junio de 2026 ([Wanderlog](https://wanderlog.com/place/details/1337195), [sitio](https://www.langolodinapoli.mx/pv/)) | `centro` ✓ (Morelos 128, junto al río Cuale) | Restaurants | **mantener** | Dirección (Insurgentes 169) y teléfono de la base inventados; Instagram real. No está en OSM |
| VM-R039 | vallarta-factory | Vallarta Factory | Sí: reseñas de octubre de 2025 a abril de 2026 ([Wanderlog](https://wanderlog.com/place/details/6334123)); [OSM](https://www.openstreetmap.org/node/4089176063) revisado en dic 2025 | `centro` ✓ (Libertad 100, junto al mercado del Cuale) | Restaurants (café-restaurante-bar) | **mantener** | **No es italiano**: es un café-restaurante-bar de chocolate (la base inventó la cocina, la dirección Morelos 540 y el contacto). Su dominio `vallartafactory.mx` redirige a un sitio italiano ajeno. Foto de la fachada en Commons. Los talleres de chocolate de Viator/Expedia son de ChocoMuseo: no cuentan |
| VM-R040 | karuma-the-art-of-grill | Karuma The Art of Grill | Sí ([sitio oficial](https://karumatheartofgrill.com), [Garza Blanca](https://www.garzablancaresort.com/puerto-vallarta/dining/karuma-the-art-of-grill)) | **`mismaloya`** (Garza Blanca Preserve, km 7.5), no el malecón | Restaurants | **mantener** | La base lo ponía en Paseo Díaz Ordaz 590 (malecón): inventado. Coordenadas: las del hotel en [OSM](https://www.openstreetmap.org/node/5559239375) |
| VM-R043 | pipi-s-restaurant | Pipi's | Sí: reseñas de febrero a mayo de 2026 ([Wanderlog](https://wanderlog.com/place/details/448403)) | `centro` ✓ (Guadalupe Sánchez 804; [OSM](https://www.openstreetmap.org/node/1668167919)) | Restaurants | **mantener** | La base lo ponía en "Olas Altas 380" (dirección del hotel Playa Los Arcos). Sin sitio ni redes oficiales; dos teléfonos distintos en directorios |

#### Zonas corregidas

| Zona nueva | Fichas |
| --- | --- |
| `centro` (se quedan) | Café des Artistes, Barcelona Tapas, Serrano's Grill (se mudó a 5 de Diciembre), Le Bistro (isla del Cuale), Pepe's Tacos, L'Angolo di Napoli, Vallarta Factory, Pipi's |
| `zonaRomantica` | Mi Pueblito, Pancho's Takos, Salud Super Food, Raíces, The Blue Shrimp, Noroc |
| `hotelZone` | UMAI y Gaviotas (Sheraton Buganvilias), La Madalena, Juan Tiburón (Gómez Farías), Tuk Tuk's (Versalles) |
| `marina` | Mesón Ibérico |
| `mismaloya` | Karuma (Garza Blanca) |

---

### Duplicados y cruces con otros grupos

1. **La Palapa (VM-R005 `la-palapa`) y La Palapa Restaurant (VM-R023 `la-palapa-restaurant`) son el mismo lugar.** Las dos fichas tienen la misma dirección, teléfono, sitio e Instagram. El restaurante real es uno solo: [lapalapapv.com](https://lapalapapv.com/), Púlpito 105-3, Playa Los Muertos.
   - Se queda **VM-R005 `la-palapa`**: slug más limpio y coordenadas más cerca de las de OSM ([nodo 4085464405](https://www.openstreetmap.org/node/4085464405), 20.59959, −105.23887).
   - **VM-R023 se borra.**
   - Datos reales del sitio para quien escriba la ficha (grupo de la Zona Romántica): +52 322 222 5225, @lapalapapv, facebook.com/lapalapapv. Hay dos fotos de Commons en el artículo de Wikipedia: `PV, Jalisco, Mexico -- 2021 45.jpg` y `Puerto Vallarta, Mexico, 2021 - 50.jpg`.
2. **VM-B018 "Vista Grill Rooftop Bar" (Púlpito 377) ya no existe.** En septiembre de 2021 Serrano's Grill abrió en el local del antiguo Vista Grill ([GayPV](https://gaypv.com/blog/restaurant-reviews-dining/serranos-grill-opens-the-vista-grill-location/)). Después Serrano's se cambió a la calle Bolivia, y GayPV dice que el local de Vista Grill está cerrado ([GayPV](https://gaypv.com/?p=74550)). **Recomendación al grupo de bares: borrar.**
3. **VM-B034 "El Delfín Pool Bar"** dice estar en el hotel Playa Los Arcos (Olas Altas 380), igual que Mi Pueblito. El sitio del hotel solo menciona un bar de alberca sin nombre y un bar en palapa. No es duplicado de Mi Pueblito, pero el nombre está por confirmar (grupo de bares).
4. **VM-R033 "La Villita" (grupo B):** según [Marriott](https://www.marriott.com/en-us/hotels/pvrsi-sheraton-buganvilias-puerto-vallarta/dining), La Villita es otro restaurante del Sheraton Buganvilias, como UMAI y Gaviotas. La dirección de la base (Medina Ascencio 1730) podría estar mal.
5. **No son duplicados:**
   - Noroc y Mi Pueblito: dos restaurantes juntos, quizá del mismo grupo hotelero (AAA les da el mismo teléfono).
   - UMAI y Gaviotas: dos restaurantes del mismo hotel.
   - Le Bistro, La Palapa y El Dorado: el mismo grupo, pero tres lugares.
   - The Blue Shrimp y Si Señor (VM-R036): el mismo grupo, pero dos lugares.
   - Serrano's Grill y Serrano's Meat House: el Meat House está en Lázaro Cárdenas 155 y no está en la base.

### Enlaces de plataforma

Ninguno de los 21 tiene una experiencia propia en Civitatis, GetYourGuide, Viator o Expedia que se haya encontrado:
- **Café des Artistes:** la "noche con el chef Thierry Blouet" está solo en Airbnb, que no es afiliado.
- **Vallarta Factory:** el taller de chocolate *bean to bar* de Viator, Expedia y Travelocity es de **ChocoMuseo** (Josefa Ortiz de Domínguez 128), otro negocio.
- **Pancho's Takos:** aparece en tours de tacos de otros operadores, que no cuentan.
- **Barcelona Tapas:** queda pendiente buscar si su noche de flamenco se vende en alguna plataforma (está en `por_comprobar`).

### Hallazgos generales

1. **Las direcciones eran casi todas inventadas.** De 21, solo la de Café des Artistes era correcta (y la de Le Bistro, "Río Cuale Isla", sin número).
   - El script repartió direcciones verosímiles del Centro (Morelos, Juárez, Insurgentes, el malecón) a lugares que están en la Zona Romántica, la Zona Hotelera, Marina Vallarta o Garza Blanca.
   - Hasta recicló direcciones reales de otros: a Pepe's Tacos le puso la de Noroc (Basilio Badillo 101), y a Pipi's la del hotel Playa Los Arcos (Olas Altas 380), que es también la de Mi Pueblito y la de Sonorita (VM-R011).
   - Por eso 13 de 21 estaban en la zona equivocada.
2. **Teléfonos:** 19 de 21 son inventados. Solo eran reales los fijos de Café des Artistes y Barcelona Tapas, y en esos dos se cambiaron por el WhatsApp que publica su sitio. Ejemplos de inventados: Le Bistro tenía 222 0283 y el real es 223 4598; Pancho's tenía 222 0947 y el real es 222 1693.
3. **Instagram:** en los lugares conocidos el script acertó; en los demás inventó un usuario con forma de `@nombrepv`.
   - Reales: `@cafedeartistes`, `@lebistropv`, `@raicespuertovallarta`, `@langolodinapolipv`.
   - Inventados o con otro usuario: `@umaiasianpv`, `@lamadalena_pv`, `@gaviotaspv`, `@mipueblitorestaurante`, `@panchostacos_pv`, `@serranosgrill`, `@mesoniberico_pv`, `@juantiburon_pv`, `@pepetacos_pv`, `@theblueshrimppv`, `@tuktukspv`, `@vallartafactory`, `@karumapv`, `@pipispv`, `@barcelonatapas_pv`. Las cuentas reales que se encontraron van en las fichas.
   - Sin confirmar en ninguna fuente: `@saludsuperfood` y `@norocpv` (en las fichas van en `null`).
   - Sitios: la base solo traía tres (Café des Artistes, Barcelona Tapas y Le Bistro), y los tres eran reales.
4. **Descripciones y cocina inventadas:**
   - Vallarta Factory no es italiano, es un café de chocolate.
   - Juan Tiburón no es un bar de playa, es una cevichería de barrio.
   - La Madalena no es "colonial", es un steakhouse de la Zona Hotelera.
   - The Blue Shrimp no es "desde 1994", sino de 1999.
5. **`is_open` estaba mal en los dos casos que lo marcaban:** Pancho's Takos y Salud Super Food están abiertos. `cargar_fichas.mjs` solo pone `is_open = true` cuando la ficha trae `verified_at`, así que se abrirán solas al cargarlas ya corroboradas en el navegador.
6. **Fotos:** las 21 traían Unsplash o la foto del destino; se reemplazan.
   - 6 de 21 tienen foto real en Commons (9 fotos en total), todas de Another Believer (CC BY-SA 4.0), sacadas de las categorías del lugar: Café des Artistes, Pancho's Takos, Le Bistro, The Blue Shrimp, Noroc y Vallarta Factory.
   - Salud Super Food tiene una foto de 2023 en Commons, pero no se puso porque puede ser el local de antes de la mudanza (está en su `por_comprobar`). Se revisó la miniatura de cada una: muestran la fachada, el letrero o el interior de ese lugar.
   - El resto queda con `photos: []` (foto del destino).
7. **Restaurantes de hotel:** UMAI y Gaviotas (Sheraton Buganvilias), Mi Pueblito (Playa Los Arcos) y Karuma (Garza Blanca) son restaurantes de hotel. Se dejaron como fichas propias porque reciben reservaciones de fuera por OpenTable o tienen sitio propio. Sus coordenadas son las del hotel.
8. **Vocabulario de etiquetas:** 8 fichas se quedan con menos de 3 etiquetas porque el vocabulario no tiene con qué describir un steakhouse, un restaurante asiático, uno italiano o uno español (todo cae en `internacional`). Sugerencia para el plan (sección 7): sumar `cortes`, `asiática`, `italiana` y `española`, o `cocina del mundo`.
9. **Faltan coordenadas en 7 fichas** (La Madalena, Salud, Serrano's, Mesón Ibérico, Raíces, Juan Tiburón, L'Angolo di Napoli): no están en OSM y Nominatim no tiene esos números exteriores. Van en `por_comprobar`.

### Dudas que necesitan decisión

1. **Le Bistro:** ¿`centro` o `zonaRomantica`? La isla del Cuale queda entre las dos. Se siguió el criterio del mercado de la isla (`centro`), pero el propio restaurante dice "Zona Romántica".
2. **`is_lgbt_friendly`:** se dejó en `false` en las 21 porque ninguna lo dice en su sitio. Gay Guide Vallarta describe L'Angolo di Napoli como "gay friendly". Hay que decidir si eso basta.
3. **`price_range` de Karuma:** se puso 4 por ser restaurante de resort de lujo, igual que Gaviotas y Café des Artistes. Los otros steakhouses (Serrano's, La Madalena) tienen 3.
4. **Salud Super Food:** si no se logra confirmar el local actual en el mercado, ¿va a `restaurantes/pendientes.json` en vez de cargarse?

---

## Auditoría: restaurantes fuera del Centro (grupo B-rest-otras, 22 fichas)

Fecha: 8 de diciembre de 2026. Paso 10 del [plan de fichas](../../../docs/datos/plan-de-fichas.md).

**Alcance:** los 22 restaurantes que la base tiene en Zona Romántica, Bucerías, Nuevo Vallarta, Zona Hotelera y Marina (copia de la base del 8 dic 2026).

**Cómo se revisó:** buscador y lectura de páginas (sitio oficial, Instagram cuando abrió sin sesión, directorios como AAA, OpenTable, Wanderlog, GayGuide Vallarta, HappyCow, Banderas News), OpenStreetMap (Overpass y Nominatim) para las coordenadas y Wikimedia Commons para las fotos. **No se abrió nada en el navegador**: ninguna ficha lleva `verified_at`.

**Veredictos:** `mantener` (es real; ficha reescrita en `lote-B-rest-otras.json`), `borrar` (no existe, cerró o es duplicado), `cambiar categoría`, `fusionar con <slug>`.

---

### Resumen

| Veredicto | Cuántas | Fichas |
| --- | --- | --- |
| **Mantener** | **15** | R002, R003, R005, R007, R009, R011, R020, R022, R026, R028, R031, R032, R033, R036, R041 |
| **Borrar** | **7** | R023 (duplicado de R005) · R024, R025, R035, R037, R038, R042 (no existen) |
| **Cambiar categoría** | 0 | Todas son `Restaurants` y lo son |
| **Total** | **22** | |

**Cambian de zona** (además de reescribirse): Mar y Vino `hotelZone` → `zonaRomantica`; Campomar `marina` → `hotelZone`; La Cappella `marina` → `centro`.

**Cerrados según la base:**
- Campomar (R009) **no está cerrado**: hay que ponerle `is_open = true`.
- Salud Super Food (R014) no es de este grupo (la base lo tiene en `centro`, grupo A), pero se pidió confirmarlo: **parece abierto**. Su [Instagram @saludsuperfood](https://www.instagram.com/saludsuperfood/) ("Deliciously Healthy / Saludablemente Delicioso", de 8:00 a 16:00, cerrado los domingos) tiene una publicación del 7 dic 2026, y Commons tiene una categoría "Salud Super Food" dentro de los restaurantes de la Zona Romántica. Falta confirmar que esa cuenta es la de Puerto Vallarta (la bio se corta en "We are located in the…"). Ojo: la dirección de la base (Constitución 310, Col. Emiliano Zapata) es de la **Zona Romántica**, no del Centro.

---

### Tabla

| ref_code | slug | nombre | ¿existe? | zona correcta | categoría correcta | veredicto | notas |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VM-R002 | tuna-azul | Tuna Azul | Sí. Marisquería en Francisca Rodríguez 155 (altos), esq. Olas Altas ([OSM](https://www.openstreetmap.org/node/12604018182), [Instagram @tunaazul](https://www.instagram.com/tunaazul/) con publicaciones de nov 2026, [Wanderlog](https://wanderlog.com/place/details/1467777/tuna-azul-zona-romantica) con reseñas de 2026) | `zonaRomantica` ✓ | Restaurants ✓ | **mantener** | Dirección (Rodolfo Gómez 109), teléfono (322 222 0795), @tunaazulpv y horario de la base, inventados. Real: tel. +52 322 178 0657 (OSM, Wanderlog), menú en menu.tunaazul.mx. Tiene otra sucursal en Versalles (Lisboa 171). Foto de Commons con el letrero "Tuna Azul upstairs" |
| VM-R003 | mar-y-vino | Mar y Vino | Sí. Restaurante de mariscos en la **azotea del Hotel Playa Los Arcos**, Olas Altas 380 ([maryvino.com](https://maryvino.com), © 2026, menús de ago–sep 2026; [Instagram @maryvinopv](https://www.instagram.com/maryvinopv/), nov 2026; [Food and Pleasure](https://foodandpleasure.com/mar-y-vino-puerto-vallarta/), 2023) | **`zonaRomantica`** (la base dice `hotelZone` con una dirección de Marina Vallarta) | Restaurants ✓ | **mantener** | Todo el contacto de la base estaba mal: Paseo de la Marina Sur 220, tel. 322 221 0722, @maryvino_pv. Real: tel. 322 121 8852 (su Instagram y AAA), @maryvinopv, facebook.com/MaryVinoPV. No es "en un acantilado": es una azotea con mesas dentro de una alberca (prensa 2023; confirmar). Coordenadas: las del hotel (el restaurante no está en OSM) |
| VM-R005 | la-palapa | La Palapa | Sí. Púlpito 105-3, sobre Playa Los Muertos, desde 1959 ([lapalapapv.com](https://lapalapapv.com/), © 2026; [Instagram](https://www.instagram.com/lapalapapv/) verificado, dic 2026) | `zonaRomantica` ✓ | Restaurants ✓ | **mantener** | Se queda esta ficha (slug más limpio, ref_code menor). El teléfono, el sitio y el Instagram de la base eran los reales; la dirección no (es 105-3, no 103). Foto de Commons con el letrero |
| VM-R007 | el-dorado-restaurant | El Dorado Restaurant | Sí. Púlpito 102, Playa Los Muertos; lo opera Grupo La Palapa desde 2016 ([eldoradopvr.com](https://eldoradopvr.com), © 2026; [Instagram @eldoradopvr](https://www.instagram.com/eldoradopvr/), dic 2026) | `zonaRomantica` ✓ | Restaurants ✓ | **mantener** | **No es duplicado de La Palapa**: es el restaurante vecino, del mismo grupo. Teléfono (322 222 1511), sitio (http) e Instagram (@eldoradopv) de la base, mal. Real: +52 322 223 5568, eldoradopvr.com, @eldoradopvr. Nombre: "El Dorado". El año de apertura cambia según la fuente (1959, 1961, 1970): no se puso. Foto de Commons con el letrero |
| VM-R009 | campomar-puerto-vallarta | Campomar Puerto Vallarta | **Sí, abierto.** La base lo tiene como cerrado, pero la cadena lista Puerto Vallarta en su [Instagram](https://www.instagram.com/campomarmx/) (dic 2026) y en [campomar.mx](https://www.campomar.mx); [AAA](https://www.aaa.com/tripcanvas/restaurant/campomar-puerto-vallarta-AA35365) (© 2026) y OpenTable lo tienen activo, con horario | **`hotelZone`** (Av. Francisco Medina Ascencio 2468, local 6, Fluvial; la base dice `marina` y "Marina Las Palmas I") | Restaurants ✓ | **mantener** | Poner `is_open = true`. Teléfono real +52 322 224 0122 (AAA, Pearl); el de la base (322 221 0871) y @campomar_pv, inventados. El Instagram y el Facebook son de la cadena, no de la sucursal. No está en OSM: sin coordenadas. Solo le caben 2 etiquetas del vocabulario |
| VM-R011 | sonorita-olas-altas | Sonorita Olas Altas | Sí. Taquería al pastor en Pino Suárez 232 ([OSM](https://www.openstreetmap.org/node/11918998569), [Wanderlog](https://wanderlog.com/place/details/1524297/tacos-sonorita-olas-altas) con reseñas de ene–sep 2026, [Facebook sonoritaOA](https://www.facebook.com/sonoritaOA)) | `zonaRomantica` ✓ | Restaurants ✓ | **mantener** | Dirección (Olas Altas 380), teléfono (322 223 0677), @sonoritaolasaltas y horario de la base, inventados. Las "papas al pastor" no salen en ninguna fuente. Teléfono +52 322 138 9555 solo en Wanderlog (por confirmar). Tiene otra sucursal en Versalles |
| VM-R020 | la-cappella-restaurante | La Cappella Restaurante | Sí. Italiano en la terraza del hotel BellView Boutique, Miramar 363 B ([sitio del hotel](https://www.bellviewhotelboutique.com/lacappellarestaurant); [Instagram @lacappellarestaurant](https://www.instagram.com/lacappellarestaurant/), dic 2026; [TripAdvisor](https://www.tripadvisor.com.au/Restaurant_Review-g150793-d13130309-Reviews-La_Cappella-Puerto_Vallarta.html) con reseñas de dic 2025 a dic 2026) | **`centro`** (la base dice `marina` con una dirección de la Zona Hotelera, Medina Ascencio 2575) | Restaurants ✓ | **mantener** | **Es de Centro**: que el grupo A no la duplique. Teléfono (322 226 1388) e Instagram (@lacappellapv) de la base, mal. Real: +52 322 688 6269, WhatsApp 322 304 3311. Solo adultos, con reservación. Sin coordenadas (el hotel no está en OSM) |
| VM-R022 | martini-en-fuego-grill-bar | Martini en Fuego Grill Bar | Sí. **Martini en Fuego Grill Restaurant**, Francisco I. Madero 260 int. A ([OSM](https://www.openstreetmap.org/node/4087304806), [Wanderlog](https://wanderlog.com/place/details/1461117/martini-en-fuego-grill-restaurant) con reseñas de ene–jul 2026, [Pearl](https://joinpearl.co/restaurants/puerto-vallarta/martini-en-fuego-grill-restaurant)) | `zonaRomantica` ✓ | Restaurants ✓ | **mantener** | Dirección (Rodolfo Gómez 215), teléfono (322 223 2028) y @martinipv de la base, inventados. Tampoco hay nada que respalde "terraza en azotea" ni "martinis flameados". No se encontraron sitio ni redes oficiales; teléfono +52 322 228 0088 de directorios |
| VM-R023 | la-palapa-restaurant | La Palapa Restaurant | Sí, pero es el **mismo lugar** que VM-R005 (misma dirección, teléfono, sitio e Instagram) | — | — | **borrar** (duplicado de `la-palapa`) | Se queda `la-palapa` (slug más limpio) |
| VM-R024 | tacos-y-mariscos-la-flor-de-bucerias | Tacos y Mariscos La Flor de Bucerías | **No.** No aparece en ningún directorio, mapa ni prensa de Bucerías (búsquedas por nombre, por "La Flor" + Hidalgo, OSM). En Hidalgo 12 está [Mr. & Mrs. Fish](https://fr.airbnb.ca/things-to-do/places/3061967), otra marisquería | — | — | **borrar** | Nombre, dirección (Hidalgo 18) y teléfono inventados. Si se quiere una marisquería local en Bucerías: Mariscos Villa Real o El Chivero salen en las guías (no se investigaron) |
| VM-R025 | tacos-don-poncho | Tacos Don Poncho | **No.** Nada con ese nombre en Nuevo Vallarta, Jarretaderas ni Mezcales | — | — | **borrar** | Dirección (Blvd. Nuevo Vallarta 85) y teléfono inventados. La taquería conocida de Nuevo Vallarta es Tacos Break (dentro de Vidanta, [revista Vidanta](https://magazine.vidanta.com/en/taste-spotlight-tacos-break-in-nuevo-vallarta)) |
| VM-R026 | pie-in-the-sky | Pie in the Sky | Sí. Pastelería con café; la **matriz** está en Bucerías, Héroe de Nacozari ([Instagram @pie.in.the.sky](https://www.instagram.com/pie.in.the.sky/), dic 2026, lista "Matriz Bucerías", Zona Romántica y Marina; [Best of Bucerías](https://bestofbucerias.com/cafes/pie-in-the-sky/)) | `bucerías` ✓ | Restaurants (es pastelería con café; se deja como lugar de desayunos y postres) | **mantener** | Teléfono (329 298 1230), número (203) y @pieintheskybucerias de la base, mal. Hay dudas del número (779 según Best of Bucerías; 202 en 2008). Algunas versiones de Airbnb marcan "Pie in the Sky Matriz" como cerrado permanentemente, pero su Instagram de dic 2026 la sigue listando: confirmar. WhatsApp del menú +52 322 159 8672 |
| VM-R028 | karen-s-place | Karen's Place | Sí. Restaurante frente al mar desde 1998, Benito Juárez 12, Zona Dorada ([karensplacebucerias.com](https://www.karensplacebucerias.com/es/), [OSM](https://www.openstreetmap.org/way/610261255), [Wanderlog](https://wanderlog.com/place/details/1682234/karens-place) con reseñas de 2026, [HappyCow](https://www.happycow.net/reviews/karens-place-bucerias-236623) dic 2025) | `bucerías` ✓ | Restaurants ✓ | **mantener** | Dirección (Lázaro Cárdenas 60) y teléfono (329 298 0928) de la base, inventados. Real: tel. +52 329 298 3176, WhatsApp +52 322 133 2186. El Instagram de la base (@karensplacebucerias) sí es suyo, pero su última publicación es de oct 2023: no se puso. La "langosta" de la ficha vieja no sale en ninguna fuente |
| VM-R031 | cafe-san-angel | Café San Angel | Sí. Café de banqueta en Olas Altas 449, esq. Francisca Rodríguez ([OSM](https://www.openstreetmap.org/node/4094546684), [Wanderlog](https://wanderlog.com/place/details/1363899/cafe-san-angel-breakfast-burgers-and-tacos-puerto-vallarta) con reseñas de oct 2025 a ago 2026, [Banderas News](https://banderasnews.com/restaurants/cafe-san-angel-hamburger-grill.htm)) | `zonaRomantica` ✓ | Restaurants ✓ | **mantener** | La dirección y el teléfono de la base (322 223 1273) **sí coinciden** con Banderas News (2014): confirmar que el teléfono sigue. @cafesanangelpv no aparece en ninguna fuente; su Facebook es facebook.com/sanangel.cafe. Se quitó "las mejores hamburguesas de PV". Foto de Commons de sus mesas |
| VM-R032 | mezzogiorno | Mezzogiorno | Sí. Italiano frente al mar en Av. del Pacífico 33 ([sitio oficial](http://mezzogiorno.godaddysites.com/), © 2019; [Wanderlog](https://wanderlog.com/place/details/2806724/mezzogiorno) con reseñas de feb 2025 a jun 2026; [Frommer's](https://www.frommers.com/destinations/puerto-vallarta/restaurants/mezzogiorno)) | `bucerías` ✓ | Restaurants ✓ | **mantener** | Dirección (Av. de los Picos 131) e Instagram (@mezzogiorno_bucerias) de la base, inventados; el teléfono era casi el real (329 298 1001 contra **329 298 0350**). Es pasta casera, no "pizza a la leña". Sin redes oficiales ni coordenadas |
| VM-R033 | la-villita | La Villita | **La ficha no corresponde a nada real** (restaurante mexicano con comida para llevar en Medina Ascencio 1730). Lo único con ese nombre en la Zona Hotelera es el **restaurante del Sheraton Buganvilias** ([Marriott](https://www.marriott.com/en-us/hotels/pvrsi-sheraton-buganvilias-puerto-vallarta/dining), [OSM](https://www.openstreetmap.org/way/1320445961), [AAA](https://www.aaa.com/tripcanvas/restaurant/la-villita-AA44456)) | `hotelZone` ✓ | Restaurants ✓ | **mantener** (reapuntada al del Sheraton; ver duda 1) | Palapa frente al mar, desayuno buffet, carta internacional y brunch dominical con champaña y mariachi. Dirección, teléfono (322 224 8640) y @lavillita_pv de la base, inventados. Si no se quiere un restaurante de hotel, borrar |
| VM-R035 | el-brigadier | El Brigadier | **No.** Ningún restaurante con ese nombre en Nuevo Vallarta ni en Vidanta (que tiene como asador el Quinto) | — | — | **borrar** | Dirección ("Av. Paseo de los Cocoteros" sin número), teléfono e Instagram inventados |
| VM-R036 | si-senor-beach-mexican-restaurant | Si Señor Beach Mexican Restaurant | Sí. **Si Señor Beach**, Amapas 114-C, sobre Los Muertos frente al hotel Emperador; del grupo The Blue Shrimp ([sitio del grupo](https://www.theblueshrimpgroup.com/sisenorpv), [Instagram @sisenorbeachrestaurant](https://www.instagram.com/sisenorbeachrestaurant/), dic 2026, [GayGuide Vallarta](https://gayguidevallarta.com/info/Restaurantes/listinfo_2970.html), [OSM](https://www.openstreetmap.org/node/4094548494)) | `zonaRomantica` ✓ | Restaurants ✓ | **mantener** | Dirección (Francisca Rodríguez 136), teléfono (322 222 0693) y "@siseñorpv" (con ñ: no puede existir en Instagram) de la base, inventados. Real: restaurante +52 322 223 8238, reservaciones +52 329 116 7891, facebook.com/SiSenorBeach. `is_lgbt_friendly = true` (GayGuide: "Gay Friendly", "Gay Staff"; fiesta de Pride) |
| VM-R037 | el-ancla-mariscos | El Ancla Mariscos | **No.** No hay "El Ancla" en Nuevo Vallarta; el único Mariscos El Ancla que aparece está en Las Vegas, Nevada | — | — | **borrar** | Dirección (Av. Las Palmas 210), teléfono e Instagram inventados. Marisquerías reales de Nuevo Vallarta que salen en las guías: El Coleguita (Blvd. Nuevo Vallarta 62), Mariscos Tino's, El Faro (no se investigaron) |
| VM-R038 | la-ribera-restaurant-y-bar | La Ribera Restaurant & Bar | **No en Nuevo Vallarta.** En Paradise Village no hay ningún La Ribera ([sitio del hotel](https://paradisevillage.com/amenities.html)). El único La Ribera es el restaurante del hotel **Velas Vallarta**, en Marina Vallarta ([velasvallarta.com](https://www.velasvallarta.com/dining), [OSM](https://www.openstreetmap.org/node/2630634402)), cerrado por remodelación hasta otoño de 2026 | — | — | **borrar** | La ficha (restaurante "popular" en la plaza de Paradise Village con bar animado) es inventada. El de Velas Vallarta es el restaurante de un todo incluido y está en obra: no conviene como reemplazo |
| VM-R041 | mark-s-bar-y-grill | Mark's Bar & Grill | **Probablemente sí, sin prueba reciente.** Lázaro Cárdenas 56, desde 1986 ([Banderas News](https://banderasnews.com/restaurants/marks-bar-grill.htm), [TripExpert](https://www.tripexpert.com/puerto-vallarta/restaurants/marks-bar-and-grill), [sitio viejo](https://www.marksbucerias.com)). **No se encontró nada fechado en 2025–2026**; su sitio tiene © 2011 y texto basura (parece hackeado) y no estuvo en el Restaurant Week 2026 | `bucerías` ✓ | Restaurants ✓ | **mantener** (condicionado; ver duda 2) | La dirección y el teléfono de la base (329 298 0303) sí son los reales; @marksbargrill no aparece. No es "frente al mar": tiene patio tropical. Si el navegador no confirma que abre, mover a `restaurantes/pendientes.json` |
| VM-R042 | el-patio-bucerias | El Patío Bucerías | **No.** Ningún "El Patio" en Bucerías; los que existen están en Puerto Vallarta (San Salvador 419) y en Sayulita | — | — | **borrar** | Dirección (Av. Pacífico 18), teléfono e Instagram inventados |

---

### Hallazgos generales

1. **Siete de 22 no existen o están repetidas.** Los seis inventados son todos de **Bucerías y Nuevo Vallarta** (La Flor de Bucerías, Tacos Don Poncho, El Brigadier, El Ancla, La Ribera, El Patio): el script rellenó las zonas del norte con nombres genéricos verosímiles. Los de la Zona Romántica existen todos.
2. **Contacto inventado en casi todas las que sí existen.** Solo cuatro traían datos buenos: La Palapa (teléfono, sitio e Instagram), Café San Ángel y Mark's (dirección y teléfono), Karen's Place (su Instagram, aunque inactivo). En las demás, la dirección, el teléfono y el Instagram no coinciden con ninguna fuente. Patrones:
   - **Direcciones en calles reales con números inventados**, casi siempre Rodolfo Gómez, Púlpito, Olas Altas 380 o Lázaro Cárdenas (Tuna Azul en Rodolfo Gómez 109, Martini en Fuego en Rodolfo Gómez 215, Sonorita en Olas Altas 380).
   - **Teléfonos con la lada correcta** (322 en Jalisco, 329 en Nayarit) pero que no salen en ninguna parte.
   - **Instagram armados con el nombre + "pv"/"bucerias"/"nv"** (@tunaazulpv, @martinipv, @lavillita_pv, @elbrigadier_nv, y el imposible @siseñorpv).
   - **Horarios todos inventados**: ninguno coincide con lo publicado. En el lote, `open_hours` va vacío en todas.
3. **Zonas mal puestas en 3 de las 15 que se quedan**: Mar y Vino (estaba en `hotelZone` y es de la Zona Romántica), Campomar (`marina` → `hotelZone`) y La Cappella (`marina` → `centro`). En los tres la dirección inventada era de la zona equivocada, no un error de rawValue.
4. **Descripciones con datos falsos.** Además de los superlativos ("#1 on TripAdvisor", "best burgers in PV"), había platillos y rasgos que no salen en ninguna fuente: "papas al pastor" (Sonorita), "langosta" (Karen's), "pizza a la leña" (Mezzogiorno), "martinis flameados en azotea" (Martini en Fuego), "en un acantilado" (Mar y Vino), "frente al mar" (Mark's). Todas se reescribieron solo con lo que dicen las fuentes.
5. **Fotos:** las 22 tenían Unsplash o la foto de otro destino (pescado zarandeado). Hay fotos de Commons (serie de Another Believer) que muestran el lugar para **4**: La Palapa, El Dorado y Tuna Azul (con su letrero) y Café San Ángel (sus mesas, sin letrero visible: por confirmar). Las otras 11 van sin foto (usan la del destino).
6. **Enlaces de plataforma:** **ninguno.** No se encontró experiencia propia de estos restaurantes en Civitatis (catálogo de Puerto Vallarta revisado), ni en la búsqueda de clases de cocina o cenas en La Palapa. GetYourGuide y Viator no abren para scripts y **el límite de búsquedas web se agotó a media auditoría**, así que no se pudo buscar uno por uno: que quien verifique dé una pasada rápida en el navegador (lo más probable es que no haya).
7. **Para otros grupos** (cosas que salieron de paso):
   - **The Blue Shrimp** (VM-R027, grupo A): su sitio da **Olas Altas 336, Zona Romántica** ([theblueshrimpgroup.com](https://www.theblueshrimpgroup.com/sisenorpv)), no Malecón 648 en Centro como dice la base.
   - **Señor Frog's Bucerías** (VM-B026, grupo D): la base lo pone en Av. Pacífico 33, que es la dirección de Mezzogiorno. Sospechoso.
   - **Pipi's** (VM-R043, grupo A) y **El Delfín** (VM-B034, grupo D) están en la base en Olas Altas 380, la dirección del Hotel Playa Los Arcos (donde está Mar y Vino). El Delfín puede ser real (bar de alberca del hotel); Pipi's, revisar.
   - **Coco's Kitchen** (VM-B029, grupo D): la base lo pone en Nuevo Vallarta, pero en Commons está en la categoría de restaurantes de la Zona Romántica.
   - **La Cappella** está en Centro: que el grupo A no le haga otra ficha.

### Dudas que necesitan decisión

1. **La Villita (VM-R033):** la ficha de la base describía un lugar que no existe; se reapuntó al restaurante del **Sheraton Buganvilias** (mismo nombre, misma zona), con desayuno buffet y brunch dominical. ¿Se queda como restaurante de hotel o se borra?
2. **Mark's Bar & Grill (VM-R041):** institución de Bucerías desde 1986, pero sin ninguna prueba de 2025–2026 y con el sitio abandonado. Se dejó en el lote con "confirmar que sigue abierto" como primer pendiente. Si el navegador no lo confirma (Facebook, reseñas recientes), ¿a `pendientes.json` o se borra?
3. **Pie in the Sky (VM-R026):** es una pastelería con café, no un restaurante en sentido estricto. Se dejó en `Restaurants` como lugar de desayunos y postres. ¿Está bien ahí o se prefiere no tener pastelerías en la guía?
4. **Campomar (VM-R009):** es una cadena nacional (Guadalajara, Monterrey, Ciudad de México…) en una zona sin turistas. Es real y está abierto, pero ¿aporta a una guía turística o se prefiere un restaurante local?
5. **Etiquetas:** Campomar y La Cappella solo tienen 2 etiquetas del vocabulario (no hay `italiana` ni `cortes`). ¿Se agrega `italiana` al vocabulario (también serviría para Mezzogiorno) o se dejan con 2?
6. **Redes de cadena:** en Campomar el Instagram y el Facebook son de la marca (`@campomarmx`), no de la sucursal; en Tuna Azul el Instagram cubre las dos sucursales. ¿Se ponen igual o se dejan vacíos?

---

## Auditoría C: bares de la Zona Romántica (14)

Fecha: 8 de diciembre de 2026. Paso 10 del [plan de fichas](../../../docs/datos/plan-de-fichas.md): los 14 bares que la base tiene en `zonaRomantica` (VM-B002 a VM-B016, menos B010).

**Cómo se revisó:** con buscador y lectura de páginas (sitio oficial de cada lugar, directorios LGBT+ como Out x Out y GayPV, prensa local como Out and About PV y Banderas News), OpenStreetMap (Overpass y Nominatim) para las coordenadas y la API de Wikimedia Commons para las fotos. **No se abrió nada en el navegador**: ninguna ficha lleva `verified_at`. A la mitad de la revisión se agotó el cupo de búsquedas web compartido: lo que faltó buscar quedó en `por_comprobar`.

**Archivos:**
- `lote-C-bares-zr.json`: las 11 fichas que se quedan (10 bares y Fredy's Tucán, que pasa a `Restaurants`; al copiarlo al repo, esa ficha va en `restaurantes/`).
- `pendientes-C-bares-zr.json`: la ficha de Antropology, que no se carga hasta que se decida (ver dudas).

**Veredictos:** `mantener` 10 · `cambiar categoría` 1 · `borrar` 3 (un cerrado, un duplicado y uno que pasa a pendientes).

| ref_code | slug | nombre | ¿existe? | zona correcta | categoría correcta | veredicto | notas |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VM-B002 | la-noche-bar | La Noche Bar | Sí. Activo según [GayPV](https://gaypv.com/?p=41175) (guía revisada en octubre de 2026) y [Out x Out](https://outxout.com/venue/lanochepuertovallarta). En enero de 2025 se anunció su venta ([Out and About PV](https://outandaboutpv.com/la-noche-bar-for-sale/)) | `zonaRomantica` ✓ | Bars & Nightlife ✓ | **mantener** | Su nombre real es "La Noche". El número 257 que trae la base es el del local original de 2002, donde hoy está La Cantina Margarita. Se puso el 263: así se ve en la [foto de Commons de 2023](https://commons.wikimedia.org/wiki/File:Puerto_Vallarta,_Jalisco_(February_2023)_-_258.jpg) y así viene en [su sitio](http://lanochepv.com/), que no se actualiza desde 2015. Los directorios dan 267 o 267D. El Instagram de la base (@lanochepv) no tiene fuente; Out x Out da @lanochebarpv. Hay que confirmar que sigue con el mismo dueño y el mismo nombre |
| VM-B003 | los-muertos-brewing | Los Muertos Brewing | Sí. [Sitio oficial](https://losmuertosbrewing.com/location) con horario y dos sucursales | `zonaRomantica` ✓ | Bars & Nightlife ✓ (brewpub) | **mantener** | El teléfono de la base (322 222 6516) es inventado; el real es 322 222 0308. La terraza "rooftop" con vista al mar, la etiqueta "LGBT Friendly" y la música en vivo no aparecen en ninguna fuente. Abrió el 2 de noviembre de 2012 ([su historia](https://losmuertosbrewing.com/our-story)). La otra sucursal (Av. Francisco Villa 524) no es de este grupo |
| VM-B004 | the-palm-cabaret-and-bar | The Palm Cabaret and Bar | Sí. Va en la temporada 27, con funciones del 8 al 11 de diciembre de 2026 en [su sitio](https://www.thepalmcabaret.com/) | `zonaRomantica` ✓ | Bars & Nightlife ✓ (cabaret) | **mantener** | El teléfono (322 222 0200) y el sitio de la base son correctos. El Instagram no sale en ninguna fuente. Vende sus boletos en su propio sitio y en Eventbrite. **No se encontró una experiencia propia en Viator, GetYourGuide, Civitatis ni Expedia** (ver hallazgo 6). Se dice LGBTQ+-welcoming en [su página "About"](https://www.thepalmcabaret.com/about/) |
| VM-B005 | anthropology-bar-y-disco | Anthropology Bar & Disco | Dudoso. Lo listan [Out x Out](https://outxout.com/venue/antropologypuertovallarta) y GayOut, pero misterb&b lo marca cerrado y una reseña de enero de 2026 (vista por el buscador) dice que "ya es un recuerdo" | **`centro`** ✗ (Morelos 101, al norte del Cuale; [OSM](https://www.openstreetmap.org/node/4089181154)) | Bars & Nightlife ✓ | **borrar** (pasa a `pendientes`) | Es "Antropology", un club de striptease masculino con shows de desnudo, no un antro de baile. Los "three levels" y la música distinta en cada piso de la base son inventados, y también la colonia, el teléfono y el Instagram. La ficha completa está en `pendientes-C-bares-zr.json`, por si se decide incluirlo y se confirma que opera |
| VM-B006 | incanto-bar-y-cabaret | Incanto Bar & Cabaret | **No.** Cerró el 27 de octubre de 2023 en Insurgentes 109 ([Out and About PV](https://outandaboutpv.com/incanto-vallarta-closes-may-move-to-new-location/)). Su [ficha de directorio](https://outandaboutpv.com/directory/incanto/) dice "INCANTO IS NOW CLOSED" y [su sitio](https://www.incantovallarta.com/) tiene el calendario parado en enero de 2019 | (era `zonaRomantica`) | — | **borrar** (cerrado) | Anunció que buscaría otro local, pero no se encontró que haya reabierto. No hay nada que buscar en plataformas |
| VM-B007 | andale-s-restaurant-y-bar | Andale's Restaurant & Bar | Sí. [Sitio oficial](https://andalesrestaurant.com/) © 2025 y fotos de Commons de febrero de 2025 | `zonaRomantica` ✓ | Bars & Nightlife ✓ (duda menor) | **mantener** | Abrió en 1980, no en 1977. El Instagram real es @andalesrestaurant, no @andales_pv. El teléfono de la base es correcto. Su sitio se presenta como "Restaurante Andale" y "bar-restaurante"; se dejó en bares porque es conocido por la vida nocturna de Olas Altas. También renta habitaciones |
| VM-B008 | cc-slaughters | CC Slaughters | Sí. [Out x Out](https://outxout.com/venue/ccslaughterspuertovallarta) anuncia tres fiestas de BeefDip en enero de 2027, [GayPV](https://gaypv.com/?p=41175) lo da activo (octubre de 2026) y hay fotos de Commons de febrero de 2025 | `zonaRomantica` ✓ | Bars & Nightlife ✓ | **mantener** | El teléfono de la base (322 223 0218) no aparece en ninguna fuente; los directorios dan 322 222 3412. No se encontró Instagram. Su dominio ccslaughterspv.com está vacío. Ojo: ccslaughterspdx.com es el de Portland |
| VM-B009 | twisted-palms-lounge | Twisted Palms Lounge | Sí, pero no como lo describe la base. Es "Twisted Palms Rooftop Lounge", un bar de martinis en la azotea de Ignacio L. Vallarta 228 ([Frommer's](https://www.frommers.com/destinations/puerto-vallarta/nightlife/twisted-palms-rooftop-lounge); [Wanderlog](https://wanderlog.com/place/details/1464189), con reseñas hasta marzo de 2026) | `zonaRomantica` ✓ | Bars & Nightlife ✓ | **mantener** | La base inventó la dirección (Olas Altas 529), la "art gallery", el teléfono y el Instagram. No está en OSM: se geocodificó el edificio de la dirección. No hay fotos en Commons |
| VM-B011 | bar-la-playa | Bar La Playa | Sí, pero no es bar de playa. Es un bar de banqueta en Lázaro Cárdenas 179 ([OSM](https://www.openstreetmap.org/node/4085629622); [Wanderlog](https://wanderlog.com/place/details/1464191), con reseñas de enero a agosto de 2026) | `zonaRomantica` ✓ | Bars & Nightlife ✓ | **mantener** | La descripción de la base (en la arena de Los Muertos, "frozen margaritas in chilled mugs"), el teléfono y el Instagram @barlaplayapv son inventados. Las redes salen de OSM y Wanderlog: hay que confirmarlas. No hay fotos en Commons |
| VM-B012 | fredy-s-tucan | Fredy's Tucán | Sí. [Sitio oficial](https://fredystucan.com/) con tres sucursales | `zonaRomantica` ✓ | **Restaurants** ✗ | **cambiar categoría** | Es un restaurante de desayunos y comidas (8:00–14:45); su letrero dice "Desayuno · Comida · Bar" ([Commons](https://commons.wikimedia.org/wiki/File:Puerto_Vallarta_(November_2022)_-_037.jpg)). El teléfono de la base tiene un dígito cambiado: dice 222 0778 y el de la sucursal es 223 0778. El horario hasta medianoche, las "frozen margaritas" y lo "LGBT-friendly" no tienen fuente. El ref_code VM-B012 se queda igual |
| VM-B013 | blue-chairs-beach-club-y-bar | Blue Chairs Beach Club & Bar | Sí: es el mismo lugar que VM-B016 | `zonaRomantica` ✓ | Bars & Nightlife ✓ | **borrar** (duplicado de `blue-chairs-beach-club`) | Se queda la del slug más limpio. De esta ficha solo sirven la dirección (Almendro 4, esquina con el Malecón) y el teléfono; el Instagram @bluechairspv no tiene fuente |
| VM-B014 | nacho-daddy-bar-y-grill | Nacho Daddy Bar & Grill | Sí. [Sitio oficial](https://www.nachodaddy.mx/) con calendario deportivo 2026–2027 y shows en [Banderas News](https://banderasnews.com/?p=41633) en 2026 | `zonaRomantica` ✓ | Bars & Nightlife ✓ (duda menor) | **mantener** | Su nombre real es "Nacho Daddy". El teléfono de la base (322 222 3056) es inventado; el real es 322 688 5566. La trivia es los jueves, no los martes. Ojo: nachodaddy.com es una cadena de Las Vegas. Se presenta como restaurante mex-tex, pero lo que lo distingue es el bar deportivo y el foro de música en vivo |
| VM-B015 | paco-s-ranch | Paco's Ranch | Sí. Activo en [GayPV](https://gaypv.com/?p=41175) (octubre de 2026) y en [Out x Out](https://outxout.com/venue/pacosranchpuertovallarta); fotos de Commons de febrero de 2024 | `zonaRomantica` ✓ | Bars & Nightlife ✓ | **mantener** | Está en Ignacio L. Vallarta 237, no en el 278 que dice la base. El teléfono y el horario de la base no tienen fuente, y las fuentes no coinciden en el teléfono. pacosranch.com está a la venta; su sitio es pacosranchpv.com (bloquea a los scripts) |
| VM-B016 | blue-chairs-beach-club | Blue Chairs Beach Club | Sí. [Sitio oficial](https://www.bluechairs.com/): club de playa y bar de la azotea con drag todas las noches | `zonaRomantica` ✓ | Bars & Nightlife ✓ | **mantener** (absorbe a VM-B013) | La dirección de la base (Olas Altas 392) es inventada: es Malecón 4, esquina con Almendro. El Instagram real es @bluechairsresort. El hotel ya tiene su propia ficha verificada (`blue-chairs-beachfront-resort` en `hoteles/lote-01`); esta ficha es la del club de playa y el bar como vida nocturna. Ver dudas |

---

### Hallazgos generales

1. **Datos de contacto inventados, igual que en la auditoría anterior:**
   - **Teléfonos:** de los 11 que se quedan, solo tres de la base eran reales (The Palm, Andale's y Blue Chairs). Los de Los Muertos Brewing, CC Slaughters, Twisted Palms, Bar La Playa, Nacho Daddy y Paco's Ranch no aparecen en ninguna fuente. El de Fredy's Tucán tiene un dígito cambiado. Incanto (cerrado) traía su teléfono real.
   - **Instagram:** casi todos inventados con el patrón "@nombrepv" (@lanochepv, @anthropologypv, @andales_pv, @ccslaughterspv, @twistedpalmslounge, @barlaplayapv, @bluechairspv). Solo coinciden con una fuente @fredystucan, @nachodaddypv y @pacosranchpv.
   - **Horarios:** ninguno coincide con lo que publica el lugar.
   - **Direcciones:** están mal en 6 de 14 (La Noche, Twisted Palms, Paco's Ranch, Blue Chairs B016, Bar La Playa y la colonia de Antropology).
2. **Descripciones con cosas que no existen:** la terraza en azotea de Los Muertos Brewing, la galería de arte de Twisted Palms, el bar en la arena de Bar La Playa, los "tres pisos con música distinta" de Antropology y la trivia de los martes de Nacho Daddy.
3. **LGBT+:** quedan cinco lugares que se presentan o son conocidos como LGBT+, con fuente: La Noche, The Palm, CC Slaughters, Paco's Ranch y Blue Chairs; Antropology está en pendientes. La base ponía "lgbtq+ friendly" también en Andale's, Fredy's Tucán, Nacho Daddy, Twisted Palms y Los Muertos Brewing, sin fuente. Ahí quedó `false`: en Andale's se ve una bandera del Orgullo en una foto de 2025, y Nacho Daddy aparece en guías LGBT+, pero ninguno de los dos se presenta como tal.
4. **Fotos:** todas las de la base eran de Unsplash o la del destino. Commons tiene fotos de **9 de los 11** que se quedan, casi todas de la serie de Another Believer (CC BY-SA 4.0), y se usaron las más recientes (2025 cuando las hay). Twisted Palms y Bar La Playa no tienen fotos en Commons, así que se quedan con la del destino.
5. **Coordenadas:** todas salen de OpenStreetMap, salvo Twisted Palms, donde se geocodificó el edificio de Ignacio L. Vallarta 228. El mapa del sitio de The Palm pone el punto unos 200 m al oeste, sobre la arena: se usó OSM.
6. **Plataformas de afiliado:** ningún bar del grupo vende una experiencia propia en Viator, GetYourGuide, Civitatis o Expedia, hasta donde se buscó.
   - The Palm vende sus boletos en su sitio y en Eventbrite.
   - Lo único que hay es el tour **"Cabaret Show and Dinner with Gay Bar Tour"** de Gay Vallarta Bar Hopping (Expedia a2100594, Viator 15298P3; también hay una versión solo de bares, a2100593 / 15298P1). Incluye un show en The Palm o en Act II y dos bares. Es de otro operador, así que no cuenta para las fichas de bares, pero podría entrar como **tour** en `Activities`.
   - Además, `fichas-lib.mjs` no tiene plataformas permitidas para `Bars & Nightlife` (`PLATFORMS_BY_CATEGORY`): cualquier `links` en un bar hoy da error.
   - El buscador se agotó antes de buscar a The Palm en cada catálogo: falta revisarlo en el navegador.
7. **Trampa de fechas en Out and About PV:** cada página muestra arriba la fecha del día ("Friday, February 6, 2026") y el buscador la toma como fecha del artículo. Una nota de 2021 sobre Incanto pareció de 2026 por eso. Hay que mirar la fecha del artículo, abajo del título.
8. **Mandala (fuera de este grupo, para quien revise Centro):** la boletera oficial del grupo ([MandalaTickets](https://www.mandalatickets.com/en/vallarta)) lista en Puerto Vallarta **un solo Mandala**: la discoteca del malecón, en Paseo Díaz Ordaz 633 ([ArrivalGuides](https://www.arrivalguides.com/en/Travelguide/PUERTOVALLARTA/barsandnightlife/mandala-38980)). El club de playa del grupo en Puerto Vallarta es **Chicabal**; "Mandala Beach" (día y noche) es de Cancún. Por eso:
   - `mandala-nightclub` (VM-B017, Díaz Ordaz 633) es el real;
   - `mandala-beach-club` (VM-B001, Zona Hotelera) no existe;
   - `mandala-beach-club-y-nightclub` (VM-B036, Díaz Ordaz 670) es un duplicado mezclado.
9. **Pocas etiquetas:** con el vocabulario de bares, a varios no les caben 3 etiquetas sin inventar: Los Muertos Brewing, Bar La Playa y Nacho Daddy tienen 1; Andale's, CC Slaughters, Twisted Palms y Paco's Ranch, 2. `revisar_fichas.mjs` solo da aviso. Si se quiere llegar a 3, faltan etiquetas como `drag`, `bar deportivo`, `pizza` o `vista al mar`, que habría que sumar primero a la sección 7 del plan.
10. **Validación:** `node scripts/revisar_fichas.mjs <lote> --sin-red` da 0 errores en las 12 fichas (11 del lote y 1 de pendientes). Los avisos son la carpeta (el archivo está fuera de `bares/`), las pocas etiquetas, la falta de fotos en dos fichas y la falta de `verified_at`.

### Dudas que necesitan decisión

1. **Antropology (VM-B005):** ¿una guía turística general lista un club de striptease masculino? Además, no se pudo confirmar que siga abierto. Propuesta: sacarlo de la base. Si se quiere incluir, se confirma en su Instagram y se carga la ficha de pendientes, con zona `centro`.
2. **Blue Chairs:** ¿dos fichas del mismo negocio, el hotel en `Hotels` y el club de playa en `Bars & Nightlife`? Propuesta: sí, porque mucha gente va al club de playa y a los shows sin hospedarse. Si no, se borran B013 y B016 y queda solo el hotel.
3. **La Noche:** se anunció a la venta en enero de 2025. Si cambió de dueño o de nombre, hay que ajustar la ficha.
4. **Andale's y Nacho Daddy:** se dejaron en bares, aunque los dos se presentan también como restaurantes. Si se prefiere, se pasan a `Restaurants`.

---

## Auditoría D: los 22 bares fuera de la Zona Romántica

Fecha: 8 de diciembre de 2026. Paso 10 del [plan de fichas](../../../docs/datos/plan-de-fichas.md): bares que la base tiene en Centro, Zona Hotelera, Marina, Bucerías y Nuevo Vallarta (VM-B001, B010, B017–B036).

**Cómo se revisó:** con buscador y lectura de páginas (sitio oficial, mandalatickets, directorio de [Visit Puerto Vallarta](https://visitpuertovallarta.com/directory/bars-and-clubs), AAA, OpenTable, Wanderlog, guías LGBT), OpenStreetMap (Nominatim y API) y Wikimedia Commons. **No se abrió nada en el navegador.** A media auditoría se acabó el cupo de búsquedas web del turno: lo que faltaba se resolvió leyendo páginas ya conocidas (sitios oficiales, OSM, Commons). Por eso la actividad reciente del Zoo quedó sin confirmar.

**Resultado:** 4 se mantienen, 2 cambian de categoría (pasan a `Restaurants`), 15 se borran y 1 se fusiona con un hotel. Las 6 que se quedan van en `lote-D-bares-otras.json`. **Cuatro de las seis están en la Zona Romántica**, no donde decía la base.

| ref_code | slug | nombre | ¿existe? | zona correcta | categoría correcta | veredicto | notas |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VM-B001 | mandala-beach-club | Mandala Beach Club | **No.** El grupo Mandala tiene cinco lugares en Puerto Vallarta (Chicabal, La Vaquita, Mandala, Rakata, La Santa) y ninguno es "Mandala Beach": ese solo existe en Cancún ([mandalatickets](https://mandalatickets.com/en/vallarta)). Ya estaba cerrada | — | — | **borrar** (no existe) | Quizá confundido con Chicabal Sunset Club (club de playa del grupo, Medina Ascencio 2485, Zona Hotelera), que podría entrar como ficha nueva |
| VM-B010 | ik-mixology-bar-y-cuisine | iK Mixology Bar & Cuisine | Sí: bar de coctelería, restaurante y club de playa en la **azotea del hotel Playa Los Arcos**, Olas Altas 380 ([sitio oficial](https://theikbar.com/), [contacto](https://theikbar.com/contacto/), menús de jul y nov 2026; reseñas de abr–jul 2026 en [Wanderlog](https://wanderlog.com/place/details/1448364)) | **`zonaRomantica`** (la base dice `centro`, Leona Vicario 225) | Bars & Nightlife | **mantener** | Dirección, teléfono (322 222 0835) e Instagram (@ikmixology) inventados. Los reales: WhatsApp +52 322 121 8852, @ik.mixologybar, Facebook IkMixologyBarAndCuisine. Es del grupo Los Arcos, igual que Noroc, Mar y Vino y Kaiser Maximilian (su sitio los enlaza) |
| VM-B017 | mandala-nightclub | Mandala Nightclub | Sí: antro del malecón, Paseo Díaz Ordaz 633 ([mandalatickets](https://mandalatickets.com/en/vallarta/disco/mandala), [Visit Puerto Vallarta](https://visitpuertovallarta.com/directory/bars-and-clubs), [OSM](https://www.openstreetmap.org/node/3215192626), [Techno Airlines](https://www.technoairlines.com/club/mandala-puerto-vallarta) con precios para oct 2026) | `centro` | Bars & Nightlife | **mantener** (se queda esta de las tres de Mandala) | Hoy está con `is_open = false`: el cargador la reabre al verificarla. El sitio `mandala.com.mx` y @mandalapv no son suyos; los reales: mandalatickets.com/en/vallarta/disco/mandala y @mandalavallarta. Nombre real: "Mandala" |
| VM-B018 | vista-grill-rooftop-bar | Vista Grill Rooftop Bar | **Ya no.** En Púlpito 377 (colonia Alta Vista, sobre la Zona Romántica) ahora está **Serrano's Grill Altavista**, un steakhouse que abrió en el local del Vista Grill ([GayPV](https://gaypv.com/blog/restaurant-reviews-dining/serranos-grill-opens-the-vista-grill-location/), [AAA](https://ww1.aaa.com/tripcanvas/restaurant/serrano%E2%80%99s-grill-altavista-AA34390), [OpenTable](https://opentable.it/r/serranos-grill-altavista-puerto-vallarta)) | — (el local es de `zonaRomantica`, no `centro`) | — | **borrar** (cerró) | Si se quiere el lugar, entra **Serrano's Grill Altavista** como restaurante nuevo (tel. 322 355 1422 según AAA). Avisar al grupo de restaurantes: Serranos Grill (VM-R015) es la sucursal original |
| VM-B019 | canas-y-tapas-bar | Cañas & Tapas Bar | **No.** No hay ningún bar de tapas "Cañas" en Puerto Vallarta ni en la calle Juárez; el de tapas del Centro es Barcelona Tapas (Matamoros 906, [GayPV](https://gaypv.com/places/barcelona-tapas/)), que ya está en la base (VM-R004) | — | — | **borrar** (no existe) | Teléfono e Instagram inventados |
| VM-B020 | zoo-bar-y-nightclub | Zoo Bar & Nightclub | Sí, pero **sin evidencia fechada de 2025–2026**: sale en el directorio de [Visit Puerto Vallarta](https://visitpuertovallarta.com/directory/bars-and-clubs) (© 2026) en Paseo Díaz Ordaz 630, en [OSM](https://www.openstreetmap.org/node/3215192618) (nodo de 2014) y en [Pearl](https://joinpearl.co/restaurants/puerto-vallarta/zoo-bar) | `centro` | Bars & Nightlife | **mantener** (por confirmar que opera) | Teléfono real según directorios: 322 150 4152 (la base dice 322 222 4945). @zoopv no aparece. Su sitio `zoodancebar.com` ya no existe. La descripción vieja ("jaulas", "body shots", "spring break") era inventada. Si en el navegador no se ve actividad reciente, a pendientes |
| VM-B021 | high-bar-rooftop | High Bar Rooftop | **No.** Ningún bar de azotea con ese nombre en las guías de azoteas ([Visit Puerto Vallarta](https://visitpuertovallarta.com/blog/7-puerto-vallarta-rooftop-bars-with-incredible-views-you-must-visit), GayPV) | — | — | **borrar** (no existe) | Galeana 187, teléfono y @highbarpv inventados |
| VM-B022 | de-cantaro-parrilla-y-bar | De Cantaro Parrilla & Bar | Sí, pero es **De Cántaro**, restaurante de parrilla mexicana contemporánea en **Basilio Badillo 219**, abierto en 2017 ([AAA](https://www.aaa.com/tripcanvas/restaurant/de-cantaro-AA28308), [Vallarta Lifestyles](https://cms.vallartalifestyles.com/restaurant-de-cantaro-bar-puerto-vallarta), [OSM](https://www.openstreetmap.org/node/4085464412)). Reseñas hasta feb–mar 2026, pero [Wanderlog](https://wanderlog.com/place/details/3195190) lo marca "cerrado temporalmente" | **`zonaRomantica`** (la base dice `centro`, Morelos 709) | **Restaurants** | **cambiar categoría** | Dirección, teléfono, Instagram y la "cantina con mariachi" eran inventados. Real: tel. +52 322 688 2159, Facebook DeCantaroPuertoVallarta. **Su dominio `decantaro.mx` ahora redirige a un sitio de apuestas: no ponerlo.** Confirmar que reabrió |
| VM-B023 | the-beach-bar-at-bucerias | The Beach Bar at Bucerías | **No.** Nombre genérico; no hay un bar así en Bucerías | — | — | **borrar** (no existe) | Teléfono 329 298 0220 y @beachbarbucerias inventados. En Bucerías salen Barchelata Beer Bar, Sunset's Beach Bar y Oye Henry's (sin investigar) |
| VM-B024 | la-cantina-bar-pv | La Cantina Bar PV | **No** en Allende 182. "La Cantina" hay en la Zona Romántica (5 de Febrero 260, en No Way José, [Out and About PV](https://outandaboutpv.com/la-cantina-bar-opens-on-first-floor-of-no-way-jose-restaurant/)) y en el Villa del Palmar | — | — | **borrar** (no existe) | El nombre con "PV" y los datos son del script |
| VM-B025 | agave-tequila-bar | Agave Tequila Bar | **No.** Su dirección, Morelos 589, es la de **Bar Morelos**, mezcalería real del Centro ([Visit Puerto Vallarta](https://visitpuertovallarta.com/directory/bars-and-clubs): tel. 322 270 4103, barmorelosvallarta.com, @barmorelos) | — | — | **borrar** (no existe) | Candidato para ficha nueva: Bar Morelos |
| VM-B026 | senor-frog-s-bucerias | Señor Frog's Bucerías | **No.** No hay Señor Frog's en Bucerías; la cadena estuvo en el malecón de Puerto Vallarta ([Fodor's](https://fodors.fodors.com/world/mexico-and-central-america/mexico/puerto-vallarta/things-to-do/nightlife/reviews/senor-frogs-461004)) | — | — | **borrar** (no existe) | Teléfono e Instagram inventados; `senorfrogs.com` es el sitio general de la cadena |
| VM-B027 | champions-sports-bar | Champions Sports Bar | Sí, pero es el sports bar **dentro del Marriott** de Marina Vallarta (Paseo de la Marina Norte 435), que ahora se vende como todo incluido: Marriott Playa Vallarta ([marriott.com](https://www.marriott.com/en-us/hotels/pvrmi-marriott-playa-vallarta-an-all-inclusive-resort/dining/): 17:00–23:00, tel. +52 322 226 0091) | `marina` (la base dice `hotelZone`, Medina Ascencio 2435) | — | **fusionar con `marriott-puerto-vallarta`** | Como los spas de hotel (decisión del 7 dic): la página del Marriott no dice que reciba a quien no se hospeda. Ver duda 1 |
| VM-B028 | flannigan-s-pub | Flannigan's Pub | **No.** Ningún pub irlandés en Paradise Village ni en Nuevo Vallarta ([Paradise Village](https://paradisevillage.com/amenities.html) solo tiene su sports bar) | — | — | **borrar** (no existe) | Los pubs irlandeses están en el Centro (Murphy's, McCarthy's). En Nuevo Vallarta hay Vallarta Beer Garden (sin investigar) |
| VM-B029 | coco-s-kitchen-y-beach-bar | Coco's Kitchen & Beach Bar | Sí, pero es **Coco's Kitchen**, restaurante de desayunos con jardín en **Púlpito 122**, Zona Romántica ([sitio oficial](https://www.cocoskitchenpv.net), [Wikipedia](https://en.wikipedia.org/wiki/Coco%27s_Kitchen), reseñas de abr–ago 2026 en [Wanderlog](https://wanderlog.com/place/details/27363)) | **`zonaRomantica`** (la base dice `nuevaVallarta`) | **Restaurants** | **cambiar categoría** | El "bar de playa en Nuevo Vallarta" es inventado, igual que su teléfono (329 297 0740) y @cocoskitchen_nv. Real: tel. 322 223 0373, @cocoscocoskitchen. El plan lo cuenta entre los clásicos que faltan: **ya está en la base con este slug**. Dos fotos de Commons |
| VM-B030 | wunderbar | Wunderbar | **No.** El único "WunderBar" está en Miami Beach | — | — | **borrar** (no existe) | Miramar 166, teléfono y @wunderbarpv inventados |
| VM-B031 | the-top-sky-bar-y-restaurante | The Top Sky Bar & Restaurante | Sí, pero es el mismo bar que VM-B035 | `zonaRomantica` | Bars & Nightlife | **borrar** (duplicado de `the-top-sky-bar`) | Dirección (Medina Ascencio 2486) e Instagram (@thetopskybar) inventados. Trae `is_premium` e `is_featured` en true del script |
| VM-B032 | cocktail-kitchen-y-bar | Cocktail Kitchen & Bar | **No.** No hay ningún bar con ese nombre en Marina Vallarta | — | — | **borrar** (no existe) | En la marina sí hay coctelerías reales: Almacén Cocktail (sucursal de la marina) y Bruma Café & Cocktails (Mástil 11, abrió en nov 2025, [Out and About PV](https://outandaboutpv.com/new-gay-owned-business-brings-coffee-cocktails-and-community-to-the-marina/)) |
| VM-B033 | el-rincon-de-los-compadres | El Rincon de los Compadres | **No.** Nada con ese nombre en Bucerías | — | — | **borrar** (no existe) | Lázaro Cárdenas 71 y teléfono inventados |
| VM-B034 | el-delfin-pool-bar | El Delfín Pool Bar | **No.** El hotel Playa Los Arcos tiene un bar de alberca **sin nombre**, para sus huéspedes de todo incluido ([playalosarcos.com](https://www.playalosarcos.com)) | — (el hotel es de `zonaRomantica`, no `centro`) | — | **borrar** (no existe) | El teléfono (322 226 7100) no es el del hotel; @playalosarcos sería del hotel. El hotel ya tiene su ficha (`playa-los-arcos-hotel`) |
| VM-B035 | the-top-sky-bar | The Top Sky Bar | Sí: bar en la azotea (piso 13) del **Almar Resort**, Amapas 380, con shows de drag ([sitio oficial](https://www.thetopskybar.com/en), [Almar](https://almarresort.com/dining/the-top-sky-bar), [OSM](https://www.openstreetmap.org/node/11918498869), [GayPV](https://gaypv.com/gay-bars-and-clubs/puerto-vallarta-gay-bars-rooftop-bars/)) | **`zonaRomantica`** (la base dice `hotelZone`, Av. México 1301) | Bars & Nightlife | **mantener** (se queda esta de las dos) | Teléfono (322 226 7000) e Instagram (@thetoppv) inventados. Reales: +52 322 222 4888 ext. 3133, @thetop_pv, Facebook TheTopSkyBarPV. LGBT+: sí |
| VM-B036 | mandala-beach-club-y-nightclub | Mandala Beach Club & Nightclub | Es el mismo antro del malecón que VM-B017, con nombre equivocado | `centro` | Bars & Nightlife | **borrar** (duplicado de `mandala-nightclub`) | "Beach Club", la dirección 670, el teléfono 322 223 0111 y `mandalapv.com` son inventados; no tiene alberca ni club de playa |

---

### Mandala, The Top y Blue Chairs: cuántos lugares hay de verdad

- **Mandala: un solo lugar**, el antro del malecón (Paseo Díaz Ordaz 633). El grupo Mandala no tiene nada en Nuevo Vallarta y su "Mandala Beach" solo existe en Cancún ([mandalatickets](https://mandalatickets.com/en/vallarta)). En Puerto Vallarta el grupo también tiene La Vaquita y Rakata (malecón), Chicabal Sunset Club, La Santa y Dorothy (Zona Hotelera), que no están en la base. Se queda `mandala-nightclub` (VM-B017): es el slug más limpio y la única ficha con la dirección real. Se borran VM-B001 y VM-B036.
- **The Top Sky Bar: un solo lugar**, en la azotea del Almar Resort (Zona Romántica). Se queda `the-top-sky-bar` (VM-B035) y se borra VM-B031.
- **Blue Chairs:** ninguna de sus dos fichas (VM-B013 y VM-B016) cae en este grupo.

### Hallazgos generales

1. **15 de los 22 no existen o están repetidos.** Los patrones del script:
   - nombres genéricos o con "PV" (The Beach Bar at Bucerías, La Cantina Bar PV, Agave Tequila Bar, Cocktail Kitchen & Bar, High Bar Rooftop);
   - cadenas puestas donde no están (Señor Frog's en Bucerías, un pub irlandés en Paradise Village);
   - duplicados con otro nombre (Mandala ×3, The Top ×2);
   - un lugar cerrado con su nombre viejo (Vista Grill).
2. **Los reales estaban en el lugar equivocado.** iK, De Cántaro, Coco's Kitchen y The Top están en la Zona Romántica. La base los tenía en Centro, Zona Hotelera y Nuevo Vallarta, con direcciones de esas zonas. Solo Mandala y Zoo estaban en su zona.
3. **Todo el contacto era inventado.** En los 7 lugares que sí existen, ningún teléfono de la base coincide con el real, y los otros 15 no tienen teléfono real con qué comparar. Ningún Instagram era el bueno (@ikmixology, @zoopv, @decantaropv, @cocoskitchen_nv, @thetoppv, @thetopskybar, @mandalapv). Los sitios tampoco: `mandala.com.mx`, `mandalapv.com` y `almarresort.com/thetop`. Las descripciones viejas también inventaban cosas ("mariachi" en De Cántaro, "jaulas" en el Zoo, "alberca VIP" en Mandala).
4. **Fotos:** 19 traen Unsplash; las otras 3, `malecon-atardecer.jpg`. Se cambiaron por fotos de Commons de Another Believer: 2 en Coco's Kitchen (fachada con letrero y patio) y 1 en De Cántaro (la calle con el restaurante a un lado). Para Mandala, Zoo, iK y The Top no hay fotos del lugar. Las de `Category:Almar Resort` muestran el hotel y su alberca, no la azotea del bar.
5. **Ningún bar del grupo tiene experiencia propia en Civitatis, GetYourGuide, Viator ni Expedia.** El Drag Brunch de The Top se vende en su sitio y en OpenTable. Mandala vende en mandalatickets, que no paga afiliado.
6. **El vocabulario de etiquetas se queda corto:**
   - para un antro del malecón solo aplica `antro` (Mandala y Zoo llevan una sola etiqueta);
   - para una parrilla no hay `parrilla` ni `cortes` (De Cántaro lleva dos).
   Propuesta: sumar `malecón`, `para bailar` o `shows` en bares y `parrilla` en restaurantes.
7. **Para el código:** `PLATFORMS_BY_CATEGORY` en `web-admin/scripts/fichas-lib.mjs` no tiene `Restaurants` ni `Bars & Nightlife`. Una ficha de bar o restaurante con `links.viator`, `links.civitatis`, `links.getyourguide` o `links.expedia` sale con **error** ("viator no va en Bars & Nightlife"). Hay que agregarlas antes de cargar las de otros grupos que sí tengan enlace (Paco's Ranch, cabarets), según la decisión del 8 de diciembre.
8. **Dominio secuestrado:** `decantaro.mx` redirige a un sitio de apuestas. Hay que revisar que ningún otro sitio de restaurante en la base tenga el mismo problema.
9. **Para otros grupos:**
   - el sitio de iK enlaza a Noroc (`norocpv.com`), Mar y Vino (`maryvino.com`) y Kaiser Maximilian, del mismo grupo Los Arcos. Mar y Vino está en la base en Marina Vallarta (VM-R003): revisar su dirección real;
   - Serrano's Grill Altavista es la segunda sucursal de Serranos Grill (VM-R015);
   - Coco's Kitchen ya existe como `coco-s-kitchen-y-beach-bar`: que el agente de restaurantes nuevos no le haga otra ficha.
10. **Candidatos para reponer los bares borrados** (solo vistos en el directorio de [Visit Puerto Vallarta](https://visitpuertovallarta.com/directory/bars-and-clubs) y en guías, sin investigar):
    - **Centro:** Bar Morelos (Morelos 589), El Colibrí Cocktail Bar (Morelos 582), La Vaquita y Rakata (malecón, grupo Mandala), La Regadera (Morelos 666), Murphy's Irish Pub;
    - **Zona Hotelera:** Chicabal Sunset Club, La Santa y Strana;
    - **Marina:** El Torito Sports Bar (Quilla 112), Brandon's Bar, Almacén Cocktail y Bruma;
    - **Bucerías:** Barchelata Beer Bar y Sunset's Beach Bar;
    - **Nuevo Vallarta:** Vallarta Beer Garden.

### Dudas que necesitan decisión

1. **Champions Sports Bar (VM-B027):** existe, pero dentro del Marriott, que ahora es todo incluido. Hay dos opciones:
   - se fusiona con la ficha del hotel (como los spas de hotel);
   - se mantiene como bar en `marina`, si el Marriott confirma que recibe a quien no se hospeda (antes tomaba reservaciones por OpenTable).
2. **Zoo (VM-B020):** no se encontró una publicación ni una reseña fechada de 2025–2026 (el cupo de búsquedas se acabó antes). Si en el navegador no se ve actividad, va a pendientes.
3. **De Cántaro (VM-B022):** Google (vía Wanderlog) lo marca "cerrado temporalmente", y su dominio ya no es suyo. Puede ser el cierre de temporada baja. Hay que confirmar en su Facebook que reabrió antes de cargarlo.
4. **Mandala y Zoo con una sola etiqueta** (y De Cántaro con dos): ¿se amplía el vocabulario (hallazgo 6) o se cargan así?
5. **iK Mixology:** se dejó en bares (su nombre y su propuesta son la coctelería), aunque también es restaurante y club de playa. Si se prefiere, puede pasar a `Restaurants`.

---

## Restaurantes nuevos de Puerto Vallarta (grupo E1)

Fecha: 8 de diciembre de 2026. Las fichas de los que entran están en `lote-E1-nuevos-pv.json` (8 fichas, `verified_at: null`). `revisar_fichas.mjs` las pasa sin errores: salen 28 avisos, todos esperables (carpeta, coordenadas o fotos que faltan, sin verificar, 2 etiquetas en Tino's).

**Cómo se revisó:** sitio oficial, el Instagram leído con un lector web (da la fecha de la última publicación), TripAdvisor y Wanderlog para ver reseñas con fecha, OpenStreetMap (Nominatim y la API de mapas; Overpass no respondía) y Wikimedia Commons. No se abrió nada en Chrome.

**Límite:** a media tarea se acabó el cupo de búsquedas web que comparten todos los agentes. La búsqueda de experiencias propias en Civitatis, GetYourGuide, Viator y Expedia quedó incompleta:
- solo se buscó a fondo la cata de Joe Jack's (Agave Room), y no está en ninguna;
- en el catálogo de Civitatis de Puerto Vallarta no sale ninguno de los ocho.

**Ninguna ficha lleva `links`.**

| candidato | ¿entra? | slug | zona | por qué / fuente |
| --- | --- | --- | --- | --- |
| La Leche | **entra** | `la-leche` | hotelZone | Opera: su [Instagram](https://www.instagram.com/lalechevallarta/) publicó el 1 dic 2026 y [TripAdvisor](https://www.tripadvisor.com.mx/Restaurant_Review-g150793-d1229865-Reviews-La_Leche-Puerto_Vallarta.html) tiene reseñas de oct–nov 2026. [Sitio](https://lalecherestaurant.com) con dirección y horario; [OSM](https://www.openstreetmap.org/node/4554905287). El botón de WhatsApp del sitio da 404 |
| El Arrayán | **no entra** | — | — | **Cerró el 9 ago 2020** ([GayPV, 5 ago 2020](https://gaypv.com/blog/restaurant-reviews-dining/el-arrayan-restaurant-puerto-vallarta-closing-after-17-successful-years/)). Su dominio `elarrayan.com.mx` hoy es una página de apuestas. En su lugar, en Allende 344, abrió **OCULTO by El Arrayán** ([GayPV](https://gaypv.com/?p=57375)), con cenas secretas y clases de cocina, sin servicio de restaurante. Hay poca actividad reciente: su [Instagram](https://www.instagram.com/ocultovallarta/) publicó por última vez el 16 jul 2025, el sitio decía "en proceso" en agosto de 2025 y hoy el dominio ya no existe. Si alguien confirma que sigue dando clases, podría entrar como `Activities`, no como restaurante |
| Joe Jack's Fish Shack | **entra** | `joe-jacks-fish-shack` | zonaRomantica | Opera: su [Instagram](https://www.instagram.com/joejacksfishshack/) publicó el 7 dic 2026 y [TripAdvisor](https://www.tripadvisor.com/Restaurant_Review-g150793-d816309-Reviews-Joe_Jack_s_Fish_Shack-Puerto_Vallarta.html) tiene reseñas de oct–dic 2026. [Sitio](https://joejackspv.com) con teléfono y horario. La cata de tequila, mezcal y raicilla del [Agave Room](https://agaveroom.mx) se vende en su propio sitio, no en una plataforma. 2 fotos en [Commons](https://commons.wikimedia.org/wiki/Category:Joe_Jack%27s_Fish_Shack) |
| Marisma Fish Taco | **entra (con dudas)** | `marisma-fish-taco` | zonaRomantica | Naranjo 320, frente a El Brujo. Que sigue abierto lo dicen solo los agregadores: reseñas de Google de ene–ago 2026 en [Wanderlog](https://wanderlog.com/place/details/1022641/marisma-fish-taco--versalles-hamburgo-esq-espaa-zr-naranjo-320) y un consejo de jul 2025 en [Airbnb](https://www.airbnb.com/things-to-do/places/289547). No tiene sitio ni redes oficiales: `marismafishtaco.com` hoy es un casino. La ficha va sin coordenadas ni teléfono |
| Mariscos Tino's | **entra la de Pitillal** | `mariscos-tinos-pitillal` | hotelZone (ver dudas) | Su [Instagram](https://www.instagram.com/mariscostinos/) publicó el 7 dic 2026. La [página de reservas oficial](https://reservala.mx/mariscostinos) tiene dos sucursales: Pitillal (WhatsApp 322 307 3441, martes a domingo 12:00–21:00) y Laguna (Nuevo Vallarta). En cambio, Wanderlog marca la de Pitillal como "temporalmente cerrada": hay que confirmarlo. Laguna queda fuera de este grupo, que es solo Puerto Vallarta |
| El Barracuda | **entra** | `el-barracuda` | centro (5 de Diciembre) | [TripAdvisor](https://www.tripadvisor.com/--d1099792.html) tiene reseñas de mar–sep 2026. [Sitio](https://www.elbarracuda.com) con teléfono, Facebook y el bar El Solar a un lado; [OSM](https://www.openstreetmap.org/node/4094548509). Las sucursales de Nuevo Vallarta y Punta Mita (Careyeros) quedan fuera del grupo |
| Le Kliff | **entra** | `le-kliff` | bocaDeTomatlan | Su [Instagram](https://www.instagram.com/lekliff/) publicó el 7 dic 2026 y el [sitio](https://lekliff.com) tiene la carta de abril 2026 y WhatsApp. En [OSM](https://www.openstreetmap.org/node/4681990500) está en el km 17.5, ya en Boca de Tomatlán |
| Trio Restaurante | **entra** | `trio-restaurante` | centro | Su [Instagram](https://www.instagram.com/triorestaurantepv/) publicó el 1 dic 2026 y el [sitio](https://www.triopv.com) es © 2026 (Guerrero 264; chef Bernhard Güth). El sitio publica dos horarios que no coinciden, así que la ficha va sin horario. No está en OSM |
| Tintoque | **entra** | `tintoque` | zonaRomantica | Su [Instagram](https://www.instagram.com/tintoque/) publicó el 8 dic 2026. El [sitio oficial](https://www.tintoquerestaurant.com) da Aquiles Serdán 445. Ojo: `tintoque.mx` ya no es suyo. 2 fotos de la fachada en [Commons](https://commons.wikimedia.org/wiki/Category:Tintoque). No está en OSM |
| Pancho's Takos, Fredy's Tucán, Coco's Kitchen | ya están | — | — | Están en la base (VM-R013, VM-B012, VM-B029); no se repiten |
| Otros que se miraron | no entran (sin confirmar) | — | — | **Ocean Grill (Boca de Tomatlán):** está en OSM, pero `oceangrillvallarta.com` no resuelve. **Chico's Paradise:** su sitio está vacío. **El Coleguita:** su dominio hoy es spam. **El Set (Mismaloya):** `elsetrestaurant.com` es de otro restaurante, en España. Ninguno se pudo confirmar sin el buscador |

### Dudas que necesitan decisión

1. **Tino's en El Pitillal:** el barrio no tiene zona en la app. Se puso `hotelZone` por cercanía; ¿se queda así?
2. **Etiquetas de Tino's:** solo le quedan 2 del vocabulario (`mariscos`, `mexicana`). ¿Basta, o se agrega alguna etiqueta al vocabulario (por ejemplo "familiar")?
3. **Zona de Le Kliff:** se puso `bocaDeTomatlan`, como Playa Colomitos, aunque la app lo mostrará como Centro hasta su próxima versión. La alternativa es `mismaloya`.
4. **Marisma y el teléfono:** no tiene teléfono ni redes oficiales. Hay que decidir si se publica sin WhatsApp (no se le podría vender la ficha por ese canal) o si se espera a confirmarlo en el lugar.
5. **Teléfono de Tintoque y de Trio:** se usó el WhatsApp que publica el sitio. En Tintoque es lada 33; el fijo es 322 221 1460. En Trio el fijo es 322 222 2196.
6. **Sin coordenadas:** Marisma, Tino's, Trio y Tintoque no están en OpenStreetMap. Hay que poner el punto en el navegador, o subirlos a OSM.

---

## Restaurantes nuevos: lado de Nayarit (E2)

Fecha: 8 de diciembre de 2026. Grupo E2: restaurantes nuevos en Bucerías, La Cruz de Huanacaxtle, Sayulita, San Pancho y Punta de Mita, zonas que hoy casi no tienen fichas.

**Cómo se revisó:** con buscador y lectura de páginas (sitio oficial, Instagram abierto sin sesión, guías con fecha, Wanderlog para fechas de reseñas) y OpenStreetMap para ubicar. **No se abrió nada en el navegador**: todas van con `verified_at: null`. Se comparó cada nombre con los 79 de `todos-los-nombres.txt`. Ningún slug choca.

**Límite:** a mitad del trabajo se acabó el cupo de búsquedas web de la sesión. Por eso varios candidatos quedaron sin investigar ("sin revisar" abajo). OpenTable no respondió nunca.

**Resultado:** entran 11.

| Zona | Restaurante | Tipo y precio |
| --- | --- | --- |
| Bucerías (3) | La Casa by Thierry Blouet | De autor, 4 |
| | Mar y Sol | Mariscos frente al mar, 2 |
| | La Negra | Internacional, 2 |
| La Cruz (2) | Tacos on the Street | Tacos, 1 |
| | La Peska | Mariscos e italiano en la marina, 3 |
| Sayulita (3) | El Itacate | Tacos, 1 |
| | Mary's | Tacos de pescado, 1 |
| | Don Pedro's | Frente al mar, 3 |
| San Pancho (2) | Barracuda Cocina del Mar | Mariscos, 2 |
| | Ikan Cocina Marina | De autor, 3 |
| Punta de Mita (1) | Tuna Blanca by Thierry Blouet | De autor frente al mar, 4 |

### Candidatos

| Zona | Candidato | ¿Entra? | Por qué | Fuente |
| --- | --- | --- | --- | --- |
| bucerías | **La Casa by Thierry Blouet** | **entra** (`la-casa-by-thierry-blouet`) | Abrió en 2025. Es cocina franco-mexicana de Thierry y Vanessa Blouet, la pieza de autor de Bucerías. Tiene sitio oficial e Instagram con publicaciones hasta el 4 dic 2026 | [sitio](https://www.lacasablouet.com), [Food & Pleasure, sep 2025](https://foodandpleasure.com/restaurante-en-bucerias-nayarit/), [ArchDaily, sep 2025](https://www.archdaily.com/1153311/la-casa-by-thierry-blouet-restaurant-estudio-4), [IG](https://www.instagram.com/lacasablouet/) |
| bucerías | **Mar y Sol** | **entra** (`mar-y-sol-bucerias`) | Mariscos sobre la arena desde 1993, de la misma familia. Instagram con publicaciones de nov–dic 2026. Es el único con foto en Commons | [sitio](https://marysolrestaurant.com.mx), [IG](https://www.instagram.com/marysolrest/), [Commons](https://commons.wikimedia.org/wiki/File:Mar_y_Sol,_Bucerias,_Mexico_(26894275469).jpg) |
| bucerías | **La Negra** | **entra** (`la-negra-bucerias`) | Restaurante y cervecería en la casa más antigua de su barrio. Su sitio publica el horario de invierno 26/27 y su Instagram verificado tiene publicaciones de dic 2026. Está en OSM | [sitio](https://lanegrabucerias.com), [IG](https://www.instagram.com/lanegrabucerias/), [OSM](https://www.openstreetmap.org/node/6868619586) |
| bucerías | Tacos y Mariscos La Flor, Pie in the Sky, Karen's Place, Mezzogiorno, Mark's, El Patío | no (ya están) | Ya están en la base (VM-R024, R026, R028, R032, R041, R042) | `todos-los-nombres.txt` |
| bucerías | Si Señor Bucerías | no | Se llama igual que VM-R036 (Si Señor, Zona Romántica) y no lo investigué más | [OpenTable](https://opentable.co.uk/r/si-senor-bucerias) |
| bucerías | Meet Meat | no | "Temporalmente cerrado" en Wanderlog (lista de oct 2026) | [Wanderlog](https://wanderlog.com/list/geoCategory/205952) |
| bucerías | Armando's Place | no | Cerrado permanentemente según Wanderlog | [Wanderlog](https://wanderlog.com/list/geoCategory/205914/restaurants) |
| bucerías | Mr. & Mrs. Fish, Sandrina's, Tacos Junior, Luna Luna | sin revisar (reserva) | Salen en la lista de Wanderlog de Bucerías (sep 2026). No los investigué por el límite de búsquedas. Tacos Junior: Infatuation (jul 2023) lo pone en La Cruz y Wanderlog en Bucerías (Héroes de Nacozari 5) | [Wanderlog](https://wanderlog.com/list/geoCategory/205914/restaurants), [Infatuation](https://theinfatuation.com/puerto-vallarta/cuisines/tacos) |
| laCruz | **Tacos on the Street** | **entra** (`tacos-on-the-street`) | Solo tacos de rib eye; empezó en el porche de una casa. Instagram con publicaciones hasta sep 2025 y reseñas de abr–may 2026 | [IG](https://www.instagram.com/tacos.on.the.street/), [Infatuation](https://www.theinfatuation.com/puerto-vallarta/reviews/tacos-on-the-street), [Wanderlog](https://wanderlog.com/place/details/1014887/tacos-on-the-street) |
| laCruz | **La Peska** | **entra** (`la-peska`) | Mariscos e italiano en el club de yates de la marina. Tiene sitio oficial con horario e Instagram de 2026 | [sitio](https://lapeska.mx/), [IG](https://www.instagram.com/lapeskarestaurant/), [Wanderlog](https://wanderlog.com/place/details/2807567/la-peska) |
| laCruz | Columba Restaurante | no (por ahora) | Clásico de mariscos (Marlín 14), pero no hallé ninguna prueba fechada de 2025–2026: no tiene sitio ni redes y Wanderlog no muestra fechas | [Wanderlog](https://wanderlog.com/place/details/2944221) |
| laCruz | Faro Grill | no (por ahora) | Se llega en lancha desde la marina (Playa La Puntilla). El sitio solo da el título, Wanderlog no muestra fechas y OpenTable no abrió. Ya hay dos de precio 4 en el lote. Candidato si se confirma | [Wanderlog](https://wanderlog.com/place/details/10901192/faro-grill), [farogrill.com](https://www.farogrill.com/) |
| laCruz | El Mar del Chef Escobedo | reserva | Mariscos creativos en un segundo piso. Tiene reseñas de oct 2025 a jul 2026, pero solo TikTok como canal | [Wanderlog](https://wanderlog.com/place/details/7647608/el-mar-del-chef-escobedo) |
| laCruz | Black Forest, Masala Bar & Grill / Ana Bananas, Rincón del Buzo | no | Los dos primeros, "temporalmente cerrados"; los otros dos, cerrados permanentemente (Wanderlog) | [Wanderlog](https://wanderlog.com/list/geoCategory/205952), [Wanderlog mariscos](https://wanderlog.com/list/geoCategory/262296) |
| sayulita | **El Itacate** | **entra** (`el-itacate`) | Taquería de tortilla hecha a mano, con reseñas de mar–ago 2026. Está en OSM, pero se mudó y hay que confirmar la dirección | [OSM](https://www.openstreetmap.org/node/9538530061), [Where & Wander](https://whereandwander.com/eating-sayulita/), [Wanderlog](https://wanderlog.com/place/details/435076/el-itacate) |
| sayulita | **Mary's** | **entra** (`marys-sayulita`) | Tacos de pescado y camarón, un clásico barato. Reseñas de dic 2025 a ago 2026. No tiene sitio ni redes | [Where & Wander](https://whereandwander.com/eating-sayulita/), [Lonely Planet](https://www.lonelyplanet.com/mexico/central-pacific-coast/sayulita/restaurants), [Wanderlog](https://wanderlog.com/place/details/1359936) |
| sayulita | **Don Pedro's** | **entra** (`don-pedros`) | Frente a la playa desde 1994. Tiene sitio oficial e Instagram con publicaciones hasta el 7 dic 2026 | [sitio](https://donpedros.com/), [IG](https://www.instagram.com/donpedros.sayulita/), [Wanderlog](https://wanderlog.com/place/details/758368) |
| sayulita | Barracuda Sayulita (Delfines 21) | no (alternativa) | Es del mismo grupo que el de San Pancho, que es el que entra. Tiene más evidencia reciente (reseñas hasta oct 2026): si se prefiere, se cambia. Su Instagram `barracuda_playa` no publica desde 2021 | [Wanderlog](https://wanderlog.com/place/details/1667737), [Where & Wander](https://whereandwander.com/eating-sayulita/) |
| sayulita | Achara, El Pescador, Zingaro | no | Cerrados o temporalmente cerrados según Where & Wander (2026) | [Where & Wander](https://whereandwander.com/eating-sayulita/) |
| sayulita | Sueños Creative Cuisine | no | Cerrado permanentemente (Wanderlog) | [Wanderlog](https://wanderlog.com/list/geoCategory/205952) |
| sayulita | La Rustica, Casa Lvnae, Henshin Sushi | sin revisar (reserva) | Where & Wander los recomienda como cocina "bonita" o de autor. No los investigué | [Where & Wander](https://whereandwander.com/eating-sayulita/) |
| sanPancho | **Barracuda Cocina del Mar** | **entra** (`barracuda-san-pancho`) | Es el restaurante de referencia del pueblo. Su prueba más reciente es Roam & Thrive (actualizado el 14 dic 2025); no encontré teléfono ni redes. Su "sitio" (www-barracuda.com) hoy redirige a una tienda ajena | [Roam & Thrive](https://roamandthrive.com/restaurants-san-pancho-mexico), [Mexico News Daily](https://mexiconewsdaily.com/travel/san-pancho-weekend-guide-in-sayulitas-chill-sister-town), [OSM](https://www.openstreetmap.org/way/376597262) |
| sanPancho | **Ikan Cocina Marina** | **entra** (`ikan-cocina-marina`) | Cocina de autor del Pacífico. Sitio © 2025 e Instagram con publicaciones hasta el 5 dic 2026 | [sitio](https://www.ikanrest.com), [IG](https://www.instagram.com/ikan.rest/) |
| sanPancho | Taquería Los Arbolitos | reserva | La taquería popular del pueblo (MND 2024, Roam & Thrive dic 2025), pero no tiene redes. Ya entran tres taquerías en el lote | [Roam & Thrive](https://roamandthrive.com/restaurants-san-pancho-mexico), [OSM](https://www.openstreetmap.org/node/6437600485) |
| sanPancho | La Perla, Bistro Orgánico (Hotel Cielo Rojo) | sin revisar | La Perla es más bar de playa. Bistro Orgánico está dentro de un hotel | [Roam & Thrive](https://roamandthrive.com/restaurants-san-pancho-mexico) |
| puntaMita | **Tuna Blanca by Thierry Blouet** | **entra** (`tuna-blanca`) | De autor, frente a la playa de El Anclote. Sitio © 2025 con distintivo 2026, Instagram con publicaciones hasta nov 2026 y reseñas hasta sep 2026. Está en OSM. La página vieja `cafedesartistes.com/tuna-blanca` da 404 | [sitio](https://www.tunablanca.com/), [IG](https://www.instagram.com/tunablancamita/), [OSM](https://www.openstreetmap.org/way/359204031) |
| puntaMita | El Coral (Hotel El Coral) | no | Es el restaurante de playa más antiguo según una guía de 2022, pero su sitio no muestra nada de 2025–2026 | [hotelelcoral.com](http://www.hotelelcoral.com/) |
| puntaMita | Original Anclote | no | El dominio `originalanclote.com` ya no existe y no encontré otra prueba reciente | [Zona Turística](https://www.zonaturistica.com/en/restaurants/nayarit/punta-de-mita/original-anclote) |
| puntaMita | Zicatela Cocina de México | no | Solo OpenTable (una reseña de feb 2025), que no abrió | [OpenTable](https://opentable.com/r/zicatela-cocina-de-mexico-punta-de-mita) |

### Enlaces de plataforma

No encontré experiencias propias de ninguno de los 11 en las plataformas:

- **Civitatis:** el catálogo de [Sayulita](https://www.civitatis.com/es/sayulita/) tiene 6 actividades y ninguna es en un restaurante. La primera página de [Puerto Vallarta](https://www.civitatis.com/es/puerto-vallarta/) tampoco.
- **Tuna Blanca:** su sitio tiene una sección "Experiencias", pero no vende por plataformas.
- **GetYourGuide:** respondió 403.
- **Viator y Expedia:** no los intenté, porque bloquean a los scripts.

Si se quiere asegurar, buscar en el navegador "cooking class" en Sayulita y Punta de Mita. Todas las fichas van con `links: {}`.

### Hallazgos para otros grupos

- **Karen's Place (VM-R028):** la base dice "Lázaro Cárdenas 60"; Wanderlog (sep 2026) dice "Benito Juárez 12, Zona Dorada".
- **Mezzogiorno (VM-R032):** la base dice "Av. de los Picos 131"; Wanderlog dice "Av. Pacífico 33", que es también la dirección que la base le da a **Señor Frog's Bucerías (VM-B026)**. Revisar las dos.
- **Bucerías en OSM:** casi ningún restaurante del lado de Nayarit tiene número de casa en OSM. Cinco de las 11 fichas van sin coordenadas: La Casa, Mar y Sol, Tacos on the Street, La Peska y Don Pedro's.
- **Fotos:** solo Mar y Sol tiene foto propia en Commons, de 2017 y con gente reconocible. `Category:Sayulita` tiene una "Sayulita Restaurant (130982765)" que no dice qué restaurante es; no se usó.

---

## Registro de la comprobación en el navegador (8 dic 2026)
### Instagram (perfil abierto con sesión; fecha = 4.ª publicación de la cuadrícula, para saltar las fijadas)
- mandalavallarta: "Mandala Puerto Vallarta", enlace a mandalatickets vallarta/disco/mandala; 2026-11-14 ✓
- thetop_pv: "The Top Sky Bar PV", "OPEN FOR ALL! (ADULTS)", 380 Amapas; 2026-12-06 ✓
- ik.mixologybar: 2026-11-02 ✓
- lanochebarpv: "LA NOCHE", Bar gay, "Dancing under the stars since 2002"; 2026-12-08 ✓ (sigue con el nombre)
- andalesrestaurant: Olas Altas 425; 2026-10-31 ✓
- nachodaddypv: nombre "Tammy", 743 seguidores, enlace nachodaddypv.com; 2026-09-29 → dudoso, revisar contra el sitio
- pacosranchpv: 1 publicación, 2016 ✗ → quitar IG
- bluechairsresort: "Blue Chairs Beachfront Resort"; 2026-06-11 ✓
- fredystucan: Zona Romántica | Fluvial | Nuevo Nayarit; 2026-11-17 ✓
- cocoscocoskitchen: Púlpito 122, Emiliano Zapata; 2026-11-25 ✓
- lalechevallarta: "LA LECHE", cocina de autor; 2026-11-24 ✓
- joejacksfishshack: Old Town; 2026-10-23 ✓
- mariscostinos: "📍La laguna, Nuevo Vallarta", tel 3223073441, destacadas "Menú Laguna" y "Menú Piti…"; 2026-12-05 ✓ (Pitillal por confirmar)
- lekliff: 2026-12-08 ✓
- triorestaurantepv: Tel 322 22 22196, Guerrero 264; 2026-11-26 ✓
- tintoque: "Dinner all week 18:00-22:00", Tel +52 322 221 1460; 2026-11-21 ✓
- lacasablouet: 2026-12-05 ✓
- marysolrest: Avenida Pacifico 4, Bucerías; 2026-11-30 ✓
- lanegrabucerias: lunes a sábado desde 2 pm; 2026-12-04 ✓
- tacos.on.the.street: La Cruz, 5–10:30 pm, cash only; 4.ª publicación 2024-12-25 ✗ (sin 2026)
- lapeskarestaurant: "La Peska Cruz de Huanacaxtle", @grupo_argentilia_; 2026-12-01 ✓
- donpedros.sayulita: 2026-11-27 ✓
- ikan.rest: America latina 3, San Francisco; Mié–Lun 1–9 pm; 2026-11-26 ✓
- tunablancamita: Av. El Anclote Lote 5; 2026-12-01 ✓
### Google (estado del negocio en el panel de búsqueda; solo se lee si está cerrado)
- De Cántaro: "Cerrado temporalmente" ✗ → pendientes. Su Facebook oficial ya no existe (solo una página no oficial)
- tunaazul: dos sucursales (Lisboa 171 Versalles y Francisca Rodríguez/Olas Altas); 2026-10-31 ✓
- maryvinopv: "Reservaciones: 322 121 8852"; 2026-11-20 ✓
- lapalapapv: "since 1959", Púlpito 105; 2026-12-04 ✓
- eldoradopvr: "Playa Los Muertos desde 1970"; 2026-12-04 ✓
- lacappellarestaurant: Miramar 363 B, Italian, adults only; 2026-11-25 ✓
- pie.in.the.sky: matriz Bucerías + Zona Romántica + Marina; 2026-11-28 ✓
- sisenorbeachrestaurant: Olas Altas, Bucerías y Sayulita; 2026-11-19 ✓
- barlaplaya.pv: "Small Cocktail Bar", diario 3 pm–12 am; 2026-10-29 ✓
### Facebook (página abierta con sesión)
- SonoritaOA: Pino Suárez 232, Col. Emiliano Zapata; tel 322 159 3478; publicación 18 nov 2026 ✓ → teléfono +52 322 159 3478
- Karens Place Bucerias: Benito Juárez 12, Bucerías; tel 329 298 3176; karensplacebucerias.com; publicación 19 nov 2026 ✓ → teléfono +52 329 298 3176
- sanangel.cafe: Olas Altas 449; WhatsApp +52 1 322 294 0417; cafesanangel.com; publicación 20 feb 2026 ✓ → teléfono +52 322 294 0417, web cafesanangel.com
- marksbucerias: "Cerrado definitivamente"; última publicación 25 oct 2021 ✗ → BORRAR R041
- elbarracuda.famosamarisqueria: es un perfil personal de 2010 ✗ → quitar facebook
- CCSlaughtersPuertoVallarta: "CcSlaughters Martini Lounge", Lázaro Cárdenas 254, "SIGUENOS EN INSTAGRAM @ccslaughterspv", abierto diario 2 pm–6 am; portada 15 nov 2026 ✓
- twistedpalms: Ignacio L. Vallarta 228-18; sin teléfono publicado; publicación 7 dic 2026 ✓ → quitar teléfono (no lo publica)
- Pacos-Ranch (160173874005446): página NO oficial; IG muerto ✗ → revisar sitio y estado
- el.itacate.sayulita: Av. Revolución 15, local 2, Sayulita; tel 55 3068 0645; publicación 13 feb 2026 ✓ → dirección nueva (las coordenadas de OSM son del local viejo)
- BarLaPlayaPV: Lázaro Cárdenas 179A; tel 322 100 2272; publicación 17 feb 2026 ✓ → teléfono +52 322 100 2272
- cafedeartistes: "By @chefthierryblouet"; 2026-12-04 ✓
- barcelonatapaspv: "Iconic views • Spanish cuisine", música en vivo; 2026-12-03 ✓
- serranosgrillpv: vista del centro, "C. Bolivia #12…"; 2026-12-07 ✓
- lebistropv: abierto todos los días, reservas por OpenTable; 2026-12-04 ✓
- meson.iberico: Av. Paseo de la Marina 245, local 113; lunes a domingo 2–10:30 pm; 2026-12-08 ✓
- raicespuertovallarta: cocina a la leña, Zona Romántica; 2026-12-01 ✓
- juantiburonmx: ceviche; 2026-11-15 ✓
- pepestacopv: "39 años", tel 322 223 1703, 1 PM–6 AM, Honduras 145 C; 2025-12-25 ✓ (2025)
- theblueshrimprestaurant: Puerto Vallarta y Nuevo Vallarta; 2026-11-09 ✓
- langolodinapolipv: "Solo servicio a domicilio Mierc-Dom 3-10"; última 2025-04-25 ✗ → solo entrega a domicilio: BORRAR (no es un lugar para ir)
- vallartafactory_pv: "Cafetería . Restaurant . Bar . Chocolatería", Grupo Áurea, Calle Libertad; 2026-12-01 ✓
- karumatheartofgrill: parrilla argentina, km 7.5 carretera a Barra de Navidad; 2026-11-23 ✓
- ccslaughterspv: "Cc Slaughters Puerto Vallarta", Lázaro Cárdenas 254; 2026-12-04 ✓ → agregar instagram
- La Madalena (FB LaMadalenaPv): Medina Ascencio 2025, Zona Hotelera (Las Glorias); tel 322 135 9982; reservas OpenTable; Google sin cierre ✓
- saludsuperfood (FB): sin dirección; 8 am–4 pm, cierra domingo; última que se ve abr 2025; Google sin cierre pero el local no se confirma ✗ → pendientes
- TUK TUK un sabor de Asia (FB): Morelia 137, Col. Versalles; WhatsApp 322 170 4859; publicación 2 nov 2026 ✓ → teléfono +52 322 170 4859
- PepesTacoVallarta (FB): Honduras 145 C, Col. 5 de Diciembre; tel 322 223 1703 ✓
### Google (panel del negocio: solo se usa para saber si sigue abierto; no se copia nada)
- Zoo Bar: discoteca, sin aviso de cierre ✓ (sin redes propias: entra sin verificar)
- Martini en Fuego Grill Restaurant: Madero 260-Int. A, Zona Romántica; sin cierre ✓
- Marisma Fish Taco: Naranjo 320, Zona Romántica; abierto ✓
- Mary's Traditional Mexican Cuisine (Sayulita): sin cierre; solo efectivo ✓
- Barracuda Cocina del Mar San Pancho: Av. Tercer Mundo 58; sin cierre ✓
- Tacos On The Street: Huachinango 9, Mesa Quemada; abre 5 pm; sin cierre ✓ (pero su IG no publica en 2026)
- Paco's Ranch: Ignacio L. Vallarta 278, Zona Romántica; sin cierre ✓ (sin redes ni sitio que abran: entra sin verificar)
- The Palm Cabaret and Bar: sin cierre ✓
- Pancho's Takos: Basilio Badillo 162; sin cierre ✓
- Pipis: sin cierre ✓
- El Barracuda: Paraguay 1290, 5 de Diciembre; sin cierre ✓
- Mariscos Tinos Pitillal: "Cerrado temporalmente" ✗ → pendientes. Tino's La Laguna (Nuevo Vallarta) sí abre
- Mezzogiorno (Bucerías): sin cierre ✓
- Campomar Puerto Vallarta: Medina Ascencio 2468, Fluvial; sin cierre ✓
- Nacho Daddy: Basilio Badillo 287; sin cierre ✓
- La Madalena, Salud Super Food: sin cierre
### Sitios web (curl con User-Agent de navegador; los que bloquean, abiertos en Chrome)
- 200 y del lugar: lebistropv (tel 322 223 4598), raicespuertovallarta (wa 322 204 9283), juantiburon (tel/wa 322 111 2115), theblueshrimpgroup (PV y Si Señor), norocpv, karumatheartofgrill (tel 322 176 0685), menu.tunaazul, maryvino, lapalapapv (tel 322 222 5225), eldoradopvr (tel 322 223 5568), campomar.mx, karensplacebucerias, mezzogiorno.godaddysites (tel 329 298 0350), losmuertosbrewing, thepalmcabaret, andalesrestaurant, fredystucan (tel 322 223 0778; wa 322 236 1725), bluechairs (wa 322 174 0634), mandalatickets (wa 56 4980 2193), theikbar, lalecherestaurant, joejackspv (tel 322 222 2099), elbarracuda (tel 322 222 4034), mariscostinos, lekliff (tel/wa 322 121 4935), triopv (tel 322 222 2196), marysolrestaurant, lanegrabucerias, lapeska (wa 322 229 1088), donpedros
- En Chrome: cafedesartistes ✓ (wa 322 159 5675); barcelonatapas.net ✓ (wa 322 152 6786; tel 322 222 0510); bellviewhotelboutique/lacappellarestaurant ✓ (5–11 pm diario); nachodaddy.mx ✓ (Basilio Badillo 287, tel 322 688 5566, enlaza IG nachodaddypv y FB NachoDaddyPV); thetopskybar.com ✓ (drag brunch los domingos); cocoskitchenpv.net ✓; tintoquerestaurant.com ✓ (Aquiles Serdán 445, Zona Romántica; tel 322 221 1460; wa 33 5209 9658); lacasablouet.com ✓ (Las Palmas 112, Flamingos); ikanrest.com ✓; tunablanca.com ✓
- serranosgrillpv.com: 403 también en Chrome ✗ → quitar sitio
- pacosranchpv.com: Cloudflare bloquea también en Chrome ✗ → quitar sitio
