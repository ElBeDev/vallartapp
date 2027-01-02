# Plan de fichas: llenar la guía con lugares reales que paguen

Fecha: 7 de diciembre de 2026. Cómo llenar la base con hoteles, tours, restaurantes, playas, yates, spas, tiendas y autos: qué lleva cada ficha, de dónde sale cada dato, qué enlace de afiliado lleva cada una, en qué orden y cómo se carga sin volver a perder nada.

**Se actualiza** cada vez que se carga un lote (tabla de avance, sección 11) o se decide algo.

**Todo se corrobora en el navegador** (Chrome, con Claude in Chrome): el sitio web, las redes, la página en cada plataforma de reserva y la fuente de cada foto se abren y se miran antes de dar una ficha por buena. Lo que dice un buscador o un script no basta. Detalle en la sección 8, paso 2.

Relacionados: [`../web/plan-afiliados.md`](../web/plan-afiliados.md) (programas y plantillas), [`../infra/backend-vps.md`](../infra/backend-vps.md) (la base), [`../PROYECTO.md`](../PROYECTO.md).

---

## 1. Dónde estamos

| Categoría (base) | En la web | Antes (7 dic) | Hoy: abiertas (verificadas), 10 dic 2026 | Meta (fase 1) | Paga comisión por |
| --- | --- | --- | --- | --- | --- |
| `Hotels` | Hoteles | 7 | 58 (58) | **40** ✅ | Booking (CJ), Expedia, Hoteles.com, Vrbo |
| `Activities` | Tours y actividades | 10 | 53 (47), 23 dic | **40** ✅ | Civitatis, GetYourGuide, Viator |
| `Yacht Rentals` | Yates y lanchas | 5 | 15 (15) | **15** ✅ (solo renta privada y pesca desde el 9 dic) | GetYourGuide, Viator, Civitatis |
| `Beaches` | Playas | 6 | 25 (25) | **25** ✅ | No paga directo: lleva a tours y hoteles de su zona |
| `Restaurants` | Restaurantes | 43 | 65 (44) | **60** ✅ | No hay afiliado: fichas pagadas y WhatsApp (plan de la web, fase 2) |
| `Bars & Nightlife` | Bares | 36 | 43 (33) | **36** ✅ | Igual que restaurantes. **Nunca Booking** |
| `Spas & Wellness` | Spas | 5 | 17 (8) | **15** ✅ | GetYourGuide y Viator (temazcal, masajes); hoteles con spa por Booking |
| `Shopping` | Compras | 5 | 16 (11) | **15** ✅ | No paga directo |
| `Car & Moto Rental` | Renta de autos | 5 | 8 (7) | **8** ✅ | Discover Cars (cobra desde el 1 ene 2027), Expedia autos |
| **Total** | | **122** | **296 (246)** | **~255** | |

Los 122 de antes salían de los scripts del repo (ver `../infra/backend-vps.md`). **Se auditaron todos antes de sumar** (sección 9; los 79 restaurantes y bares, el 8 dic 2026). Lo que se encontró:
- Varios son genéricos o inventados ("Whale Watching PV", "Vallarta Car Rental", "Moto Rent PV", "Sport Fishing Charter PV").
- Las calificaciones están copiadas de Google o TripAdvisor.
- Solo 32 de 122 tienen la descripción en español.
- Ninguno tiene enlace directo a su página en una plataforma de reservas. Hoy los hoteles mandan a una **búsqueda** de Booking con su nombre, que convierte mucho menos que la página del hotel.

---

## 2. Qué lleva cada ficha

| Campo | Obligatorio | Regla |
| --- | --- | --- |
| Nombre | Sí | El nombre real, como lo usa el negocio (su sitio o su letrero). Sin "PV" inventado |
| Categoría | Sí | Una de las 9 de arriba (el rawValue del enum de Swift) |
| Zona (`neighborhood`) | Sí | El rawValue de la app: `centro`, `zonaRomantica`, `marina`, `hotelZone`, `nuevaVallarta`, `bucerías`, `laCruz`, `puntaMita`, `sayulita`, `sanPancho`, `yelapa`, `mismaloya`. Para los destinos que la app aún no tiene (`bocaDeTomatlan`, `islasMarietas`, `sanSebastian`…; lista en [`data/fichas/LEEME.md`](../../data/fichas/LEEME.md)) la web ya los entiende y la app los muestra como Centro hasta su próxima versión. `web/lib/data.ts` lo lleva al destino |
| Dirección | Sí (salvo playas y tours sin local) | La del sitio oficial o su perfil oficial |
| Coordenadas | Sí (en tours sin muelle fijo, no) | De **OpenStreetMap** o del sitio oficial (también la ubicación que el negocio da de alta en su sitio Wix o en su página de reservaciones de **OpenTable** o Fresha); si no están ahí, las de la página del hotel en **Booking** o Expedia (como en Tequis), comprobadas en el navegador y con el punto sobre la calle de la dirección en OSM. **No sirven** los puntos de encuentro de Viator (son lugares de Google Maps) ni los listados automáticos de Fresha (`/lvp/`, que el negocio no reclamó). **Nunca copiadas de Google Maps** (sus términos lo prohíben). Deben caer dentro de la región (lat 20.2–21.1, lng −105.7 a −104.7: de Guayabitos a Talpa y de Cabo Corrientes a Mascota) |
| Descripción ES | Sí | **Escrita por nosotros**, 2–4 frases (300–600 caracteres): qué es, qué lo hace especial, para quién. Sin copiar del negocio ni de las plataformas. Sin precios ni horarios exactos |
| Descripción EN | Sí | La misma, en inglés natural (no traducción palabra por palabra) |
| Fotos | Sí, mínimo 1 | Ver sección 5. Cada foto con su crédito y licencia |
| Precio (`price_range`) | Sí | 0 gratis … 4 lujo. Por lo que cuesta de verdad, no por la fama |
| Teléfono / WhatsApp | Si lo publica el negocio | Formato `+52 322 …` |
| Sitio web, Instagram, Facebook | Si existen | Los oficiales, **abiertos en el navegador**: que sean del lugar (mismo nombre, dirección o teléfono) y que tengan actividad reciente (2025–2026). Una red sin publicaciones en un año no se pone |
| Horario | Opcional | Solo si está publicado y reciente. Si no, vacío (mejor que equivocado) |
| Etiquetas | 3–6 | En español, minúsculas, del vocabulario de la sección 7 |
| LGBT+ friendly | Sí/No | Solo si el lugar lo dice o es conocido como tal (Zona Romántica) |
| **Enlaces de reserva** | En hoteles y tours, sí | La página exacta del lugar en cada plataforma (sección 4) |
| Fuente y fecha de revisión | Sí | De dónde salió cada dato (`sources`) y el día en que se corroboró en el navegador (`verified_at`) |
| Calificación | **No se copia** | `rating` y `review_count` salen de **nuestras** reseñas (`recalculate_rating`). Copiar las de Google o TripAdvisor viola sus términos. Las de los 122 actuales se ponen en 0 en la auditoría |

---

## 3. Cambios a la base antes de cargar

✅ **Aplicados el 7 dic 2026** en el VPS: [`supabase/schema/2026-12-07-fichas.sql`](../../supabase/schema/2026-12-07-fichas.sql), y lo mismo como sección 7 de `vps-schema.sql`. Copian lo que ya funciona en Tequis (`place_booking_links`, `ref_code`, `content_verified`).

