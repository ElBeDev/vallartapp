# Rediseño de la app: que se vea y funcione como la web

Fecha: 10 de diciembre de 2026. Pedido del dueño: que la app tenga el mismo diseño que puertovallartamagico.com ("que se vea que somos lo mismo"), con los mismos lugares, que funcione con la base nueva y sin colores raros ni texto que no se lee (negro sobre negro, blanco sobre blanco).

Relacionados: [`../web/plan-de-la-web.md`](../web/plan-de-la-web.md) (la marca), [`../datos/plan-de-fichas.md`](../datos/plan-de-fichas.md) (las fichas), [`../PROYECTO.md`](../PROYECTO.md), `web/app/globals.css` (la paleta de la web).

---

## 1. Qué está mal hoy

Revisado en el código y en el simulador (iPhone 17 Pro, modo claro y oscuro):

| Problema | Dónde | Por qué pasa |
| --- | --- | --- |
| **Texto azul marino sobre fondo negro** | Detalle del lugar, del evento, listas y hojas en modo oscuro | La app no fija el modo claro: las pantallas sin fondo propio toman el negro del sistema y el texto sigue fijo en `deepNavy` |
| **Texto blanco sobre colores claros** | Botones y chips en `coral` y `goldenSun`, "Free" en `teal` | Contraste de 2.3:1 a 3:1 (el mínimo legible es 4.5:1) |
| **Otra marca** | Toda la app | Paleta propia (coral, turquesa, morado, verde de Android) y la letra del sistema; la web usa arena, noche y mango con Bricolage Grotesque y Figtree |
| **Textos en inglés en la versión en español** | "Trending Now", "Editor's picks", "About", "Location", "Reviews", "Open/Closed", "Navigate", "Call"… y los nombres de las categorías ("Bars & Nightlife") | Están escritos a mano en el código en vez de en `Localizable.strings` |
| **Descripciones en inglés** | Detalle | La app lee `description` (que el cargador llena en inglés); no lee `description_es` / `description_en` |
| **Fichas cerradas e inventadas** | Explorar, categorías, buscar, mapa | Las consultas no filtran `is_open`: salen las 33 fichas inventadas o cerradas en la auditoría |
| **Estrellas vacías y "0.0 (0)"** | Tarjetas y detalle | Las calificaciones copiadas se pusieron en 0 el 7 dic; la app las sigue pintando |
| **Zonas nuevas salen como "Centro"** | Boca de Tomatlán, Islas Marietas, Quimixto, Sierra… | El enum `Neighborhood` solo tiene las 12 zonas originales |
| **Fichas sin foto salen grises** | Más de 100 fichas | La web usa la foto del destino; la app solo un color |
| **Sin botones de reserva** | Detalle | La app no conoce `listing_links` (Booking, Viator…) ni los enlaces de afiliado: no genera comisión ni se cuenta el clic |
| **Eventos en inglés y con fechas raras** | Eventos | Lee `title`/`description` (inglés), no sabe de los que se repiten y cuando `is_free` no se sabe dice "Free" |

## 2. Sistema de diseño (el mismo de la web)

### Colores

Los de `web/app/globals.css`, con nombre en `AppTheme.Colors`:

| Token | Hex | Uso |
| --- | --- | --- |
| `arena` | `#f6f4ef` | Fondo de todas las pantallas |
| `arena2` | `#ece8df` | Fondos secundarios, esqueletos de carga |
| `blanco` | `#ffffff` | Tarjetas y hojas |
| `noche` | `#0e1a2b` | Texto principal, secciones oscuras, barra de pestañas seleccionada |
| `noche2` | `#16263c` | Tarjetas sobre fondo noche |
| `tinta` | `#4a5363` | Texto secundario |
| `linea` | `#e3ded3` | Bordes y separadores |
| `mango` | `#f2941a` | Botón principal, chip activo, detalles |
| `mango2` | `#d97e08` | Íconos y detalles decorativos (nunca texto chico) |
| `selva` | `#1d5945` | "Abierto", naturaleza, tarjetas de color |
| `bugambilia` | `#a3245e` | LGBT+, tarjetas de color |
| `mar` | `#0b5c84` | Mar, yates, enlaces |

### Reglas de contraste (no se rompen)

Medidas con la fórmula de WCAG; el mínimo para texto es 4.5:1.

