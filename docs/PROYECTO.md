# VallartApp / Vallarta Mágico — Registro del proyecto

Última actualización: 25 de diciembre de 2026 (Next 16.5.3 por seguridad; registro en [`infra/vps.md`](infra/vps.md) §7).

Este archivo es el registro de todo lo que hay en el proyecto: qué piezas lo forman, dónde vive cada una, cómo se conectan, qué está hecho, qué falta y las decisiones tomadas. Si algo cambia, se actualiza aquí.

---

## 1. Qué es

Una guía en español (y en inglés en la web) de toda la Bahía de Banderas (Puerto Vallarta y la Riviera Nayarit) con dos caras que comparten la misma base de datos:

| Pieza | Qué es | Dónde vive | Estado |
| --- | --- | --- | --- |
| **App iOS** | VallartApp, SwiftUI + supabase-swift (contra nuestro backend) | `ios/` | En App Store ([enlace](https://apps.apple.com/mx/app/vallartapp/id6825114276)) |
| **Panel** | Administración de lugares, eventos, negocios y avisos; también sirve privacidad, términos y soporte de la app | `web-admin/` | En el VPS: **https://panel.puertovallartamagico.com** (desde el 7 dic 2026). `vallartapp.vercel.app` redirige ahí |
| **Sitio público** | **Vallarta Mágico** (la marca, como Tequis Mágico): la guía web de Puerto Vallarta para Google, con botones de reserva de afiliado | `web/` | En línea en **https://puertovallartamagico.com**, en el VPS (desde el 7 dic 2026; antes en Vercel y en `vallartamagico.tech`) |
| **Base de datos** | Backend propio en el VPS, compatible con Supabase: Postgres + GoTrue (login) + PostgREST + Storage, en Docker. **Ya no se usa Supabase hospedado** | `supabase/schema/vps-schema.sql`, `scripts/vps/backend/` | En línea: **https://api.puertovallartamagico.com** (desde el 7 dic 2026). Ver [`infra/backend-vps.md`](infra/backend-vps.md) |

El modelo copia a Tequis Mágico (`/Volumes/work/Turismo/tequisMagico`): app + panel + sitio público en un solo repo, y el sitio lee los mismos datos que la app para no capturar nada dos veces.

El plan de negocio de la web está en [`web/plan-de-la-web.md`](web/plan-de-la-web.md) (el brief original del 6 dic 2026).

---

## 2. Estructura del repo

```
VallartApp/
├── ios/                    # App iOS
│   ├── VallartApp.xcodeproj
│   ├── VallartApp/         # Código Swift, Assets, Info.plist, localizaciones
│   ├── scripts/            # ios_upload.sh, screenshots.sh, app_store.py (App Store Connect)
│   ├── build/              # Salida de los scripts (ignorado por git)
│   └── add_files.rb        # Utilidad vieja del .pbxproj (generate_pbxproj.py está suelto, sin commit)
├── web-admin/              # Panel Next.js 16.5 (VPS)
│   ├── src/app/(admin)/    # dashboard, listings, events, notifications, business-owners
│   ├── src/app/business/   # Portal de negocios (login, mi ficha, fotos, reseñas, analítica)
│   ├── src/app/(legal)/    # privacy, terms, support  ← la app enlaza aquí, NO MOVER
│   └── scripts/            # Seeds y utilidades de datos (.mjs, usan el node_modules del panel)
├── web/                    # Sitio público Next.js 16.5 (ver sección 4)
├── scripts/                # deploy-vps.sh (publicar en el VPS) y vps/ (Caddy, PM2 y backend del VPS)
├── supabase/               # schema/vps-schema.sql (esquema completo, el que se usa) y sus migraciones sueltas (2026-12-07-fichas.sql); migrations/ y seed.sql (historia), functions/ (la original de push)
├── data/fichas/            # Lugares de la carga inicial, por categoría y lote (JSON): la base se llena desde aquí (LEEME.md)
└── docs/
    ├── PROYECTO.md         # ← este archivo
    ├── lanzamiento.md      # Checklist de lanzamiento de la app 1.0
    ├── app-ios/            # roadmap.md y workflow.md de la app
    ├── datos/plan-de-fichas.md  # Cómo llenar la base: campos, fotos, enlaces de afiliado, lotes
    ├── infra/              # vps.md (sitio y panel en el VPS) y backend-vps.md (base, login, fotos)
    └── web/                # plan-de-la-web.md (brief), plan-afiliados.md, booking-inventario.md (hoteles ligados a Booking), cambio-de-dominio.md, afiliados-urls-2026-12-06.md
```

Antes del 6 dic 2026 el panel vivía en la raíz del repo y el proyecto Xcode también. Se movieron con `git mv` (el historial se conserva) y se subió todo en el commit `641fda6` del 6 dic 2026.

---

## 3. Cómo se conectan

```
                ┌──── api.puertovallartamagico.com (VPS) ───┐
                │  listings · events · profiles · reviews   │
                │  notifications · business_owners · Storage│
                └───────▲───────────────▲──────────────▲────┘
        lee y escribe   │      lee      │   lee y escribe
        (usuario)       │  (llave       │  (service role,
                        │   pública)    │   solo admins)
                 ┌──────┴─────┐  ┌──────┴──────┐  ┌────┴────────┐
                 │  App iOS   │  │ Sitio web   │  │   Panel     │
                 │  ios/      │  │ web/        │  │ web-admin/  │
                 └────────────┘  └─────────────┘  └─────────────┘
```

- **Una sola fuente de datos.** Lo que se edita en el panel aparece en la app al instante y en la web en máximo 5 minutos (ISR, `revalidate = 300`).
- **El backend es nuestro** (VPS, desde el 7 dic 2026): las mismas piezas de código abierto de Supabase, así que la app, el panel y la web siguen usando sus librerías de Supabase; solo cambió la URL y la llave. Detalle en [`infra/backend-vps.md`](infra/backend-vps.md).
- **La web solo lee**, con la llave pública (`anon`). Las políticas RLS (`supabase/schema/vps-schema.sql`) dejan leer `listings`, `events` y `reviews` a cualquiera; escribir solo a admins.
- **El panel sirve las páginas legales de la app.** `ios/VallartApp/AppConfig.swift` apunta a `https://vallartapp.vercel.app/privacy`, `/terms`, `/support` y `/business/login`. Apple revisa esas URLs: no se pueden romper. Desde el 7 dic 2026 el proyecto `vallartapp` de Vercel solo es una **redirección 308** a `https://panel.puertovallartamagico.com` con la misma ruta. En la próxima versión de la app hay que cambiar esa URL (ver [`infra/vps.md`](infra/vps.md)).

---

## 4. El sitio público (`web/`)

### Diseño

Inspirado en la estructura de [armenia.travel](https://armenia.travel/) (no en su marca):

- Héroe a pantalla completa con esquinas redondeadas abajo y "Baja" vertical.
- Frase grande sobre fondo oscuro + **collage que se abre al bajar** (la foto del centro crece hasta llenar la pantalla).
- **Pestañas por interés** (Playas y mar, Cocina, Naturaleza y aventura, Pueblos y cultura) con tarjetas escalonadas.
- **Buscador de hoteles** sobre foto (manda a Booking con afiliado).
- **Carrusel "Imperdibles"** con flechas.
- **Tarjetas giradas** "Lo que pocos saben" que caen en su lugar al bajar.
- Guías destacadas en filas alternadas, recomendados de la base, eventos de la semana.
- **"Planea tu viaje"** con fotos: la renta de auto en grande (Discover Cars) y cinco tarjetas alrededor. Después, el **mapa interactivo** sobre foto y la invitación a la app. Los eventos de la semana llevan la foto de su destino. (1 ene 2027: el dueño pidió que abajo no fuera puro texto.)
- Pie con esquinas redondeadas y las palabras **"Puerto Vallarta" gigantes** en mango (`FOOTER_WORD` en `lib/site.ts`).

Paleta (`web/app/globals.css`): arena `#f6f4ef` (fondo), noche `#0e1a2b` (texto/secciones oscuras), mango `#f2941a` (botones), selva `#1d5945`, bugambilia `#a3245e`, mar `#0b5c84`. Tipografías: Bricolage Grotesque (títulos) y Figtree (texto), de Google Fonts vía `next/font`.

### Páginas (136 generadas en el build: cada una en español y en inglés)

| Ruta | Qué es | Datos |
| --- | --- | --- |
| `/` | Portada | Editorial + recomendados y eventos de la base |
| `/destinos`, `/destinos/[slug]` | 23 destinos en 6 regiones (Puerto Vallarta, Nayarit sur, Nayarit norte, Solo en lancha, Islas Marietas, Sierra) | Editorial (`lib/destinations.ts`) + lugares y eventos de esa zona |
| `/que-hacer`, `/que-hacer/[categoria]` | 9 categorías con filtro por destino | Base (`listings`) |
| `/lugar/[slug]` | Ficha de cada lugar: fotos, info, mapa, botones de reserva | Base |
| `/eventos`, `/eventos/[slug]` | Calendario por mes y sección "Cada semana y cada temporada" para lo que se repite (mercados, Art Walk) | Base (`events`), cargada desde `data/eventos/` con `cargar_eventos.mjs` (10 dic 2026) |
| `/guias`, `/guias/[slug]` | Artículos (entre ellos Dónde comer y Vida nocturna, que enlazan a cada ficha con `blocks[].places`) y guías por perfil | Editorial (`lib/articles.ts`) + lugares relacionados |
| `/rutas`, `/rutas/[slug]` | 4 rutas con paradas | Editorial |
| `/planea`, `/planea/[slug]` | Cómo llegar, traslados del aeropuerto, cuándo ir (tabla de clima), moverse, consejos | Editorial |
| `/mapa` | Mapa con destinos y todos los lugares | MapLibre + OpenFreeMap (gratis, sin llave) |
| `/para-negocios` | Paquetes Básica / Destacada / Portada | Editorial |
| `/app` | Página de la app | — |
| `/creditos` | Autor y licencia de cada foto | `lib/photos.ts` |
| `/privacidad` | Aviso de privacidad del sitio, con la sección de enlaces de afiliado que pide CJ | Editorial |
| `/planea/traslados` | Del aeropuerto al hotel, con traslados y autos de afiliado | Editorial + `lib/enlaces.ts` |
| `/ir/x/[clave]` | Redirige tours, traslados y autos de `lib/enlaces.ts` con afiliado | — |
| `/reservar` | Redirige a Booking con afiliado (lo usa el buscador). Con `en=expedia`, a Expedia: eventos de fiesta | — |
| `/ir/[lugar]/[canal]` | Redirige cada botón de una ficha (booking, whatsapp, web, instagram, mapa) | — |
| `/sitemap.xml`, `/robots.txt` | SEO | — |

Las 12 páginas para Google del plan están cubiertas: tour a Islas Marietas, dónde hospedarse, todo incluido, Sayulita (destino), cómo llegar a Yelapa, ballenas, con niños, en pareja, pet friendly, Puerto Vallarta en 3 días (ruta), San Sebastián del Oeste (destino) y playas de la Riviera Nayarit. Además: LGBT+, presupuesto bajo y luna de miel.

### Español e inglés

Mismo esquema que Tequis Mágico. Desde el 6 dic 2026 todo el sitio está en los dos idiomas:

- **Español sin prefijo** (las URLs de siempre: `/destinos/sayulita`) e **inglés en `/en` con rutas en inglés** (`/en/destinations/sayulita`, `/en/things-to-do/hotels`, `/en/guides/marieta-islands-tour`).
- Las páginas viven en `app/[lang]/` con carpetas en español. `proxy.ts` reescribe la URL visible a la interna (`/destinos` → `/es/destinos`, `/en/guides/marieta-islands-tour` → `/en/guias/tour-islas-marietas`); la persona no ve el cambio.
- **Todos los links internos pasan por `href(lang, '/ruta-en-español')`** (`lib/i18n.ts`). Si escribes un link a mano sin `href()`, en la versión en inglés manda a la página en español.
- El botón **EN / ES** del encabezado lleva a la misma página en el otro idioma. Cada página declara su canónica y las dos versiones (`hreflang`), y el sitemap lista las dos.
- **Traducciones** en `lib/en/`: `destinations-en.ts` (23 destinos y 6 regiones), `articles-en.ts` (21 guías, rutas y páginas de "Planea", con el clima), `enlaces-en.ts` (los textos de los 38 enlaces de afiliado), `photos-en.ts` (texto alternativo de las fotos) y `slugs.ts` (las URLs en inglés de guías, rutas, "Planea" y categorías). Lo corto de la interfaz va junto a su componente con `tr(lang)('español', 'English')`.
- **Afiliados en inglés:** los botones llevan `&lang=en` y `/ir/x`, `/ir/[lugar]/[canal]` y `/reservar` mandan a la versión en inglés de cada plataforma: Booking en inglés con dólares, expedia.com, GetYourGuide y Viator sin el prefijo de idioma, y Civitatis y Suntransfers con su propia URL en inglés (Civitatis usa otros slugs; las actividades que no tiene en inglés van a la categoría más cercana). El WhatsApp a los negocios sale en inglés.
- **Lo que viene de la base no se traduce:** nombre, descripción, etiquetas y horario de cada lugar y evento salen como estén capturados en el panel. Mismo criterio que Tequis: si un lugar no tiene versión en inglés, se muestra la que hay.
- El clima de `/en/plan-your-trip/best-time-to-visit-puerto-vallarta` muestra °C y °F.
- El aviso de privacidad en inglés dice que, si hay diferencia, vale el texto en español.
- La 404 de URLs que no existen es `app/global-not-found.tsx` (en los dos idiomas), porque el layout raíz es `app/[lang]/layout.tsx`.

**Para agregar una guía o un destino:** escríbelo en español (`lib/articles.ts` o `lib/destinations.ts`), agrega su traducción en `lib/en/` y, si es guía, ruta o "Planea", su slug en inglés en `lib/en/slugs.ts`. Sin traducción la página en inglés sale con el texto en español.

### Archivos clave

| Archivo | Para qué |
| --- | --- |
| `lib/site.ts` | Nombre, URL, enlace a la App Store, URL del panel, correo de contacto |
| `lib/data.ts` | Lectura de la base (API del VPS), categorías, mapeo de zonas → destinos, slugs |
| `lib/destinations.ts` | Los 23 destinos (texto, foto, cómo llegar, coordenadas) |
| `lib/articles.ts` | Guías, rutas, "Planea tu viaje" y la tabla de clima |
| `lib/photos.ts` | Catálogo de fotos con autor y licencia |
| `lib/afiliados.ts` | Plantillas de afiliado `AFFILIATE_<PLATAFORMA>` (mismo sistema que Tequis) y búsquedas de Booking/Expedia |
| `lib/enlaces.ts` | Los 38 enlaces de tours, traslados y autos, y en qué destino, guía o ruta va cada uno |
| `lib/cta.ts` | Qué botones lleva cada ficha y a dónde mandan |
| `lib/nav.ts` | Menú principal (`buildNav(lang)`) |
| `lib/i18n.ts` | Idiomas: `href()`, `alternates()`, `tr()`, URL en el otro idioma |
| `lib/en/` | Traducciones al inglés (destinos, artículos, enlaces, fotos, slugs) |
| `proxy.ts` | Reescribe las URLs (español sin prefijo, inglés con rutas en inglés) |

### Monetización ya conectada

Plan completo, estado de cada programa y enlaces para darse de alta: **[`web/plan-afiliados.md`](web/plan-afiliados.md)**. Lo que falta para la temporada alta: **[`web/plan-temporada-alta.md`](web/plan-temporada-alta.md)**.

- **Qué botón que paga lleva cada página:** [`web/plan-botones-que-pagan.md`](web/plan-botones-que-pagan.md).
- **Hoteles:** buscador de Booking (portada, destinos, guías, planea, categoría hoteles y eventos; en los de fiesta abre Expedia) y en cada ficha de hotel "Ver precios en Booking.com" + "Comparar en Expedia". En cada destino, "compara hoteles en Expedia".
- **Tours:** 38 enlaces verificados de Civitatis, GetYourGuide y Viator, por destino, guía, ruta y en las fichas de tours, lanchas y playas.
- **Traslados y autos:** `/planea/traslados` con Civitatis (12 % hasta el 31 ene 2027), Suntransfers, Booking, Discover Cars y Expedia.
- **Negocios:** WhatsApp con un mensaje que dice que llegaron por la guía, sitio web y Maps.
- **Fichas pagadas:** `is_premium` / `is_featured` van primero con etiqueta.
- **Las cuentas son las de Tequis Mágico** (CJ/Booking, Suntransfers, Expedia, Civitatis, GetYourGuide): solo falta registrar el sitio nuevo en cada una y poner las plantillas. Viator se abre de cero.

Sin plantilla los enlaces funcionan pero no pagan comisión.

### Fotos

36 fotos de Wikimedia Commons con licencia libre (CC BY, CC BY-SA, CC0, dominio público), bajadas a `web/public/fotos/` a 1600 px (12 MB en total). Cada una tiene autor, licencia y enlace en `lib/photos.ts`, y todas se listan en `/creditos`. Misma regla que Tequis: nada de Google Maps ni fotos de terceros sin licencia. Las fotos de los lugares salen de la base (las mismas de la app).

**Tamaños (28 dic 2026):** el servidor no achica fotos. `web/scripts/hacer-fotos.mjs` deja cada una en 6 anchos (`web/lib/anchos.json`), en WebP y AVIF, en `web/public/fotos-web/` (no va a git). Corre solo antes de `dev`, `build` y `deploy-vps.sh web`, y rehace nada más las que cambiaron. La página pide el `.webp` y `next.config.ts` da el `.avif` al navegador que lo entiende. Para agregar una foto basta con ponerla en `public/fotos/` y sumarla a `lib/photos.ts`. `next/image` solo sirve con fotos `.jpg` de `/fotos/`; las demás van con `<img>`.

### Variables de entorno (`web/.env.example`)

| Variable | Para qué |
| --- | --- |
| `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` | Leer la base: `https://api.puertovallartamagico.com` y la llave `anon` (la misma de la app) |
| `NEXT_PUBLIC_SITE_URL` | Dominio del sitio (canónicas, sitemap, robots). Hoy `https://puertovallartamagico.com` |
| `NEXT_PUBLIC_SITE_NAME` | Nombre del sitio; cambia logo, títulos y textos de golpe |
| `NEXT_PUBLIC_PANEL_URL` | Dónde está el panel (aviso de privacidad, portal de negocios). Hoy `https://panel.puertovallartamagico.com` |
| `AFFILIATE_BOOKING`, `AFFILIATE_EXPEDIA`, `AFFILIATE_CIVITATIS`, `AFFILIATE_GETYOURGUIDE`… | Plantillas de afiliado (formato en `web/plan-afiliados.md`) |

### Si la API no responde

Cada lectura falla en silencio (lo registra en el log como `[datos] Supabase no responde`) y devuelve listas vacías. El sitio se arma solo con el contenido editorial: destinos, guías, rutas, mapa con los 23 destinos y buscador de hoteles siguen funcionando. Así se probó el build del 6 dic 2026.

---

## 5. Cómo correr cada pieza

```bash
# Sitio público (puerto 3001)
cd web && npm install && npm run dev

# Panel (puerto 3000)
cd web-admin && npm install && npm run dev

# App iOS: abrir ios/VallartApp.xcodeproj en Xcode
# Subir versión nueva:
ios/scripts/ios_upload.sh
python3 ios/scripts/app_store.py build --de-verdad
python3 ios/scripts/app_store.py enviar --de-verdad

# Seeds de datos (desde web-admin, usan su .env.local)
cd web-admin && node scripts/seed.mjs
```

Verificado el 6 dic 2026 después de reorganizar: `web-admin` compila (`next build`), `xcodebuild -list` abre el proyecto desde `ios/`, y `web` pasa `tsc`, `eslint` y `next build`.

---

## 6. Despliegue

**Desde el 23 dic 2026 todo corre en el VPS de turismo** (`72.60.173.175`, compartido con Tequis, Valle de Bravo, Huatulco, Guanajuato y el panel de números). Del 7 al 23 de diciembre estuvo en el de Suki App, y antes en Vercel. Mudanza, pruebas y cómo regresar: **[`infra/mudanza-vps-turismo.md`](infra/mudanza-vps-turismo.md)**. Carpetas y uso diario: [`infra/vps.md`](infra/vps.md).

| Pieza | Dónde | Cómo se publica |
| --- | --- | --- |
| Sitio público | VPS `72.60.173.175`, PM2 `vallarta-web` (127.0.0.1:3010) detrás de Caddy. Dominio `puertovallartamagico.com` (+ `www` y `vallartamagico.tech`, que redirigen con 301) | `scripts/deploy-vps.sh web` desde la raíz del repo |
| Panel | VPS, PM2 `vallarta-panel` (127.0.0.1:3011). Dominio `panel.puertovallartamagico.com` | `scripts/deploy-vps.sh panel` |
| App | App Store Connect | Scripts de `ios/scripts/` |

- **Un push a `main` ya no publica nada.** Los proyectos de Vercel se desconectaron de GitHub.
- **Variables:** en el VPS, `/etc/vallarta/web.env` y `/etc/vallarta/panel.env` (`chmod 600`). Cada versión las lee como `.env.production.local`. Para cambiar una, editar el archivo y volver a publicar.
- **El script** compila en una carpeta nueva con prioridad baja (para no estorbar a Tequis Mágico), cambia el enlace, recarga PM2 y, si la versión nueva no responde, regresa sola a la anterior. Se guardan las últimas 3.
- **Vercel** queda solo con `vallartapp.vercel.app` como redirección al panel (por las URLs que revisa Apple).

### Sitio público: dominio y DNS

Detalle del cambio de dominio: [`web/cambio-de-dominio.md`](web/cambio-de-dominio.md).

- **Dominio:** `puertovallartamagico.com`, registrado en Hostinger el 8 dic 2026 (UTC), vence el 8 dic 2027. Los DNS están en Hostinger (nameservers `dns-parking.com`).
- **Registros en Hostinger** (desde el 7 dic 2026):
  - `A @`, `A www`, `A panel` y `A api` de `puertovallartamagico.com` → `72.60.173.175` (desde el 23 dic 2026).
  - `A @` y `A www` de `vallartamagico.tech` → `72.60.173.175`.
  - Se dejaron los de correo que pone Hostinger (`MX 0 .`, SPF `-all`, DMARC `reject`): el dominio **no manda ni recibe correo**. Para tener correo `@puertovallartamagico.com` hay que cambiar esos tres.
- **HTTPS:** los certificados los saca y renueva Caddy solo.
- **Redirecciones** (en Caddy): `www.puertovallartamagico.com`, `vallartamagico.tech` y `www.vallartamagico.tech` → `https://puertovallartamagico.com` con la misma ruta. Mantener el `.tech` hasta que venza (7 dic 2027).

**Si algún día cambia otra vez el dominio:**
1. Apuntar el dominio nuevo (y su `www`) a `72.60.173.175` y agregarlo en `/etc/caddy/sites/vallarta.caddy` (copia en `scripts/vps/vallarta.caddy`). Caddy saca el certificado solo.
2. Cambiar `NEXT_PUBLIC_SITE_URL` en `/etc/vallarta/web.env` (y `NEXT_PUBLIC_SITE_NAME` si cambia la marca) y publicar con `scripts/deploy-vps.sh web`. El valor por defecto está en `web/lib/site.ts`.
3. Dejar el dominio anterior en Caddy con redirección 301 al nuevo.
4. Actualizar la URL del sitio en cada programa de afiliados. Los enlaces siguen pagando: el id va en el enlace, no en el dominio.
5. Search Console: agregar el dominio nuevo y usar *Cambio de dirección* desde el anterior.

---

## 7. Decisiones tomadas

| Fecha | Decisión | Por qué |
| --- | --- | --- |
| 6 dic 2026 | Monorepo `ios/` + `web-admin/` + `web/` + `supabase/` + `docs/` | Igual que Tequis Mágico; cada pieza con su propio `package.json` |
| 7 dic 2026 | **Fuera de Supabase hospedado: backend propio en el VPS** (Postgres, GoTrue, PostgREST, Storage en Docker) | El proyecto de Supabase dejó de responder el 6 dic y el dueño no quiere depender de él. Se usan las mismas piezas de código abierto para no reescribir la app ni el panel |
| 6 dic 2026 | La web lee directo de Supabase con la llave pública | Es la misma base de la app; no hace falta un API intermedio como en Tequis (allá la base está en un VPS sin API pública) |
| 6 dic 2026 | **La marca es Vallarta Mágico; el lugar es Puerto Vallarta** (igual que Tequis Mágico / Tequisquiapan). El nombre va en una sola variable (`NEXT_PUBLIC_SITE_NAME`) | Decisión del dueño. Sigue el riesgo de la operadora de tours que ya usa "Vallarta Mágico" y su dominio (ver plan): revisar el IMPI antes del logo final |
| 6 dic 2026 | Español primero, sin prefijo de idioma | El público principal es el turista mexicano |
| 6 dic 2026 | **Todo el sitio también en inglés**, en `/en` con URLs en inglés (como Tequis) | Puerto Vallarta recibe muchísimo turismo de Estados Unidos y Canadá. Se adelantó la fase 3 del plan y se tradujo todo, no solo 5 páginas |
| 6 dic 2026 | Fotos editoriales solo de Wikimedia Commons con crédito | Misma regla de licencias que Tequis |
| 6 dic 2026 | Salidas de las fichas por `/ir/` y del buscador por `/reservar` | El id de afiliado vive en el servidor y cada clic se podrá contar en un solo lugar |
| 6 dic 2026 | Afiliados con el mismo sistema de plantillas que Tequis y las mismas cuentas | Una sola contabilidad; solo hay que registrar el sitio en cada programa. Los tours van con Civitatis primero (cuenta activa, en español), luego GetYourGuide y Viator (Vallarta Adventures) |
| 6 dic 2026 | Booking solo en hoteles; la guía LGBT+ va sin buscador de hoteles | Booking prohíbe aparecer junto a contenido de alcohol (misma regla que Tequis) |
| 23 dic 2026 | Bares y vida nocturna con tours, solo de Civitatis | Sus condiciones no prohíben alcohol ni bares; Booking sí, y no se pudo leer el contrato de Viator ni el de GetYourGuide |
| 23 dic 2026 | Transporte propio (VC Escudo Vallarta) en el sitio, con botones que abren el chat de Messenger | Decisión del dueño: que le escriban directo, sin pasar por la página de Facebook. Va antes que los traslados de afiliado y se avisa que es propio |
| 6 dic 2026 | Dominio provisional **vallartamagico.tech** en Vercel (proyecto `vallarta-web`), DNS en Hostinger | Para publicar y registrar los afiliados ya, mientras se define el nombre. Cambiarlo es una variable y una redirección (sección 6) |
| 7 dic 2026 | **Sitio y panel al VPS de Hostinger** (el de Suki), fuera de Vercel | Más control y un solo servidor para varias webs. nginx + PM2 + certbot, compilando con prioridad baja para no afectar a Suki. Ver `infra/vps.md` |
| 7 dic 2026 | La marca sigue siendo **Vallarta Mágico** (no "Puerto Vallarta Mágico") | Así le dicen en México y los extranjeros, y el nombre completo es muy largo para la marca. La ciudad va completa en el dominio y en los textos |
| 7 dic 2026 | **Dominio definitivo: puertovallartamagico.com** (Hostinger); `vallartamagico.tech` redirige ahí | `.com`, con el nombre completo de la ciudad, como `tequismagico.com`, y sin chocar con `vallartamagico.com` (de la operadora). Comparación de opciones y plan en `web/cambio-de-dominio.md` |
| 7 dic 2026 | **Las fichas viven en el repo** (`data/fichas/`) y se cargan con `cargar_fichas.mjs`; cada una se **corrobora en el navegador** (sitio, redes, páginas de reserva, fotos) antes de marcarla verificada, y solo las verificadas van a Google y a "Recomendados" | Lo capturado directo en Supabase se perdió sin copia. Booking, Expedia y Viator bloquean a los scripts, así que la comprobación que cuenta es la del navegador. Plan: `datos/plan-de-fichas.md` |
| 7 dic 2026 | Cada ficha tiene `slug` y `ref_code` (`VM-H001`) en la base, y sus páginas en las plataformas en `listing_links` | La URL ya no depende del nombre; el `ref_code` va en el sid de cada clic y en el WhatsApp para saber qué ficha vendió. Igual que Tequis |
| 23 dic 2026 | **Todo Vallarta pasa al VPS de Tequis Mágico** (`72.60.173.175`), fuera del de Suki | Decisión del dueño: un solo servidor ampliable para los sitios de turismo. Mismos dominios, datos y versiones; nginx y certbot se cambian por Caddy |
| 6 dic 2026 | Modelo de caché clásico (`revalidate = 300`), sin Cache Components | Igual que Tequis; `revalidate` tiene que ser un número literal |
| 6 dic 2026 | En los textos la ciudad se llama siempre **Puerto Vallarta**, nunca "Vallarta" a secas (la palabra gigante del pie también) | Es su nombre oficial: fundada en 1851 como Las Peñas de Santa María de Guadalupe, municipio y nombre actual desde 1918 en honor a Ignacio L. Vallarta. La ruta pasó a `/rutas/puerto-vallarta-en-3-dias` |

---

## 8. Pendientes y alertas

### Backend en el VPS (7 dic 2026)

Supabase hospedado dejó de responder el 6 dic 2026. **Desde el 7 dic la base, el login y las fotos están en el VPS**: [`infra/backend-vps.md`](infra/backend-vps.md).

- [x] API en `https://api.puertovallartamagico.com` con 122 lugares y 6 eventos recuperados de los scripts del repo. Lo demás que había en Supabase (cuentas, reseñas, el resto de hoteles y actividades) no tenía copia.
- [x] Web y panel conectados a la API nueva. Respaldo diario (2:30) en `/var/backups/vallarta`.
- [ ] **App iOS: versión nueva** con la API nueva (`SupabaseService.swift`) y la URL del panel (`AppConfig.swift`), ya cambiadas en el código. La versión publicada apunta al Supabase muerto. **10 dic 2026:** la app ya tiene el diseño de la web (paleta, letras, portada, fichas con botones de reserva por `/ir/`, eventos reales, textos en español e inglés, modo claro fijo): [`app-ios/rediseno-2026-12.md`](app-ios/rediseno-2026-12.md). Falta compilar y subir la versión (`ios/scripts/ios_upload.sh`) cuando el dueño lo decida.
- [ ] **Cuenta de admin del panel:** el correo ya está en `admin_users`; falta crear la cuenta con contraseña (desde la app nueva, o con SMTP para el código por correo).
- [ ] **SMTP para GoTrue** (enlace mágico, código y recuperar contraseña). Mientras tanto las cuentas con correo y contraseña se confirman solas.
- [ ] **Llave `.p8` de APNs** para los avisos push (`/etc/vallarta/push.env`). Sin ella los avisos solo se guardan en la bandeja de la app.
- [ ] **Revocar el token personal de Supabase** (`sbp_33ff…`) que estuvo escrito en `web-admin/scripts/seed_*.mjs` y sigue en el historial de git. Después se puede borrar el proyecto o la cuenta de Supabase.
- [ ] Llenar la base con fichas reales y sus enlaces de afiliado: plan en [`datos/plan-de-fichas.md`](datos/plan-de-fichas.md) (meta ~255 fichas; hoteles y tours primero). **7 dic 2026:** base migrada (slug, `ref_code`, `listing_links`, descripciones ES/EN, créditos, verificación), zonas unificadas y calificaciones copiadas en 0; scripts `revisar_fichas.mjs` y `cargar_fichas.mjs` listos; **Cargadas el mismo día 142 fichas verificadas en el navegador** (58 hoteles, 54 de ellos con Booking; 31 tours; 25 playas; 10 yates; 8 de compras; 7 de autos; 3 spas) y publicados la web y el panel. **8 dic 2026:** auditados los 79 restaurantes y bares (casi todo el contacto era inventado): cargados 49 restaurantes (38 verificados, 18 nuevos) y 14 bares (13 verificados), cerradas 33 fichas inventadas, cerradas o duplicadas (`data/fichas/auditoria/2026-12-08-restaurantes-y-bares.md`). Ningún restaurante ni bar vende su experiencia en plataformas de afiliado. Esa noche se sumaron 15 restaurantes y 17 bares más (17 verificados). **9 dic 2026:** 11 bares más (9 verificados), entre ellos tres del grupo Mandala: **hoy 65 restaurantes y 43 bares; 259 fichas abiertas, 220 verificadas** (con Act2PV en actividades y El Faro en restaurantes). Ese mismo día los paseos en barco compartidos pasaron de yates a tours (en yates solo queda renta privada y pesca) y se sumaron 8 tours y 5 yates: **47 tours (meta de 40 cumplida) y 10 yates; 272 fichas abiertas, 231 verificadas**. En la noche, compras llegó a 15 (meta cumplida) y spas a 10: 283 fichas abiertas. Con las decisiones de esa noche (spas de hotel con pase para visitantes, Nayarit Wild, Acqua y Plaza Caracol), **spas llegó a 17 y compras a 16: 291 fichas abiertas, 241 verificadas**. **10 dic 2026:** 5 yates más (pesca y barcos privados en Los Peines, Los Muertos, Paradise Village y Sayulita): **15 yates; 296 fichas abiertas, 246 verificadas. Ya se cumplieron todas las metas de la fase 1.** **17 dic 2026:** 9 fichas más verificadas con la ubicación que el negocio publica en su sitio o en OpenTable/Fresha: **296 abiertas, 255 verificadas; quedan 31 sin verificar** (30 solo por coordenadas, que ya no se pueden sacar de ninguna fuente válida en línea). Ese mismo día 35 fichas más ganaron foto propia (Commons por cercanía, sitios oficiales, capturas de Marriott/Hilton e Instagram): **quedan 75 sin foto** (detalle en la sección 12 del plan). **Lo que falta de las fichas (9 dic 2026, noche):** (1) 50 fichas sin verificar, 44 de ellas solo por no tener coordenadas (OSM no tiene el número y no usamos Google): se piden al negocio junto con las fotos; (2) 110 sin foto propia (con los 5 yates del 10 dic) (usan la del destino; detalle en la sección 12 del plan); (3) ~~5 yates más~~ (hecho el 10 dic 2026); (4) el paso 11 del plan (pedir fotos y ubicación a los negocios) espera el SMTP del correo `@puertovallartamagico.com`; (5) ~~revisar que Google haya leído el sitemap~~ (leído el 9 dic 2026, ver abajo). Faltan las coordenadas de las fichas sin verificar (OSM no tiene el número y los negocios no publican el punto) y los pendientes de la sección 12 del plan. Decidido el mismo día: Strana entra, Antropology no, y se quitaron las banderas `is_premium`/`is_featured` de restaurantes y bares. También se decidió usar, sin permiso expreso, las fotos que cada negocio publica en su sitio o redes (se quitan si lo piden; regla en la sección 5 del plan): 76 fichas ya tienen la suya.

### Sitio público

- [x] El sitio ya sale con datos reales de la API del VPS (fichas, categorías, mapa con 114 lugares con coordenadas).
- [x] Descripciones por idioma: `description_es` y `description_en` en la base (7 dic 2026); la web muestra la del idioma de la página y, si falta, la vieja `description`. Las fichas nuevas traen las dos.
- [x] Nombre: **Vallarta Mágico** (6 dic 2026).
- [x] Dominio provisional: **vallartamagico.tech** (Hostinger, comprado el 6 dic 2026, vence el 7 dic 2027).
- [x] Publicado en Vercel (`vallarta-web`) el 6 dic 2026.
- [x] Dominio definitivo: **puertovallartamagico.com** (7 dic 2026).
- [x] La marca se queda como **Vallarta Mágico** aunque el dominio sea `puertovallartamagico.com` (7 dic 2026).
- [ ] Revisar la marca "Vallarta Mágico" en el IMPI (la operadora de `vallartamagico.com` ya usa el nombre).
- [x] Google Search Console: propiedad de dominio `puertovallartamagico.com` verificada (registro TXT del 7 dic 2026). **9 dic 2026:** enviado el sitemap `https://puertovallartamagico.com/sitemap.xml` (628 URL, las dos versiones; solo fichas verificadas). Justo después de enviarlo sale "No se ha podido obtener", que es el estado inicial mientras Google lo lee; el sitemap responde 200 a Googlebot y `robots.txt` lo anuncia. **10 dic 2026:** el sitemap sale como *Correcto* (leído el 9 dic, 628 páginas descubiertas). El informe de indexación (con datos del 6 dic) aún no tiene páginas indexadas, y lo que marca es esperado: `noindex` en fichas que el 8 dic no estaban verificadas o estaban cerradas, `/ir/` bloqueado por `robots.txt` a propósito, una 404 de una ficha genérica cerrada (`temazcal-ritual-y-yoga-pv`) y la redirección de http a https. **17 dic 2026 (datos al 13 dic): 517 páginas indexadas.** De las 948 sin indexar, todo es esperado: 627 son `/ir/` (bloqueadas por `robots.txt`), 155 fichas sin verificar con `noindex`, 10 404 (fichas cerradas en las auditorías del 7 y 8 dic, el evento Pride 2026 del seed y una fuente de una compilación vieja), 3 redirecciones y 153 que Google todavía no decide (135 descubiertas y 18 rastreadas sin indexar; normal en un sitio de 10 días). Rendimiento del 7 al 15 dic: 22 clics, 6,4 mil impresiones, posición media 24. Lo que más aparece son los destinos (Punta de Mita, Sayulita, Nuevo Vallarta, Bucerías, Boca de Tomatlán), los todo incluido y los eventos. Volver a mirar a mediados de enero.
- [x] Sitio y panel en el VPS (7 dic 2026); Vercel desconectado de GitHub.
- [x] Dominios fuera de Vercel (22 dic 2026): `vallartamagico.tech` y `www` quitados del proyecto `vallarta-web` (Vercel avisaba "misconfigured" porque el DNS ya apunta al VPS); `puertovallartamagico.com` ya no estaba. El mismo día se borró también de la cuenta de Vercel (sin alias relacionados). Las redirecciones 301 del VPS siguen funcionando.
- [x] `AppConfig.webBaseURL` → `https://panel.puertovallartamagico.com` en el código (falta la versión nueva y la URL de privacidad y soporte en App Store Connect).
- [x] **App 1.1** (10 dic 2026): build 29949338 con el diseño nuevo, descripción corregida, "Novedades" en los dos idiomas y capturas nuevas (`app_store.py nueva|ficha|capturas|build|enviar`). **Enviada a revisión el 10 dic** (*Waiting for Review*); sale sola al aprobarse (`AFTER_APPROVAL`). **Publicada el 11 dic 2026** (comprobado en la App Store el 19 dic). La cuenta demo `demo@vallartapp.com` se volvió a crear en el VPS con la misma contraseña que tiene Apple. Ojo: el backend nuevo arrancó sin usuarios, así que las cuentas creadas con la 1.0 en el Supabase viejo ya no existen (quien tenga una tiene que registrarse otra vez). Apple agregó preguntas a la clasificación por edad (`socialMedia`, `sharedLocation`): ya están en `cmd_edad`.
- [ ] **App 1.2** (19 dic 2026): guías, rutas, destinos completos, tours y buscador de hoteles, leídos de `/contenido/v1/<idioma>.json`, que publica la web (`web/lib/contenido.ts`; dentro de `v1` solo se agregan campos). **Programada y probada en el simulador; falta probarla en un iPhone real, las capturas y enviarla, con el visto bueno del dueño.** Además, en la web: los clics de afiliado de la app (también la 1.1) llevan página de origen (`web/lib/salida.ts`). Plan: [`app-ios/plan-1.2.md`](app-ios/plan-1.2.md).
- [x] Afiliados: Booking, Suntransfers, Expedia, Civitatis, GetYourGuide y Viator cobrando (7 dic 2026). Discover Cars, con cuenta directa, desde el 1 ene 2027. Ver [`web/plan-afiliados.md`](web/plan-afiliados.md).
- [x] Analítica (10 dic 2026): visitas con **Umami** en `https://panel.puertovallartamagico.com/stats` (contenedor en el VPS; la contraseña de `admin` está en `/etc/vallarta/umami-admin`: cámbiala) y **clics de salida** en la tabla `clicks`, que se ven en el panel → Clics. Detalle: [`web/analitica.md`](web/analitica.md).
- [x] **Filtro de bots en los clics de salida** (19 dic 2026): de 6.099 salidas del 10 al 19 dic solo 3 eran de alguien que cargó la página. Ahora solo cuentan los clics con la marca que pone `web/components/ClickMark.tsx` y los de la app; el panel → Clics muestra desde esa fecha (los renglones viejos siguen en la tabla). Detalle: [`web/analitica.md`](web/analitica.md).
- [x] Bing Webmaster: sitio verificado con la etiqueta meta `msvalidate.01` (en `app/[lang]/layout.tsx`, no quitarla) y sitemap enviado el 10 dic 2026.
- [x] **Eventos reales** (10 dic 2026): los 6 del seed (inventados) quedaron ocultos (`is_public = false`, respaldo en `/var/backups/vallarta/events-seed-20261210.json`, se borra a los 14 días con el resto). Cargados 35 eventos corroborados en el navegador: 22 con fecha (de las Fiestas Guadalupanas a la Banderas Bay Regatta) y 13 que se repiten (Art Walk, Art & Market de la Marina, mercados de Olas Altas, La Cruz, Sayulita, San Pancho, Bucerías, Nuevo Vallarta y Punta de Mita, Movie Picnic, Home Tours). Base: columnas `slug`, `*_es`, `*_en` y `verified_at` en `events` (`supabase/schema/2026-12-10-eventos.sql`); `title`/`description` siguen en inglés para la app. Pendientes con la razón en `data/eventos/pendientes.json` (Vallarta Pride 2027, carnaval, Semana Santa… sin fecha publicada todavía). **Hay que sumar eventos cada mes** (`data/eventos/LEEME.md`). **17 dic 2026:** revisados enero a marzo de 2027. Enero ya tenía 8 eventos; se sumó la Peacock Gala del Jardín Botánico (20 feb, `data/eventos/2027-01-temporada.json`). A pendientes, por tener solo fechas de agregadores: Maratón Puerto Vallarta 2027 (¿11 o 18 abr?), XI Feria Internacional de la Lectura y Banderas Bay Music Festival. Siguen sin fecha oficial Vallarta Pride 2027, el carnaval, Festival Sayulita y el festival de San Pancho.
- [x] **Fechas de los eventos** (28 dic 2026): sin la medianoche falsa y con todos los días, también en los datos para Google. Detalle y lo que quedó pendiente: [`web/analitica.md`](web/analitica.md), revisión del 28 dic.
- [x] **Guías de San Valentín y Semana Santa 2027, y 12 eventos con preguntas** (29 dic 2026): publicadas en los dos idiomas, con los eventos corregidos en la base (respaldo de antes: `/var/backups/vallarta/events-antes-20261229.json`). Fuentes: [`web/plan-temporada-alta.md`](web/plan-temporada-alta.md); páginas que cambiaron: [`web/analitica.md`](web/analitica.md).
- [x] **Enlace a Guanajuato Mágico** (2 ene 2027, publicado): `/guias` nombra ya a los otros cuatro sitios de la familia, en los dos idiomas.
- [x] **Tres eventos y dos guías más** (31 dic 2026, publicado): Banderas Bay Music Festival, Soleita Festival y Three Hens and a Rooster, en `data/eventos/`, y las guías `/guias/vallarta-pride` y `/guias/restaurant-week-puerto-vallarta`, las dos sin fecha de 2027 porque no es oficial. En la base se crearon solo esos tres; los demás eventos no se tocaron. Fuentes y cuándo revisar: [`web/plan-temporada-alta.md`](web/plan-temporada-alta.md).
- [x] **Sello y agenda para negocios** (29 dic 2026, publicado): `/para-negocios#sello`. La agenda es `/widget` (`/en/widget`): clima de tres días de MET Norway y los próximos eventos, sin JavaScript. El sello sale de `scripts/marca/gen_sello.py`. Las visitas que mande cada negocio salen en Umami con `utm_source=widget` y su nombre en `utm_campaign`. El texto del enlace es solo la marca, por las reglas de Google. No se ofrece nada a cambio de ponerlo.
- [x] Guías nuevas (10 dic 2026): Dónde comer, Vida nocturna y Supermercados, farmacias y emergencias (en "Planea"), en los dos idiomas y en el menú.
- [x] **Páginas de destino reforzadas para Google** (17 dic 2026): preguntas frecuentes con `FAQPage` y descripción propia en los 23 destinos (primero los nueve con más impresiones, luego el resto), "Cómo llegar a…" como encabezado y guías relacionadas en todos. Detalle, fuentes y siguientes candidatos: [`web/destinos-seo.md`](web/destinos-seo.md). Revisar posiciones a mediados de enero.
- [x] Versión en inglés de todo el sitio (6 dic 2026).
- [ ] Revisar las traducciones con alguien nativo, sobre todo las guías que más visitas reciban.
- [ ] Logo definitivo (el actual es provisional: sol poniéndose en el mar).

### Panel

- [x] *Root Directory* = `web-admin` en Vercel (6 dic 2026).

### App (de `lanzamiento.md`)

- [ ] Revocar el token `sbp_…` usado en una sesión anterior.
- [ ] SMTP propio para Auth (el integrado manda 2 correos por hora).
- [ ] Llave APNs y proteger `send-push-notification`.
- [ ] Ícono definitivo.
- [ ] Android (fase 2 del plan).