| Cambio | Para qué |
| --- | --- |
| Tabla **`listing_links`** (`listing_id`, `platform`, `url`, `checked_at`, `notes`; PK `listing_id + platform`) | La página del lugar en cada plataforma, **sin parámetros de afiliado**: el servidor pone la plantilla al redirigir. Plataformas: `booking`, `expedia`, `hotelscom`, `vrbo`, `civitatis`, `getyourguide`, `viator`, `discovercars` |
| `listings.ref_code` (único, automático) | Código corto por ficha: `VM-` + letra + número. H hoteles, T tours, Y yates, P playas, R restaurantes, B bares, S spas, C compras, A autos. Lo pone la base al crear la ficha (trigger `listings_fill_codes`) y no cambia. Va en el `sid` de cada clic (`vm-h001_ficha-es`: ficha, página e idioma), así los reportes de CJ, Civitatis o Viator dicen **qué ficha vendió**. También va en el mensaje de WhatsApp ("…en Vallarta Mágico (VM-R012)…") |
| `listings.slug` (único) | La URL deja de depender del nombre: si un hotel cambia de nombre, su página no se rompe. Los 122 de antes recibieron el mismo slug que ya calculaba la web (se comprobó contra el sitemap: ninguna URL cambió). Las altas nuevas lo reciben solo |
| `listings.description_es`, `listings.description_en` | La web muestra la del idioma de la página. `description` se queda como respaldo para la app actual |
| `listings.photo_credits` (`jsonb`: `[{url, author, license, source}]`) | Crédito de cada foto; sale en la ficha y en `/creditos` |
| `listings.content_verified` (bool) y `listings.verified_at` (fecha) | Solo las fichas comprobadas salen en Google y en los bloques "Recomendados". Las demás llevan un aviso |
| `listings.operator` (texto, opcional) | En tours y yates: quién lo opera (por ejemplo "Vallarta Adventures") |
| `listings.facebook` (texto, opcional) | La página oficial de Facebook (muchos restaurantes solo tienen esa). Sale como botón en la ficha |
| Reglas en la base | Booking solo en hoteles (un trigger rechaza el enlace en otra categoría). Los dueños de negocio no pueden cambiar `slug`, `ref_code` ni la verificación |

**En el código** (hecho el 7 dic 2026; falta publicarlo con `scripts/deploy-vps.sh web` y `panel`):
- `web/lib/cta.ts`: si la ficha tiene la página en una plataforma, el botón va **directo** a esa página. Si no, se queda la búsqueda de hoy (solo Booking y Expedia en hoteles). Orden de botones: hoteles Booking → Expedia → Hoteles.com → Vrbo; tours, yates y spas Civitatis → GetYourGuide → Viator; autos Discover Cars → Expedia. La regla de Booking no cambia: solo hoteles.
- `/ir/[lugar]/[canal]`: acepta todas esas plataformas y pone el `ref_code` en el `sid`.
- `web/lib/data.ts` lee `slug` de la base (con el cálculo viejo de respaldo) y los enlaces en la misma consulta (`listings?select=*,listing_links(platform,url)`).
- La ficha muestra la descripción del idioma, el operador, el botón de Facebook y el crédito de cada foto (también en `/creditos`). Las no verificadas llevan un aviso y `noindex`, y no salen en el sitemap ni en "Recomendados" de la portada.
- Panel (`web-admin`): sección **"Booking links"** en el formulario de la ficha (`ListingLinksEditor.tsx`), con "Open" y "Test" por enlace (Test pasa por `/ir/` con nuestro afiliado). El formulario ahora guarda la categoría y la zona como rawValue (antes guardaba `restaurants`, que ni la app ni la web reconocían), tiene descripciones ES/EN, operador, Facebook y "Verified in the browser", y ya no deja escribir la calificación a mano.
- **Como en Tequis** (7 dic 2026, a pedido del dueño):
  - **Fechas del viaje** en la ficha de hotel: bloque "Reserva tu estancia" con llegada, salida y personas (`web/components/StayDates.tsx`, se recuerdan en el navegador). `/ir/` las recibe (`?ci=&co=&ad=`) y las pasa a la página del hotel en Booking, Expedia, Hoteles.com y Vrbo (`withStay` en `web/lib/afiliados.ts`) y al mensaje de WhatsApp. Booking solo paga si reservan en la misma sesión: con fechas se cae directo en la disponibilidad.
  - **"Dónde dormir cerca"** (`web/components/StayNearby.tsx`) en las fichas de tours, yates, playas, spas y compras: hasta 4 hoteles verificados con plataforma, a menos de 25 km, del más cercano al más lejano. Nunca en bares ni restaurantes (regla de Booking).
  - **Inventario de Booking** (`docs/web/booking-inventario.md`): qué hotel está ligado a qué página de Booking, comprobado en el navegador con los datos estructurados de la página (nombre, dirección y coordenadas). Es la fuente de verdad de Booking, como en Tequis.
- App iOS (versión siguiente): los mismos botones, por `https://puertovallartamagico.com/ir/<slug>/<plataforma>?src=app`, y los destinos nuevos del enum `Neighborhood` (incluida `sierra`).

---

## 4. Enlaces de afiliado por categoría

**Regla general:** se guarda la URL limpia de la página del lugar, sin `aid`, `pid`, `partner_id` ni nada de afiliado. Antes de guardarla se **abre en el navegador** y se comprueba que:

1. **Existe**: responde 200, sin redirigir a una búsqueda ni a la portada.
2. **Es el mismo lugar**: el nombre, la zona o la dirección coinciden.
3. **Se puede reservar**: no dice "no disponible" ni "ya no se ofrece".

Booking, Expedia y Viator bloquean a los scripts (responden 403, 429 o una página de "¿eres un robot?"), así que `revisar_fichas.mjs` solo atrapa lo obvio (404, redirección a una búsqueda o a la portada). **La comprobación que cuenta es la del navegador.**

| Categoría | Plataformas (en orden) | Cómo encontrar la página | Notas |
| --- | --- | --- | --- |
| Hoteles | **Booking** (`/hotel/mx/<slug>.html`), **Expedia** (`/…​.h<id>.Hotel-Information`), Hoteles.com, Vrbo (casas) | Buscar el nombre en cada plataforma y abrir la ficha del hotel | Booking paga solo si reservan en la misma sesión: el botón de Booking va primero. Expedia cuenta 7 días |
| Tours y actividades | **Civitatis** (`/es/puerto-vallarta/<actividad>/`), **GetYourGuide** (`…-t<id>/`), **Viator** (`/tours/Puerto-Vallarta/…/d630-<código>`) | Catálogos: `civitatis.com/es/puerto-vallarta/`, `getyourguide.com/puerto-vallarta-l265/`, `viator.com/Puerto-Vallarta/d630-ttd` | Civitatis primero (en español, 8 %). Las de **Vallarta Adventures** (Las Caletas, Ritmos de la Noche, Marietas, San Sebastián) están en **Viator** |
| Yates y lanchas | GetYourGuide, Viator, Civitatis | Mismo catálogo, filtro "barcos" o "yates privados" | Los operadores sin plataforma van con su WhatsApp |
| Playas | — | — | La ficha lleva sus tours con `TOURS_BY_DESTINATION` y los hoteles de su zona. **Nunca Booking** si la playa tiene bares de playa como atractivo principal |
| Restaurantes y bares | — | — | Sin plataforma propia; abajo de la ficha salen tours de comida o, en bares, de Civitatis ([detalle](../web/plan-temporada-alta.md)). WhatsApp con el `ref_code` en el mensaje ("los encontré en Vallarta Mágico, VM-R012"), para cobrarles después la ficha destacada. **Nunca Booking** |
| Spas | GetYourGuide, Viator | Buscar "temazcal Puerto Vallarta" o "spa Puerto Vallarta" | Los spas de hotel pueden llevar el Booking **del hotel** |
| Renta de autos | Discover Cars (al aprobarse), Expedia autos | Página del aeropuerto PVR | Las arrendadoras sueltas van sin afiliado. El botón general de autos ya está en `/planea/traslados` |

