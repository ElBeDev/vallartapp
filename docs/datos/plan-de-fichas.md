# Plan de fichas: llenar la guía con lugares reales que paguen

Fecha: 7 de diciembre de 2026. Cómo llenar la base con hoteles, tours, restaurantes, playas, yates, spas, tiendas y autos: qué lleva cada ficha, de dónde sale cada dato, qué enlace de afiliado lleva cada una, en qué orden y cómo se carga sin volver a perder nada.

**Se actualiza** cada vez que se carga un lote (tabla de avance, sección 11) o se decide algo.

Relacionados: [`../web/plan-afiliados.md`](../web/plan-afiliados.md) (programas y plantillas), [`../infra/backend-vps.md`](../infra/backend-vps.md) (la base), [`../PROYECTO.md`](../PROYECTO.md).

---

## 1. Dónde estamos

| Categoría (base) | En la web | Hoy | Meta (fase 1) | Paga comisión por |
| --- | --- | --- | --- | --- |
| `Hotels` | Hoteles | 7 | **40** | Booking (CJ), Expedia, Hoteles.com, Vrbo |
| `Activities` | Tours y actividades | 10 | **40** | Civitatis, GetYourGuide, Viator |
| `Yacht Rentals` | Yates y lanchas | 5 | **15** | GetYourGuide, Viator, Civitatis |
| `Beaches` | Playas | 6 | **25** | No paga directo: lleva a tours y hoteles de su zona |
| `Restaurants` | Restaurantes | 43 | **60** | No hay afiliado: fichas pagadas y WhatsApp (plan de la web, fase 2) |
| `Bars & Nightlife` | Bares | 36 | **36** (revisar) | Igual que restaurantes. **Nunca Booking** |
| `Spas & Wellness` | Spas | 5 | **15** | GetYourGuide y Viator (temazcal, masajes); hoteles con spa por Booking |
| `Shopping` | Compras | 5 | **15** | No paga directo |
| `Car & Moto Rental` | Renta de autos | 5 | **8** | Discover Cars (pendiente en CJ), Expedia autos |
| **Total** | | **122** | **~255** | |

Los 122 de hoy salen de los scripts del repo (ver `../infra/backend-vps.md`). **Hay que auditarlos antes de sumar** (sección 9):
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
| Zona (`neighborhood`) | Sí | La del destino al que pertenece (`centro`, `zonaRomantica`, `hotelZone`, `marina`, `nuevaVallarta`, `bucerias`, `lacruz`, `puntaMita`, `sayulita`, `sanPancho`, `yelapa`, `mismaloya`…). `web/lib/data.ts` lo lleva al destino |
| Dirección | Sí (salvo playas y tours sin local) | La del sitio oficial o su perfil oficial |
| Coordenadas | Sí | De **OpenStreetMap** o del sitio oficial. **Nunca copiadas de Google Maps** (sus términos lo prohíben). Deben caer dentro de la bahía (lat 20.2–21.1, lng −105.6 a −104.8) |
| Descripción ES | Sí | **Escrita por nosotros**, 2–4 frases (300–600 caracteres): qué es, qué lo hace especial, para quién. Sin copiar del negocio ni de las plataformas. Sin precios ni horarios exactos |
| Descripción EN | Sí | La misma, en inglés natural (no traducción palabra por palabra) |
| Fotos | Sí, mínimo 1 | Ver sección 5. Cada foto con su crédito y licencia |
| Precio (`price_range`) | Sí | 0 gratis … 4 lujo. Por lo que cuesta de verdad, no por la fama |
| Teléfono / WhatsApp | Si lo publica el negocio | Formato `+52 322 …` |
| Sitio web, Instagram | Si existen | Los oficiales |
| Horario | Opcional | Solo si está publicado y reciente. Si no, vacío (mejor que equivocado) |
| Etiquetas | 3–6 | En español, minúsculas, del vocabulario de la sección 7 |
| LGBT+ friendly | Sí/No | Solo si el lugar lo dice o es conocido como tal (Zona Romántica) |
| **Enlaces de reserva** | En hoteles y tours, sí | La página exacta del lugar en cada plataforma (sección 4) |
| Fuente y fecha de revisión | Sí | De dónde salió cada dato y cuándo se revisó |
| Calificación | **No se copia** | `rating` y `review_count` salen de **nuestras** reseñas (`recalculate_rating`). Copiar las de Google o TripAdvisor viola sus términos. Las de los 122 actuales se ponen en 0 en la auditoría |