| Texto | Fondo | Contraste | |
| --- | --- | --- | --- |
| noche | arena / blanco | 15.9 / 17.5 | ✅ texto principal |
| tinta | arena / blanco | 7.1 / 7.8 | ✅ texto secundario |
| noche | mango | 7.5 | ✅ **botones** (como `.btn` de la web) |
| mango, arena, blanco | noche | 7.5 / 15.9 / 17.5 | ✅ secciones oscuras |
| blanco | selva / bugambilia / mar | 8.2 / 7.1 / 7.3 | ✅ insignias y tarjetas de color |
| selva / bugambilia / mar | arena | 7.4 / 6.4 / 6.6 | ✅ texto de acento sobre claro |
| **blanco** | **mango** | **2.3** | ❌ prohibido |
| **mango2** | **blanco / arena** | **3.0 / 2.8** | ❌ prohibido como texto (solo íconos grandes) |

Además:
- **La app va siempre en modo claro**, como la web (`UIUserInterfaceStyle = Light` en el Info.plist y `.preferredColorScheme(.light)`). Así nada hereda el negro del sistema.
- Todo `Text` sobre foto lleva el degradado oscuro de la web debajo (de transparente a noche al 75 %).
- Cada pantalla pone su fondo (`arena`) de forma explícita; nada depende de `systemBackground`.

### Tipografías

- **Bricolage Grotesque** (títulos, 500/700/800) y **Figtree** (texto, 400–700), las mismas de la web. Licencia SIL Open Font License: se pueden incluir en la app. Las copias salen de las que baja `next/font` al compilar la web (subconjunto latino, con acentos y ñ), convertidas a TTF por peso.
- Van en el catálogo de assets como *data sets* y se registran al abrir la app (`FontRegistry`), así no hay que tocar el `.pbxproj` ni el Info.plist.
- `AppTheme.Font.display/headline` → Bricolage; `body/label/caption` → Figtree. Si una fuente no carga, se usa la del sistema.
- Respetan Dynamic Type (`relativeTo:`).

### Componentes

| Componente | Como en la web |
| --- | --- |
| Botón principal | Mango con texto noche, esquinas de 12 pt, negritas |
| Botón secundario | Borde noche (o blanco sobre oscuro), texto del mismo color |
| Tarjeta de lugar | Foto 4:3 con esquinas de 20 pt, categoría · zona en tinta, nombre en Bricolage, precio y etiquetas; sin estrellas si no hay reseñas |
| Fila de evento | Cuadro noche con día grande y mes en mango (o el ícono de "se repite"), título y periodicidad o fecha |
| Encabezado de sección | "Eyebrow" en mayúsculas con espaciado (mango2 sobre oscuro / tinta sobre claro) + título grande |
| Héroe | Foto a todo lo ancho con esquinas inferiores redondeadas (como `--radius-hero` de la web) |
| Insignias | Fondo de color de la paleta con texto que cumple la tabla de arriba |

## 3. Datos: lo mismo que la web

| Qué | Cómo |
| --- | --- |
| Solo fichas abiertas | Todas las consultas de `listings` con `is_open = true` (como `web/lib/data.ts`) |
| Descripción en el idioma del teléfono | Leer `description_es` y `description_en`; si falta, `description` |
| URL y código de la ficha | Leer `slug` y `ref_code` |
| Botones de reserva | Leer `listing_links` (plataforma → URL) y abrir **`https://puertovallartamagico.com/ir/<slug>/<canal>?src=app&lang=…`**, que pone la plantilla de afiliado y el `ref_code` en el sid, y cuenta el clic en la tabla `clicks`. Misma lista de canales y textos que `web/lib/cta.ts` |
| Verificadas primero | Leer `content_verified`; los "Recomendados" salen de las verificadas con `is_featured` (como la web) |
| Foto de respaldo | Sin foto propia, la del destino de su zona desde `https://puertovallartamagico.com/fotos/<clave>.jpg` (el mismo mapa zona → destino → foto de la web) |
| Zonas nuevas | Agregar al enum `Neighborhood` las de la web (`bocaDeTomatlan`, `islasMarietas`, `quimixto`, `sierra`…) con su nombre; una zona desconocida ya no se convierte en Centro |
| Calificaciones | Solo se muestran si hay reseñas (`review_count > 0`) |
| Categorías | Nombre traducido (es/en) con los mismos nombres de la web ("Bares y vida nocturna", "Yates y lanchas"…) |
| Eventos | Leer `title_es`/`title_en`, `description_es`/`description_en`, `recurrence_label_es`/`_en`; los que se repiten aparte ("Cada semana y cada temporada"); filtrar `is_public = true`; `is_free` nulo = no decir nada |
| Créditos de fotos | Mostrar autor y licencia de la foto de la ficha (`photo_credits`) en el detalle, como la web |