---

## 5. Fotos

**Orden de preferencia** (se usa la primera que se pueda). Cada foto se corrobora en el navegador: que sea **del lugar** (no de otro hotel ni de otra playa) y, en Commons, que la página del archivo diga el autor y la licencia que anotamos.

1. **Del propio negocio, con permiso**: kit de prensa, o se las pedimos por correo o WhatsApp a cambio de aparecer. Se guarda el permiso (correo o captura) en la carpeta del lote.
2. **De la plataforma de afiliado cuando sus términos lo permiten**: el contenido de la **API de socios de Viator** (fotos y descripción del producto) se puede mostrar a afiliados. **Confirmar en sus términos antes de usarlo.** GetYourGuide y Civitatis: solo con sus widgets o su API, nunca descargando de la página.
3. **Wikimedia Commons** con licencia libre (CC BY, CC BY-SA, CC0, dominio público), con autor y licencia. Sirve para playas, pueblos, atracciones y hoteles grandes.
4. **Respaldo**: la foto del destino (la del sitio, `puertovallartamagico.com/fotos/…`), que ya tiene crédito en `/creditos`. Es lo que tienen hoy los que no traían foto.

**Cambio del 8 dic 2026 (decisión del dueño de la guía, sabiendo el riesgo de derechos de autor):** se pueden usar, sin permiso expreso, las fotos que el **propio negocio** publica en su sitio oficial o en sus redes. Reglas: que sea del lugar o de su experiencia (no logotipos, anuncios con texto, capturas, ilustraciones ni fotos de banco), sin personas de frente, con `author` = el negocio, `license` = "© <negocio> (foto publicada en su sitio oficial)", `source` = la página de donde salió, y una nota en `notes`. **Si un negocio o fotógrafo lo pide, se quita** (y se cambia por la del destino). Se guardan en `data/fichas/<categoría>/fotos/<slug>-negocio.<ext>`. Pedir permiso (opción 1) sigue siendo lo mejor cuando haya contacto.

**Prohibido:**
- Fotos de Google Maps, de reseñas de usuarios, de Booking, Expedia o TripAdvisor descargadas a mano.
- Fotos de clientes, influencers u otros perfiles, aunque etiqueten al negocio.
- Bancos de imágenes genéricos (Unsplash) en fichas de lugares reales, porque engañan: un "hotel" con la foto de otro.

Las de Unsplash que trajeron los scripts se reemplazan en la auditoría.

**Técnico:**
- Se suben al Storage del VPS (bucket `listings`, carpeta `<ref_code>/`) en JPG o WebP de máximo 1600 px de ancho.
- Nada de enlazar fotos de otros servidores (hotlink).

---

## 6. Descripciones

- **Formato:** 2–4 frases.
  1. Qué es y dónde está.
  2. Qué lo hace distinto (lo concreto: "palapa sobre la arena de Los Muertos", "sale de Marina Vallarta en catamarán").
  3. Para quién es (parejas, familias, surfistas…).
- **Tono:** el de las guías, un amigo de aquí. En español de México. "Puerto Vallarta" completo, nunca "Vallarta" a secas.
- **No:** precios, horarios exactos, "el mejor de", superlativos sin dato, texto copiado del negocio o de las plataformas (Google lo castiga como contenido duplicado).
- **Inglés:** la misma información, escrita natural.

Ejemplo (hotel):

> **ES:** Hotel solo para adultos en lo alto de la Zona Romántica, con vista a toda la bahía desde la alberca de la azotea. Está a unas cuadras de Playa Los Muertos y de los restaurantes de la calle Basilio Badillo. Ideal para parejas que quieren caminar a todo.
>
> **EN:** Adults-only hotel high up in the Zona Romántica, with views over the whole bay from the rooftop pool. It's a few blocks from Los Muertos Beach and the restaurants on Basilio Badillo street. Great for couples who want to walk everywhere.

---

## 7. Etiquetas (vocabulario cerrado)

Para que los filtros funcionen, solo estas (se pueden sumar aquí primero):

- **Hoteles:** `todo incluido`, `boutique`, `solo adultos`, `frente al mar`, `familiar`, `lujo`, `económico`, `con spa`, `lgbt+`, `pet friendly`, `vista a la bahía`
- **Tours:** `en barco`, `snorkel`, `buceo`, `ballenas`, `tirolesa`, `naturaleza`, `cultura`, `comida`, `para niños`, `privado`, `día completo`, `medio día`
- **Restaurantes:** `mariscos`, `tacos`, `mexicana`, `internacional`, `frente al mar`, `desayunos`, `romántico`, `vegetariano`, `económico`, `de autor`, `italiana`, `española`, `asiática`, `cortes` (las cuatro últimas, 8 dic 2026)
- **Bares:** `azotea`, `en la playa`, `mezcal`, `cerveza artesanal`, `música en vivo`, `antro`, `lgbt+`, `cócteles`, `drag`, `para bailar` (las dos últimas, 8 dic 2026)
- **Spas:** `masajes`, `temazcal`, `faciales`, `yoga`, `aguas termales`, `lgbt+` (9 dic 2026)
- **Playas:** `para nadar`, `surf`, `snorkel`, `familiar`, `tranquila`, `solo en lancha`, `con servicios`, `atardecer`

---

## 8. Cómo se carga (para no volver a perder nada)

**Lección del 7 dic 2026:** casi todo lo que se capturó directo en Supabase se perdió porque no había copia. Desde ahora **los datos de la carga inicial viven en el repo** y la base se llena desde ahí. Además hay respaldo diario en el VPS.

1. **Investigar** un lote (10–15 fichas de una categoría y zona), con buscador y lectura de páginas (se puede repartir entre agentes), y **escribirlo** en `data/fichas/<categoria>/<lote>.json`: un arreglo de fichas con el formato de [`data/fichas/LEEME.md`](../../data/fichas/LEEME.md). Cada dato con su fuente en `sources`; lo que no se pudo confirmar va en `por_comprobar` y `verified_at` se queda en `null`.
2. **Corroborar en el navegador**, ficha por ficha:
   - el sitio oficial: que abre, que es el lugar, dirección y teléfono;
   - Instagram y Facebook: que son del lugar y tienen publicaciones recientes;
   - cada página de plataforma (Booking, Expedia, Civitatis, GetYourGuide, Viator…): que es el mismo lugar y se puede reservar;
   - cada foto: que es del lugar y su licencia y autor en Commons;
   - las coordenadas en OpenStreetMap: que el punto cae en el lugar.

   Lo que no pasa se corrige o se quita. Cuando todo pasa se pone `verified_at` con la fecha y se vacía `por_comprobar`. **Sin `verified_at` la ficha se carga como no verificada**: no sale en Google ni en "Recomendados" y lleva un aviso.