---

## 3. Cambios a la base antes de cargar

Copian lo que ya funciona en Tequis (`place_booking_links`, `ref_code`, `content_verified`). Van como una migración nueva en `supabase/schema/` y al final de `vps-schema.sql`.

| Cambio | Para qué |
| --- | --- |
| Tabla **`listing_links`** (`listing_id`, `platform`, `url`, `checked_at`, `notes`; PK `listing_id + platform`) | La página del lugar en cada plataforma, **sin parámetros de afiliado**: el servidor pone la plantilla al redirigir. Plataformas: `booking`, `expedia`, `hotelscom`, `vrbo`, `civitatis`, `getyourguide`, `viator`, `discovercars` |
| `listings.ref_code` (único, automático) | Código corto por ficha: `VM-H001` hoteles, `VM-T001` tours, `VM-R001` restaurantes… Va en el `sid` de cada clic (`VM-H001_ficha_es`), así los reportes de CJ, Civitatis o Viator dicen **qué ficha vendió**. También va en el mensaje de WhatsApp |
| `listings.slug` (único) | La URL deja de depender del nombre: si un hotel cambia de nombre, su página no se rompe |
| `listings.description_es`, `listings.description_en` | La web muestra la del idioma de la página. `description` se queda como respaldo para la app actual |
| `listings.photo_credits` (`jsonb`: `[{url, author, license, source}]`) | Crédito de cada foto; sale en la ficha y en `/creditos` |
| `listings.content_verified` (bool) y `listings.verified_at` (fecha) | Solo las fichas comprobadas salen en Google y en los bloques "Recomendados". Las demás llevan un aviso |
| `listings.operator` (texto, opcional) | En tours y yates: quién lo opera (por ejemplo "Vallarta Adventures") |

**En el código** (se hace junto con la migración):
- `web/lib/cta.ts`: si la ficha tiene la página en una plataforma, el botón va **directo** a esa página. Si no, se queda la búsqueda de hoy. Orden de botones: hoteles Booking → Expedia → Hoteles.com; tours Civitatis → GetYourGuide → Viator. La regla de Booking no cambia: solo hoteles.
- `/ir/[lugar]/[canal]`: acepta `civitatis`, `getyourguide`, `viator` y `discovercars`, y pone el `ref_code` en el `sid`.
- Panel (`web-admin`): una sección "Enlaces de reserva" en el formulario de la ficha, con un botón "Probar" por enlace.
- App iOS (versión siguiente): los mismos botones, por `https://puertovallartamagico.com/ir/<slug>/<plataforma>?src=app`.

---

## 4. Enlaces de afiliado por categoría

**Regla general:** se guarda la URL limpia de la página del lugar, sin `aid`, `pid`, `partner_id` ni nada de afiliado. Antes de guardarla se comprueba que:

1. **Existe**: responde 200, sin redirigir a una búsqueda ni a la portada.
2. **Es el mismo lugar**: el nombre, la zona o la dirección coinciden.
3. **Se puede reservar**: no dice "no disponible" ni "ya no se ofrece".