## 4. Pantallas

1. **Explorar (portada):** héroe con foto de la bahía y la marca, categorías en tarjetas con foto, "Recomendados" (verificadas), destinos (tarjetas con foto), "Esta semana" (eventos) y la lista por categorías.
2. **Detalle del lugar:** héroe con foto, insignias, nombre, zona; botones de reserva por plataforma (mango) y de contacto (WhatsApp, sitio, Instagram, mapa); descripción en el idioma del teléfono; mapa; créditos de la foto; reseñas.
3. **Categoría:** como `/que-hacer/<categoria>`: filtro por zona, tarjetas grandes.
4. **Eventos:** como `/eventos`: por mes y luego "Cada semana y cada temporada", con la fila de evento de la web; detalle con fecha, lugar, organizador y boletos.
5. **Mapa:** pines con el color de su categoría (paleta nueva) y tarjeta de vista previa nueva.
6. **Buscar, Perfil, Avisos, Onboarding, Login:** paleta, tipografías y textos traducidos; fondos arena; botones mango con texto noche.
7. **Íconos de pestañas** con tinte noche (seleccionado) sobre barra clara.

## 5. Orden de trabajo

1. Base: `AppTheme` nuevo (colores, fuentes, botones), modo claro fijo, registro de fuentes.
2. Datos: modelos y repositorios (abiertas, idiomas, slug, enlaces, zonas, fotos de respaldo, eventos).
3. Componentes compartidos (`Components.swift`): tarjetas, filas, insignias, chips, encabezados, esqueletos.
4. Pantallas: Explorar → Detalle → Categoría → Eventos → Mapa → Buscar → Perfil/Login → Avisos → Onboarding.
5. Textos: todo lo visible a `Localizable.strings` (es y en).
6. Revisión: compilar, capturas en el simulador en español e inglés (`scripts/screenshots.sh`) y en modo oscuro del sistema (tiene que verse igual), Dynamic Type grande, y la tabla de contraste de la sección 2.

## 6. Cómo revisarlo

- Capturas: `ios/scripts/screenshots.sh` (pestañas 0 Explorar, 1 Mapa, 2 Eventos, 3 Buscar, 4 Perfil; `-screenshotListing <id>`, `-screenshotEvent <id>` y `-screenshotCategory Hotels` en Debug).
- Los botones de reserva abren `https://puertovallartamagico.com/ir/<slug>/<canal>?src=app`: en el panel → Clics salen con `src = app`.

## 7. Fuera de este trabajo

- **Publicar la versión nueva** en la App Store: lo decide el dueño (`ios/scripts/ios_upload.sh` y `app_store.py`). Además de este rediseño, esa versión ya trae la API del VPS y las URLs del panel (ver `PROYECTO.md`, sección 8).
- Ícono y capturas nuevas para la tienda, cuando haya logo definitivo.
- Android.

## 8. Registro

| Fecha | Qué |
| --- | --- |
| 10 dic 2026 | Plan escrito y revisión de la app actual (capturas: detalle con texto azul marino sobre negro en modo oscuro; eventos de prueba ocultos que la app seguía mostrando) |
| 10 dic 2026 | **Hecho todo el plan** (falta publicar la versión): `AppTheme` con la paleta, Bricolage Grotesque y Figtree (data sets en `Assets.xcassets/Fuentes`, `FontRegistry`), botones de la web y `tr()`; modo claro fijo (`UIUserInterfaceStyle = Light`) y barras del sistema con la paleta. Datos: solo abiertas, descripciones por idioma, `slug`, `ref_code`, `listing_links`, verificadas, zonas nuevas, foto de respaldo del destino, eventos `*_es`/`*_en` y los que se repiten. Pantallas nuevas: portada (héroe, qué hacer, imperdibles, recomendados, esta semana, mapa, todos los lugares), detalle con botones de reserva por `/ir/…?src=app`, lista por categoría o zona, eventos por mes y "Cada semana y cada temporada", mapa, buscar, perfil/login, avisos (ahora en la campana de la portada; 5 pestañas en vez de 6) e inicio con fotos de la bahía. Textos visibles en español e inglés. En la base: los eventos ocultos ya no se leen con la llave pública (solo el admin). Revisado en el simulador (iPhone 17 Pro) en es/en y con el sistema en modo oscuro |