3. **Revisar con el script**, desde `web-admin/`: `node scripts/revisar_fichas.mjs ../data/fichas/<categoria>/<lote>.json`. Con `SUPABASE_URL` y `SUPABASE_ANON_KEY` también compara con la base. Revisa:
   - campos obligatorios llenos (en una ficha sin `verified_at` lo que falta es aviso; en una verificada, error);
   - coordenadas dentro de la región;
   - fotos solo de Commons o del sitio, con autor, licencia y fuente;
   - enlaces: plataforma permitida para la categoría (Booking solo en hoteles), dominio correcto y sin parámetros; abre cada uno y marca error si da 404 o redirige a una búsqueda o a la portada. Si la plataforma bloquea al script (Booking, Expedia, Civitatis y Viator suelen responder 403, 406 o 429), sale como aviso: para eso está el paso 2;
   - etiquetas del vocabulario (sección 7);
   - sin "Vallarta" a secas ni precios en las descripciones;
   - sin duplicados por slug ni por nombre, ni contra la base: si el lugar ya existe con otro slug, hay que usar ese.
4. **Cargar** con `node scripts/cargar_fichas.mjs <lote>.json` (muestra lo que haría) y después con `--aplicar`. Usa la llave `service_role`, que se lee del VPS sin mostrarla (ver el encabezado del script). Hace un *upsert* por `slug`: si la ficha ya existe, la actualiza sin tocar su `ref_code`, su calificación ni `is_open`/`is_featured`/`is_premium`. Baja las fotos de Commons (miniatura de su API), las deja en JPG de 1600 px como máximo, las sube al bucket `listings` (`fichas/<ref_code>/`) y llena `photo_credits`. Agrega o actualiza `listing_links` sin borrar los que se pusieron en el panel. Si alguna ficha tiene errores, no carga nada.
5. **Comprobar en línea** (la web tarda hasta 5 minutos en verlo):
   - la ficha en `/lugar/<slug>` y `/en/place/<slug>`;
   - cada botón `/ir/<slug>/<plataforma>`, que sale con nuestro afiliado y el `ref_code`.
6. **Anotar** el lote en la tabla de avance (sección 11).

Después de la carga inicial, las altas y los cambios del día a día se hacen en el **panel**; el respaldo diario los cubre.

---

## 9. Auditoría de los 122 actuales (antes de sumar)

1. **¿Existe?** Por cada ficha, buscar su sitio o perfil oficial con actividad reciente (2025–2026). Si no aparece o cerró, se borra. Primero van los genéricos: "Whale Watching PV", "Vallarta Car Rental", "Moto Rent PV", "PV Golf Carts & UTV Rentals", "Sport Fishing Charter PV", "Sunset Sailing Cruise PV", "Private Yacht Charter — Marietas", "Luxury Catamaran Snorkel Tour", "Temazcal Ritual & Yoga PV", "Casa de los Sueños Wellness", "Boca Spa & Wellness PV".
2. **Duplicados:**
   - "Marietas Islands Snorkel & Hidden Beach" y "Marietas Islands Snorkeling & Hidden Beach";
   - "Whale Watching PV" y "Whale Watching — Wildlife Connection";
   - "Garza Blanca Spa" contra "Garza Blanca Preserve Resort & Spa": ¿ficha aparte o parte del hotel?
3. ✅ **Calificaciones** copiadas → 0 (7 dic 2026: las 122). **Fotos de Unsplash** (68) → reemplazar (sección 5).
4. **Descripciones:**
   - pasar a `description_es` / `description_en`, reescritas con la sección 6;
   - categorías mal puestas (por ejemplo, bicicletas y carritos de golf en `Car & Moto Rental`).
5. ✅ **Zonas** unificadas a rawValue (7 dic 2026: 54 fichas; "Centro" → `centro`, "Hotel Zone" → `hotelZone`…). Respaldo de la tabla de antes: `/var/backups/vallarta/listings-antes-fichas-20261207.sql` en el VPS.

---

## 10. Candidatos por categoría y zona

**Todos "por verificar"**: son lugares conocidos de la bahía, pero cada uno se confirma (sigue abierto, nombre exacto, página en las plataformas) antes de cargarlo. Los que ya están en la base van en *cursiva*.

### Hoteles (meta 40)

| Zona | Candidatos |
| --- | --- |
| Centro | *Casa Kimberly*, *Hacienda San Ángel*, Hotel Catedral Vallarta, Villa Premiere, Hotel Posada Río Cuale |
| Zona Romántica | *Hotel Encanto*, *Hotel Mousai*, Playa Los Arcos, Almar Resort (LGBT+), Blue Chairs Resort, Hotel Mio Vallarta (LGBT+), Casa Doña Susana |
| Sur (Conchas Chinas, Mismaloya) | *Garza Blanca Preserve*, Hyatt Ziva Puerto Vallarta, Grand Miramar, Dreams Vallarta Bay, Barceló Puerto Vallarta |
| Zona Hotelera | *Hilton Vallarta Riviera*, Sheraton Buganvilias, Fiesta Americana Puerto Vallarta, Plaza Pelícanos, Sunset Plaza |
| Marina Vallarta | Westin Resort & Spa, CasaMagna Marriott, Casa Velas, Velas Vallarta, Grand Park Royal |
| Nuevo Vallarta | Grand Velas Riviera Nayarit, Vidanta (Grand Luxxe, Grand Bliss, Grand Mayan), Riu Palace Pacífico, Hard Rock Hotel Vallarta, Paradise Village, Marival Distinct, Villa del Palmar Flamingos |
| Bucerías y La Cruz | Royal Decameron Bucerías, Marival Armony |
| Punta de Mita | *W Punta de Mita*, Four Seasons Punta Mita, St. Regis Punta Mita, Conrad Punta de Mita, Susurros del Corazón, Iberostar Selection Playa Mita, Imanta |
| Sayulita y San Pancho | Haramara Retreat, Hotel Playa Escondida, Hotel Cielo Rojo (San Pancho) |
| Solo en lancha | Verana (Yelapa), Xinalani Retreat (Quimixto) |
| Sierra | Hacienda Jalisco (San Sebastián del Oeste) |

### Tours y actividades (meta 40)

Cada ficha es **una experiencia** (no la plataforma), con su operador y sus enlaces a Civitatis, GetYourGuide y Viator. Sale de los catálogos de las tres. Se cruzan para ver cuál tiene la misma experiencia y se ponen todas las que la tengan.

- **Islas Marietas:** catamarán desde Marina, lancha desde Punta de Mita, Playa Escondida con permiso.
- **En barco por la costa sur:**
  - Yelapa y Majahuitas;
  - Las Caletas (día; Vallarta Adventures, Viator);
  - Ritmos de la Noche (cena-show; Viator);
  - snorkel en Los Arcos;
  - paddle en Los Arcos;
  - bautismo de buceo.
- **Ballenas** (diciembre a marzo): crucero; avistamiento con biólogo.
- **Aventura:** Canopy River, Los Veranos Canopy, tirolesas en la selva, cuatrimotos en la Sierra Madre, cabalgata y kayak en el río Puerta.
- **Pueblos:** San Sebastián del Oeste (de día), Sayulita y San Pancho.
- **Comida:** tour de tacos de noche, tour gastronómico a pie, degustación de tequila, tour con destilería.
- **Cultura y naturaleza:**
  - visita guiada del centro;
  - Jardín Botánico (tour y visita por cuenta propia);
  - El Edén (sitio de rodaje de *Depredador*);
  - Zoológico de Vallarta.