| Categoría | Plataformas (en orden) | Cómo encontrar la página | Notas |
| --- | --- | --- | --- |
| Hoteles | **Booking** (`/hotel/mx/<slug>.html`), **Expedia** (`/…​.h<id>.Hotel-Information`), Hoteles.com, Vrbo (casas) | Buscar el nombre en cada plataforma y abrir la ficha del hotel | Booking paga solo si reservan en la misma sesión: el botón de Booking va primero. Expedia cuenta 7 días |
| Tours y actividades | **Civitatis** (`/es/puerto-vallarta/<actividad>/`), **GetYourGuide** (`…-t<id>/`), **Viator** (`/tours/Puerto-Vallarta/…/d630-<código>`) | Catálogos: `civitatis.com/es/puerto-vallarta/`, `getyourguide.com/puerto-vallarta-l265/`, `viator.com/Puerto-Vallarta/d630-ttd` | Civitatis primero (en español, 8 %). Las de **Vallarta Adventures** (Las Caletas, Ritmos de la Noche, Marietas, San Sebastián) están en **Viator** |
| Yates y lanchas | GetYourGuide, Viator, Civitatis | Mismo catálogo, filtro "barcos" o "yates privados" | Los operadores sin plataforma van con su WhatsApp |
| Playas | — | — | La ficha lleva sus tours con `TOURS_BY_DESTINATION` y los hoteles de su zona. **Nunca Booking** si la playa tiene bares de playa como atractivo principal |
| Restaurantes y bares | — | — | Sin afiliado. WhatsApp con el `ref_code` en el mensaje ("los encontré en Vallarta Mágico, VM-R012"), para cobrarles después la ficha destacada. **Nunca Booking** |
| Spas | GetYourGuide, Viator | Buscar "temazcal Puerto Vallarta" o "spa Puerto Vallarta" | Los spas de hotel pueden llevar el Booking **del hotel** |
| Renta de autos | Discover Cars (al aprobarse), Expedia autos | Página del aeropuerto PVR | Las arrendadoras sueltas van sin afiliado. El botón general de autos ya está en `/planea/traslados` |

---

## 5. Fotos

**Orden de preferencia** (se usa la primera que se pueda):

1. **Del propio negocio, con permiso**: kit de prensa, o se las pedimos por correo o WhatsApp a cambio de aparecer. Se guarda el permiso (correo o captura) en la carpeta del lote.
2. **De la plataforma de afiliado cuando sus términos lo permiten**: el contenido de la **API de socios de Viator** (fotos y descripción del producto) se puede mostrar a afiliados. **Confirmar en sus términos antes de usarlo.** GetYourGuide y Civitatis: solo con sus widgets o su API, nunca descargando de la página.
3. **Wikimedia Commons** con licencia libre (CC BY, CC BY-SA, CC0, dominio público), con autor y licencia. Sirve para playas, pueblos, atracciones y hoteles grandes.
4. **Respaldo**: la foto del destino (la del sitio, `puertovallartamagico.com/fotos/…`), que ya tiene crédito en `/creditos`. Es lo que tienen hoy los que no traían foto.

**Prohibido:**
- Fotos de Google Maps, de reseñas de usuarios, de Booking, Expedia o TripAdvisor descargadas a mano.
- Fotos de Instagram sin permiso.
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
- **Restaurantes:** `mariscos`, `tacos`, `mexicana`, `internacional`, `frente al mar`, `desayunos`, `romántico`, `vegetariano`, `económico`, `de autor`
- **Bares:** `azotea`, `en la playa`, `mezcal`, `cerveza artesanal`, `música en vivo`, `antro`, `lgbt+`, `cócteles`
- **Playas:** `para nadar`, `surf`, `snorkel`, `familiar`, `tranquila`, `solo en lancha`, `con servicios`, `atardecer`

---

## 8. Cómo se carga (para no volver a perder nada)

**Lección del 7 dic 2026:** casi todo lo que se capturó directo en Supabase se perdió porque no había copia. Desde ahora **los datos de la carga inicial viven en el repo** y la base se llena desde ahí. Además hay respaldo diario en el VPS.

1. **Investigar** un lote (10–15 fichas de una categoría y zona). Cada dato con su fuente.
2. **Escribir** el lote en `data/fichas/<categoria>/<lote>.json`, con este formato:

```json
{
  "slug": "hotel-mousai-puerto-vallarta",
  "name": "Hotel Mousai Puerto Vallarta",
  "category": "Hotels",
  "neighborhood": "zonaRomantica",
  "address": "…",
  "latitude": 20.0, "longitude": -105.0,
  "description_es": "…", "description_en": "…",
  "price_range": 4,
  "phone": "+52 322 …", "website": "https://…", "instagram": "@…",
  "tags": ["solo adultos", "lujo", "vista a la bahía"],
  "is_lgbt_friendly": false,
  "photos": [{ "file": "mousai-1.jpg", "author": "…", "license": "…", "source": "https://…" }],
  "links": { "booking": "https://www.booking.com/hotel/mx/….html", "expedia": "https://www.expedia.mx/….h123.Hotel-Information" },
  "sources": ["https://… (sitio oficial)", "https://www.openstreetmap.org/…"],
  "verified_at": "2026-12-08"
}
```

3. **Revisar con un script** (`web-admin/scripts/revisar_fichas.mjs`, por hacer) antes de cargar:
   - campos obligatorios llenos;
   - coordenadas dentro de la bahía;
   - fotos que existen y traen crédito;
   - cada enlace de plataforma responde 200 y no redirige a una búsqueda;
   - sin "Vallarta" a secas en las descripciones;
   - sin Booking fuera de hoteles;
   - sin duplicados por nombre ni por slug.
4. **Cargar** con `web-admin/scripts/cargar_fichas.mjs` (por hacer). Hace un *upsert* por `slug`: si la ficha ya existe, la actualiza. Sube las fotos al Storage y llena `listing_links`.
5. **Comprobar en línea:**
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
3. **Calificaciones** copiadas → 0. **Fotos de Unsplash** → reemplazar (sección 5).
4. **Descripciones:**
   - pasar a `description_es` / `description_en`, reescritas con la sección 6;
   - categorías mal puestas (por ejemplo, bicicletas y carritos de golf en `Car & Moto Rental`).
5. **Zonas:** unificar a rawValue (hoy hay "Centro" y "centro", "Marina" y "marina", "Hotel Zone" y "hotelZone").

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

### Restaurantes (meta 60: los 43 auditados + ~17)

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
| 0 | Cambios a la base y al código (sección 3) | ⬜ |
| 1 | Scripts `revisar_fichas.mjs` y `cargar_fichas.mjs` | ⬜ |
| 2 | Auditoría de los 122 (sección 9) | ⬜ |
| 3 | Hoteles, lote 1: Zona Romántica, Centro y Sur (~15) | ⬜ |
| 4 | Tours, lote 1: Marietas, costa sur, ballenas (~15) | ⬜ |
| 5 | Hoteles, lote 2: Marina, Zona Hotelera, Nuevo Vallarta (~15) | ⬜ |
| 6 | Tours, lote 2: aventura, comida, cultura (~15) | ⬜ |
| 7 | Playas (25) | ⬜ |
| 8 | Hoteles, lote 3: Punta de Mita, Sayulita, solo en lancha, sierra (~10) | ⬜ |
| 9 | Yates, spas, compras, autos | ⬜ |
| 10 | Restaurantes: auditoría + 17 nuevos | ⬜ |
| 11 | Pedir fotos a los negocios (plantilla de correo o WhatsApp) para reemplazar los respaldos | ⬜ |

Cada lote se puede investigar con agentes en paralelo (uno por zona o categoría). Su resultado es el JSON del paso 2 de la sección 8, con fuentes, y se revisa antes de cargar.

### Registro de lotes

| Fecha | Lote | Fichas | Con enlace de afiliado | Notas |
| --- | --- | --- | --- | --- |
| | | | | |

---

## 12. Decisiones del dueño

- [ ] **¿Se usan las fotos de la API de Viator** en las fichas de tours? Hay que leer sus términos de socio antes; GetYourGuide y Civitatis piden su propia API o widget.
- [ ] **¿Se pide permiso de fotos a los hoteles y restaurantes** desde ya? Conviene un correo `@puertovallartamagico.com` (ver SMTP en `../infra/backend-vps.md`).
- [ ] **Restaurantes y bares:** ¿se cargan ya con WhatsApp y `ref_code`, para venderles la ficha destacada después, o se espera a tener tráfico?
- [ ] **¿Se borran las fichas genéricas** de la auditoría o se reemplazan por una real del mismo tipo?