- **Para niños:** Aquaventuras Park, mariposario.
- **Surf:** clases en Sayulita y Punta de Mita.

### Yates y lanchas (meta 15)

Barco pirata Marigalante, catamaranes de Vallarta Adventures, yates privados por hora (GetYourGuide, Viator), pesca deportiva desde Marina Vallarta, velero al atardecer. Operadores sin plataforma: con WhatsApp.

### Playas (meta 25, una ficha por playa)

- **Puerto Vallarta:** Los Muertos, Olas Altas, Camarones, Playa de Oro, Conchas Chinas, Palmares, Las Gemelas, Mismaloya, Boca de Tomatlán, Colomitos.
- **Solo en lancha:** Las Ánimas, Quimixto, Majahuitas, Yelapa, Playa del Amor (Marietas).
- **Nayarit:** Nuevo Vallarta, Bucerías, La Manzanilla (La Cruz), Destiladeras, El Anclote, Sayulita, San Pancho, Lo de Marcos, Rincón de Guayabitos.

Fotos de Wikimedia (varias ya están en el sitio).

### Restaurantes (meta 60: hoy 64, ver la auditoría del 8 dic 2026)

Clásicos que faltan: La Leche, El Arrayán, Pancho's Takos, Joe Jack's Fish Shack, Marisma Fish Taco, Mariscos Tino's, Fredy's Tucan, Coco's Kitchen, El Barracuda. Más restaurantes en Bucerías, La Cruz, Sayulita y San Pancho, porque hoy casi todo es de Puerto Vallarta.

### Spas (meta 15)

Spas de los hoteles grandes (Garza Blanca, Grand Velas, Four Seasons, St. Regis), Xinalani (retiro), temazcales con reserva en GetYourGuide o Viator.

### Compras (meta 15)

Mercado Municipal del Río Cuale, Mercado de Artesanías de la Isla del Río Cuale, Old Town Farmers Market (sábados), galerías de arte huichol (Colectika, Peyote People), La Isla Puerto Vallarta y Galerías Vallarta (plazas), mercado de Sayulita.

### Renta de autos (meta 8)

Las arrendadoras del aeropuerto (con el enlace de Discover Cars a PVR cuando se apruebe), una o dos locales verificadas, carritos de golf en Sayulita y Punta de Mita (como `Car & Moto Rental`, con etiqueta).

---

## 11. Orden de trabajo y avance

**Prioridad:** lo que paga primero (hoteles y tours), después lo que trae visitas de Google (playas), después lo que vendemos como ficha pagada (restaurantes y bares).

| # | Paso | Estado |
| --- | --- | --- |
| 0 | Cambios a la base y al código (sección 3) | ✅ base (7 dic) · código listo, falta publicar web y panel |
| 1 | Scripts `revisar_fichas.mjs` y `cargar_fichas.mjs` | ✅ 7 dic (reglas compartidas en `fichas-lib.mjs`) |
| 2 | Auditoría de los 122 (sección 9) | 🔄 zonas y calificaciones hechas; las 43 que no son restaurantes ni bares, auditadas (`data/fichas/auditoria/2026-12-07-no-restaurantes.md`): 21 se quedan, 5 se borran, 15 se reemplazan, 1 se fusiona y 1 cambia de categoría |
| 3 | Hoteles, lote 1: Zona Romántica, Centro y Sur (~15) | ✅ 7 dic: 14 cargados y verificados (Booking, Expedia y Hoteles.com en los 14) |
| 4 | Tours, lote 1: Marietas, costa sur, ballenas (~15) | ✅ 7 dic: 13 cargados y verificados |
| 5 | Hoteles, lote 2: Marina, Zona Hotelera, Nuevo Vallarta (~15) | ✅ 7 dic: 27 cargados y verificados (2a: 14; 2b: 13) |
| 6 | Tours, lote 2: aventura, comida, cultura (~15) | ✅ 7 dic: 19 cargados (18 verificados; el zoológico sin verificar) |
| 7 | Playas (25) | ✅ 7 dic: 25 cargadas y verificadas |
| 8 | Hoteles, lote 3: Punta de Mita, Sayulita, solo en lancha, sierra (~10) | ✅ 7 dic: 17 cargados y verificados |
| 9 | Yates, spas, compras, autos | ✅ 7 dic: 34 cargados (28 verificados, 6 sin verificar); 5 en `pendientes.json` |
| 10 | Restaurantes: auditoría + 17 nuevos | ✅ 8 dic: auditados los 79 restaurantes y bares (`data/fichas/auditoria/2026-12-08-restaurantes-y-bares.md`); cargados 49 restaurantes (38 verificados; 18 nuevos) y 14 bares (13 verificados); cerradas 33 fichas. Esa misma noche: 15 restaurantes (`restaurantes/lote-03-nuevos.json`) y 17 bares (`bares/lote-02-nuevos.json`) más. Meta de restaurantes cumplida |
| 11 | Pedir fotos a los negocios (plantilla de correo o WhatsApp) para reemplazar los respaldos | ⬜ |

Cada lote se puede investigar con agentes en paralelo (uno por zona o categoría). Su resultado es el JSON del paso 1 de la sección 8, con fuentes y `verified_at: null`; después se corrobora en el navegador (paso 2) y se revisa con el script antes de cargar.

### Registro de lotes

| Fecha | Lote | Fichas | Con enlace de afiliado | Notas |
| --- | --- | --- | --- | --- |
| 7 dic 2026 | Tours lote 1 (`tours/lote-01-marietas-costa-sur-ballenas.json`) | 13 (2 actualizadas, 11 nuevas: VM-T011 a T021) | 12 (Civitatis 9, Viator 5, GetYourGuide 1) | Viator le cambió el código al tour de Marietas de Vallarta Adventures (`2736SEA` → `2736SEA_WILD`). Operadores que solo eran deducciones, quitados. Cerradas (`is_open = false`) las genéricas que reemplazan: T003, T010, Y005 |
| 7 dic 2026 | Hoteles lote 1 (`hoteles/lote-01-centro-zona-romantica-sur.json`) | 14 (4 actualizadas, 10 nuevas: VM-H008 a H017) | 14 con Booking, Expedia y Hoteles.com | Inventario en `../web/booking-inventario.md`. Fuera: Hotel Encanto (no existe; H005 cerrada), Posada Río Cuale (demolido), Catedral Vallarta (sin confirmar). Garza Blanca Spa (S001) cerrada: va dentro del hotel. 3 fotos quitadas por no mostrar el hotel |
| 7 dic 2026 | Hoteles lotes 2a, 2b y 3 | 44 (41 nuevas: VM-H018 a H058; actualizadas Hilton H004, W H001 y Xinalani S002, que pasa a hoteles) | 40 con Booking, 30 con Expedia, 27 con Hoteles.com | Booking corroborado en el navegador (datos estructurados) para los 40. Corregidos: el slug de Booking del Westin; Delta sin Booking (apareció en el navegador). Imanta no está en Booking. Coordenadas de Booking o Expedia donde OSM no las tenía. Teléfonos que el sitio no publica, quitados |
| 7 dic 2026 | Tours lote 2 (`tours/lote-02-aventura-comida-cultura.json`) | 19 (actualizadas T002 River Park y T006 mariposario; nuevas T022 a T038) | 13 Civitatis, 4 Viator | Suppliers de Viator: Vallarta Adventures, Vallarta Food Tours, Mariposario Jardín Mágico. GetYourGuide de tacos quitado (otro operador). Zoológico sin verificar (su sitio no carga). Cerradas T004, T007, T008 y A005 |
| 7 dic 2026 | Playas (`playas/lote-01-playas.json`) | 25 (6 actualizadas, 19 nuevas: VM-P007 a P025) | — | Fotos revisadas a ojo en el navegador. "Tiene Bandera Azul" pasó a "ha tenido" (no se confirmó la de esta temporada). `playa-punta-mita` ahora es Playa El Anclote |
| 7 dic 2026 | Yates, spas, compras y autos (`*/lote-01.json`) | 34 (28 verificadas) | 3 Civitatis | Marigalante confirmado: se hundió el 10 oct 2025 y opera el Marigalante II. Sin verificar: Terra Noble, spa del Sheraton, Yoga Vallarta, Olas Altas Farmers' Market, Colectika y Gecko. Fuera (`pendientes.json`): dos de solo Airbnb, Sayulita Yoga Center, La Isla y Art & Market. Cerradas 10 genéricas (Y001, Y002, Y004, S003–S005, A001, A002, A004, C003) |
| 8 dic 2026 | Restaurantes y bares (`restaurantes/lote-01-auditoria.json`, `restaurantes/lote-02-nuevos.json`, `bares/lote-01-auditoria.json`) | 63 (45 actualizadas, 18 nuevas: VM-R044 a R061); 51 verificadas | — (ninguno vende su propia experiencia en plataformas) | Contacto de la base casi todo inventado: se sacó de nuevo de su Instagram, Facebook o sitio, comprobados en el navegador. Fredy's Tucán y Coco's Kitchen pasan a restaurantes. 12 sin verificar por coordenadas (no están en OSM) y Paco's Ranch y Marisma por no tener canal oficial. Cerradas 33: inventadas, cerradas (Mark's, Incanto, Vista Grill), duplicadas (La Palapa, Mandala, Blue Chairs, The Top), restaurantes de hotel sin marca propia (Sheraton, Playa Los Arcos, Marriott) y L'Angolo (solo a domicilio). Pendientes: De Cántaro y Tino's Pitillal (cerrados temporalmente), Salud Super Food (sin local confirmado) y Antropology. Respaldo de las cerradas: `/var/backups/vallarta/listings-cerradas-restaurantes-bares-20261208.json` |
| 8 dic 2026 (noche) | Restaurantes y bares nuevos (`restaurantes/lote-03-nuevos.json`, `bares/lote-02-nuevos.json`) | 32 nuevas (VM-R062 a R076, VM-B037 a B053); 17 verificadas | — | Investigadas por agentes y comprobadas en el navegador (Instagram y Facebook con sesión: perfil, dirección y fecha de la última publicación; Google solo para ver si sale cerrado). Casi todas las que según la investigación "no tenían canal oficial" sí lo tenían (Pancake House, Cisneros, El Carboncito, Mr. & Mrs. Fish, Tacos Junior, Industry, Mr. Flamingo, Garbo). 15 sin verificar, casi todas solo por coordenadas. Fuera: Strana (quejas de discriminación en la puerta, falta decidir), el grupo Mandala sin publicaciones fechadas (La Vaquita, Rakata, La Santa, Chicabal) y otros sin actividad de 2026 (`*/pendientes.json`) |
| 9 dic 2026 | Bares nuevos (`bares/lote-03-nuevos.json`) | 11 nuevas (VM-B055 a B065); 9 verificadas | — | Investigadas por agentes y comprobadas en el navegador (Instagram y Facebook con sesión; fecha de cada publicación de Instagram sacada de su código). Las tres del grupo Mandala salen de pendientes. Ajustes por lo visto en las redes: sin billar en YoYo Mo's, sin terraza nueva en The Corner Bar, Roxy con "más de 20 años" de rock (su Facebook), El Soñador sin la etiqueta `lgbt+` (es gay-friendly, no bar gay). Sin verificar por coordenadas: Rakata y Bar Frida. A pendientes: Chicabal (sin publicar desde abril), Act2PV y El Faro (por tipo) |
| 9 dic 2026 | Act2PV y El Faro (`tours/lote-03-act2pv.json`, `restaurantes/lote-04-el-faro.json`) | 2 nuevas (VM-T039, VM-R077); 1 verificada | — | Salen de `bares/pendientes.json` por decisión del dueño: Act2PV como actividad (teatro y cabaret, etiqueta `cultura`), El Faro como restaurante. El Faro sin coordenadas ni Instagram |
| 9 dic 2026 | Tours y yates nuevos (`tours/lote-05-nuevos.json`, `yates/lote-02-nuevos.json`) | 14 (13 nuevas: VM-T040 a T047, VM-Y015 a Y019; actualizada VM-T005, Eco Explorer); 11 verificadas | Viator 11, GetYourGuide 3, Civitatis 1 | Investigadas por agentes y comprobadas en el navegador (operador en cada plataforma, reseñas de 2026). Nuevos: Finca 18 (tequila), clase de cocina de Gaby's, caminata de Boca de Tomatlán (Vallarta Nature Trips), tortugas y aves de Ecotours, Marietas desde Punta de Mita (Grimar), RZR (Dirty Monkey), crucero gay al atardecer (Vallarta Yacht Rentals, compartido: tours); yates privados de Vallarta Yacht Rentals y Chica Locca y pesca de Martin's, Punta Mita Fishing y Fishing Punta Mita. Quitados por no existir ya: GetYourGuide t469323 (Chica Locca) y t485390 (tortugas). Expedia de actividades solo en notas (el revisor no lo acepta fuera de hoteles y autos). Sin verificar por coordenadas: Finca 18, Grimar y Dirty Monkey. Pendientes: La Vida Bella y la salida privada de Grimar (sin reseñas de 2026), PV Hook Up, Punta Mita Charters, Punta Mita Expeditions, Ocean Experiences, el tour de bares gay (Viator ya no lo vende) y Hacienda Doña Engracia (sin plataforma) |
| 9 dic 2026 (noche) | Compras, spas y dos tours (`compras/lote-02-nuevos.json`, `spas/lote-02-nuevos.json`, `tours/lote-06-chocomuseo.json`, `tours/lote-07-aguas-termales.json`) | 11 nuevas (VM-C013 a C017, VM-S012 a S015, VM-T048 y T049); 4 verificadas | Viator 2 | Compras: Tierra Huichol, galerías Sergio Bustamante, Corsica, Omar Alonso y de Ollas (casi todas sin verificar: OSM no tiene sus números). ChocoMuseo y las aguas termales con masaje van en tours: lo que se reserva es el taller y la excursión, en Viator (el revisor no acepta plataformas en Shopping). Spas: Nirvanna (temazcal, Sayulita), Vita Spa, Sayulita Sports Massage y BOA; no hay temazcales de Puerto Vallarta en Viator ni GetYourGuide y ningún spa de hotel dice en su sitio que reciba a no huéspedes (solo ResortPass). Verificados también Olas Altas Farmers Market (Facebook activo) y la actividad 2026 de Terra Noble y Yoga Vallarta. Pendientes en `spas/pendientes.json` y `compras/pendientes.json` |
| 9 dic 2026 (noche) | Spas de hotel y decisiones (`spas/lote-03-hoteles-y-mas.json`, `compras/lote-03-plaza-caracol.json`) | 8 nuevas (VM-S016 a S022, VM-C018); 5 verificadas | — | Spas de hotel con pase para visitantes en ResortPass (ABJA, VitaMar, Ohtli, La Joya Sayulita, St. Regis), Nayarit Wild, Acqua Spa for Men y Plaza Caracol, por decisión del dueño. Vocabulario de etiquetas de spas agregado al revisor (`fichas-lib.mjs`) y aplicado a los 6 spas viejos |
| 10 dic 2026 | Yates nuevos (`yates/lote-03-nuevos.json`) | 5 nuevas (VM-Y020 a Y024); 5 verificadas | Viator 1 (Estigo) | Investigadas por agentes (costa de Jalisco y Riviera Nayarit) y comprobadas en el navegador: Fishing Rebels y Calypso (pesca, Los Peines), barcos privados de Estigo Tours (muelle de Los Muertos; Viator d630-22116P14), Nuevo Vallarta Fishing (marina Paradise Village) y Fishing Sayulita (capitán Regis). Las de pesca solo están en FishingBooker, que no es afiliado: la actividad de 2026 salió de sus reseñas fechadas y de Instagram. A Estigo se le quitó "de dueños gay" (ni su sitio ni su Instagram lo dicen). Meta de yates cumplida. A pendientes: Golondrina 2 (Boca de Tomatlán), Catamarán Michele, Float Boat Adventure (Viator 320389, sin canal propio), Brother's Boat y Rock Star Sailor (sin actividad de 2026). Ideas sin investigar a fondo: The Yacht Experiences (Viator 160562), Danisha Sport Fishing y Arnulfo's PV Tours (sin canal propio encontrado) |
| 17 dic 2026 | Coordenadas de las sin verificar (`bares/lote-02`, `restaurantes/lote-01` a `04`, `spas/lote-03`) | 10 actualizadas; 9 pasan a verificadas: El Torito, La Casa by Thierry Blouet, Luna Luna, Acqua (sitio Wix o Fresha del negocio), Campomar, La Madalena, La Terrazza di Roma, Tino's La Laguna y Punta Mercedes (OpenTable). El Faro gana coordenadas pero sigue sin verificar (teléfono y nombre nuevo) | — | Cada punto comprobado con OSM (cae en la calle de su dirección). El Torito activo en Instagram (29 nov 2026); La Madalena sin publicar en Facebook desde 2020, pero con reseñas de OpenTable de diciembre de 2026. Descartados: Nayarit Wild (su sitio solo dice "San Pancho"), los tres tours de Viator (punto de Google), Terra Noble (Fresha automático) y los sitios que solo enlazan un pin de Google (Rakata, Punta Mercedes, Juan Tiburón, ICÚ, Vita). **Totales: 296 abiertas, 255 verificadas** |
| 23 dic 2026 | Recorridos y shows (`tours/lote-08-recorridos-y-shows.json`) | 4 nuevas (VM-T050 a T053), verificadas: autobús turístico, tour panorámico, crucero por la bahía y LUDÕ. Pierden la verificación VM-Y013 y VM-Y014: su único enlace no tiene fechas | Civitatis 4, GetYourGuide 2, Viator 2 | Civitatis no nombra al operador del panorámico ni del crucero. El sitio de Vallartour no responde |

---

## 12. Decisiones del dueño

**7 dic 2026** (sobre la auditoría):
- [x] Las fichas genéricas se **reemplazan** por un negocio real del mismo tipo cuando lo hay (la genérica se borra al cargar la real).
- [x] Los spas de hotel van **dentro de la ficha del hotel** (etiqueta `con spa`), salvo los que reciben a gente que no se hospeda ahí.
- [x] Zona nueva **`sierra`** para lo que está tierra adentro sin pueblo propio (Canopy River, ranchos, el mariposario).
- [x] Vallarta Adventures por Viator está bien.
- [x] Supermercados y farmacias no van como ficha: van en una guía de "Planea".
- [x] "Playa Punta Mita" se renombra a "Playa El Anclote" con el mismo slug; Xinalani pasa a hoteles (zona `quimixto`) con su mismo slug.

Pendientes:

- [ ] **Fichas que solo se venden en Airbnb** (temazcal, centro holístico de Yelapa): ¿se publican sin afiliado? Están en `spas/pendientes.json`.
- [x] **Tours compartidos que estaban en `Yacht Rentals`**: decidido el 9 dic 2026: van en `Activities` según lo que son, como los agrupan Viator, GetYourGuide y Civitatis (paseos en barco). En `Yacht Rentals` solo queda lo que se renta completo (yate, velero o lancha privados) y la pesca deportiva. Se movieron Marigalante (VM-Y003), el velero al atardecer de Vallarta Adventures (Y007), Diana Boat Tours (Y011), el velero compartido (Y013) y el catamarán a Los Arcos, Las Ánimas y Quimixto (Y014) a `tours/lote-04-paseos-en-barco.json`; conservan su slug y su `ref_code`.

- [ ] **¿Se usan las fotos de la API de Viator** en las fichas de tours? Hay que leer sus términos de socio antes; GetYourGuide y Civitatis piden su propia API o widget.
- [ ] **¿Se pide permiso de fotos a los hoteles y restaurantes** desde ya? Conviene un correo `@puertovallartamagico.com` (ver SMTP en `../infra/backend-vps.md`).
**8 dic 2026:**
- [x] **Restaurantes y bares se cargan ya**, con WhatsApp y `ref_code`, para venderles la ficha destacada después. Se empieza por la auditoría de los 79 que hay (43 restaurantes y 36 bares).
- [x] Si un restaurante o bar tiene su propia experiencia en una plataforma con la que tenemos afiliado (Civitatis, GetYourGuide, Viator, Expedia: una clase de cocina en el lugar, la cena-show, el show del cabaret), se le pone el enlace. **Booking nunca** (solo hoteles; prohíbe el alcohol).
- [x] Los **restaurantes y bares de hotel** sin sitio ni redes propias van dentro de la ficha del hotel (como los spas). Los que tienen marca y público propios se quedan con su ficha (Mar y Vino, Noroc, iK, La Cappella, Karuma, The Top, el club de playa de Blue Chairs). *Decidido en la auditoría; revisable.*
- [x] Etiquetas nuevas: `italiana`, `española`, `asiática`, `cortes` (restaurantes) y `drag`, `para bailar` (bares).

Pendientes del 9 dic 2026:

- [x] **Spas de hotel por ResortPass**: decidido el 9 dic 2026: **entran como ficha aparte** los que ResortPass vende a visitantes (comprobado en el navegador): ABJA (Casa Velas), VitaMar (Hyatt Ziva), Ohtli (Marriott), La Joya Sayulita y The St. Regis Spa. Sin Booking (solo hoteles). Se quedan fuera, sin ninguna fuente de que reciban visitantes: SE Spa de Grand Velas (ResortPass solo vende alberca), Apuane (Four Seasons), Spa Imagine (Garza Blanca) y Brio (Vidanta, solo sus huéspedes).
- [x] **Nayarit Wild** y **Acqua Spa for Men**: entran (9 dic 2026). La ficha de Nayarit Wild habla solo del temazcal y los retiros; la de Acqua dice que es solo para hombres y adultos, con servicios sin ropa.
- [x] **Plaza Caracol**: entra en compras (9 dic 2026), VM-C018.

Pendientes del 8 dic 2026:

- [x] **Antropology** (club de striptease masculino): **no va en la guía** (decidido el 8 dic 2026). Sigue en `bares/pendientes.json` y cerrada en la base.
- [x] **Banderas `is_premium` / `is_featured`** del script viejo: **quitadas** el 8 dic 2026 en los 27 restaurantes y bares que las tenían (nadie ha pagado). Las de hoteles, playas, tours y yates se quedan como selección editorial de la portada y de la app hasta que haya fichas pagadas.
- [x] **Reponer bares y llegar a 60 restaurantes** (8 dic, noche): 64 restaurantes y 31 bares abiertos.
- [x] **Strana** (antro, Zona Hotelera): **entra** (decidido el 8 dic 2026) aunque en su Facebook hay quejas de discriminación en la puerta. VM-B054, sin verificar por coordenadas.
- [x] **Más bares** (9 dic 2026): cargados 11 (`bares/lote-03-nuevos.json`, VM-B055 a B065; 9 verificados): La Vaquita, Rakata y La Santa (el grupo Mandala sí publica en Instagram cada semana), La Cantina Margarita, The Corner Bar, El Soñador, Roxy Rock House, Monzón Brewing y Bar Frida (Zona Romántica), Bar Miramar (Sayulita) y YoYo Mo's (Bucerías). **Hoy 43 bares.** Chicabal sigue fuera (su Instagram no publica desde el 7 abr 2026).
- [x] **Act2PV y El Faro (Marina Vallarta)**: decidido el 9 dic 2026: **Act2PV entra en `Activities`** (VM-T039, `tours/lote-03-act2pv.json`, verificada) y **El Faro en `Restaurants`** (VM-R077, `restaurantes/lote-04-el-faro.json`, sin verificar: el faro no está en OSM y su Instagram ya no existe; desde el 27 oct 2026 su Facebook usa la marca "36"). Las dos sin foto: el sitio de Act2PV solo tiene carteles y la foto de portada de El Faro no se pudo bajar de Facebook.
- [ ] **Fotos de los negocios** (8 dic 2026): 76 fichas ganaron la foto de su sitio oficial (`*/fotos/*-negocio.*`). Quedan ~74 sin foto propia (usan la del destino): las de solo Instagram o Facebook (el navegador no deja sacar las imágenes de Instagram), las de marriott.com y de varios bares cuyo dominio el navegador tiene bloqueado, las que solo publican logotipos o fotos con gente, las arrendadoras de autos (sus fotos son de catálogo) y 13 sin ningún canal. Se completan a mano desde el panel o al pedirles fotos. **9 dic 2026:** 8 de los 11 bares nuevos ya tienen foto: 5 fotos de Wikimedia Commons (La Cantina Margarita, The Corner Bar, Monzón y La Vaquita tienen categoría ahí) y 5 de su propio sitio (The Corner Bar, El Soñador, Bar Frida, La Santa y Rakata). Sin foto: Roxy (las de su sitio tienen gente de frente y logotipos encima), Bar Miramar y YoYo Mo's (solo tienen Facebook). **9 dic 2026 (noche):** pasada por las fichas sin foto: 7 más de Wikimedia Commons (Act2PV, Galería Dante, Olas Altas Farmers Market con el kiosco del parque Lázaro Cárdenas, Quimixto, Destiladeras, Aquaventuras y el catamarán a Los Arcos) y la del spa de La Joya Sayulita de su sitio. Quedan 105 sin foto propia (bares 19, compras 6, hoteles 10, playas 5, renta-de-autos 8, restaurantes 29, spas 13, tours 10, yates 5). Por qué: Commons no tiene fotos de esos negocios (se buscó cada nombre); los sitios de Marriott, Hyatt, Vallarta Yacht Rentals y roxyrockhouse.com bloquean las descargas; muchos solo publican en Instagram (el navegador no deja sacar sus imágenes) o solo tienen fotos con gente de frente, logotipos o anuncios; las arrendadoras de autos usan fotos de catálogo. Se completan pidiéndolas al negocio (paso 11) o desde el panel. **10 dic 2026:** los 5 yates nuevos entraron sin foto (sus fotos están en Instagram o en FishingBooker): 110 sin foto propia, 10 de ellas yates. **17 dic 2026:** 35 fichas más con foto propia; **quedan 75 sin foto**. (1) Wikimedia Commons buscando por cercanía a las coordenadas de cada ficha y por categoría, no solo por nombre: Café San Ángel (2), Galería Omar Alonso, el mercado de la Isla del Río Cuale y los spas de Casa Velas y Hyatt Ziva (foto del hotel donde está el spa). (2) Sitios oficiales bajados con script y revisados a ojo en hojas de contacto: 22 (Mandala, Art Vallarta, Villa Varadero, Haramara, Playa Escondida, Mita Carts, Le Kliff, La Casa by Thierry Blouet, La Leche, La Peska, Tuna Blanca, Metamorfosis, Hamam, Ohtli y St. Regis (hotel del spa), Nayarit Wild, Vallarta Yacht Rentals (yate y crucero), Master Baiters, Punta Mita Fishing, Nuevo Vallarta Fishing y Fishing Sayulita), con recortes donde había marca de agua, retrato o título. (3) Captura en el navegador cuando el sitio bloquea las descargas: Sheraton, Marriott, W, Hilton y Conrad. (4) Instagram: la extensión del navegador no deja sacar la dirección de las imágenes (es un bloqueo de seguridad, no se rodea), así que se guarda una captura de la publicación: Pepe's Tacos, Serrano's y Mesón Ibérico. Pie in the Sky, Tacos Junior y McCarthy's solo publican diseños con texto. Lo que queda: cuentas que solo publican gráficos o fotos con gente, arrendadoras con fotos de catálogo, Delta (solo video), playas sin foto en Commons y negocios sin sitio ni Instagram útil.
- [ ] **Coordenadas de las fichas sin verificar**: las 12 del 8 dic (La Madalena, Serrano's, Mesón Ibérico, Juan Tiburón, Campomar, La Cappella, Pie in the Sky, La Casa by Thierry Blouet, Tacos on the Street, El Itacate, Marisma; Paco's Ranch ya tiene punto pero no canal oficial). Se intentó el 8 dic: OpenStreetMap solo tiene la calle, no el número, y Facebook no publica el punto (La Madalena solo da teléfono y correo). Juan Tiburón enlaza un pin de Google en su sitio: no se usa (es dato de Google). Se resuelven al pedirles fotos (paso 11: pedir también la ubicación) o con alguien en el lugar. Se suman las 15 de los lotes nuevos del 8 dic en la noche: ICÚ, El Carboncito, La Terrazza di Roma, Tino's La Laguna, Punta Mercedes, Sandrina's, Luna Luna, Tacos Junior, Mr. & Mrs. Fish, Industry, El Torito, Vallarta Beer Garden, Barchelata, La Crú y La Baba del Diablo (esta por la dirección). Se suman 2 del 9 dic: Rakata (su página solo trae un mapa de Google) y Bar Frida (OSM no tiene Madero 418). **17 dic 2026:** 9 resueltas con la ubicación que el negocio publica en su sitio o en OpenTable/Fresha (registro de lotes) y El Faro con punto pero sin verificar por otras razones. **Quedan 31 sin verificar**, 30 de ellas solo por coordenadas: ya no hay fuente válida en línea, así que esperan al paso 11 (pedírselas al negocio) o a alguien en el lugar.
