# VallartApp / Vallarta Mágico — Registro del proyecto

Última actualización: 6 de diciembre de 2026.

Este archivo es el registro de todo lo que hay en el proyecto: qué piezas lo forman, dónde vive cada una, cómo se conectan, qué está hecho, qué falta y las decisiones tomadas. Si algo cambia, se actualiza aquí.

---

## 1. Qué es

Una guía en español de toda la Bahía de Banderas (Puerto Vallarta y la Riviera Nayarit) con dos caras que comparten la misma base de datos:

| Pieza | Qué es | Dónde vive | Estado |
| --- | --- | --- | --- |
| **App iOS** | VallartApp, SwiftUI + Supabase | `ios/` | En App Store ([enlace](https://apps.apple.com/mx/app/vallartapp/id6825114276)) |
| **Panel** | Administración de lugares, eventos, negocios y avisos; también sirve privacidad, términos y soporte de la app | `web-admin/` | En Vercel: https://vallartapp.vercel.app |
| **Sitio público** | **Vallarta Mágico** (la marca, como Tequis Mágico): la guía web de Puerto Vallarta para Google, con botones de reserva de afiliado | `web/` | En línea en **https://vallartamagico.tech** (dominio provisional, desde el 6 dic 2026) |
| **Base de datos** | Supabase (Postgres + Auth + Storage) | `supabase/` (migraciones y seed) | ⚠️ Ver sección 8 |

El modelo copia a Tequis Mágico (`/Volumes/work/tequisMagico`): app + panel + sitio público en un solo repo, y el sitio lee los mismos datos que la app para no capturar nada dos veces.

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
│   └── add_files.rb, generate_pbxproj.py   # Utilidades viejas del .pbxproj
├── web-admin/              # Panel Next.js 16.1 (Vercel)
│   ├── src/app/(admin)/    # dashboard, listings, events, notifications, business-owners
│   ├── src/app/business/   # Portal de negocios (login, mi ficha, fotos, reseñas, analítica)
│   ├── src/app/(legal)/    # privacy, terms, support  ← la app enlaza aquí, NO MOVER
│   └── scripts/            # Seeds y utilidades de datos (.mjs, usan el node_modules del panel)
├── web/                    # Sitio público Next.js 16.3 (ver sección 4)
├── supabase/               # migrations/, functions/send-push-notification, seed.sql
└── docs/
    ├── PROYECTO.md         # ← este archivo
    ├── lanzamiento.md      # Checklist de lanzamiento de la app 1.0
    ├── app-ios/            # roadmap.md y workflow.md de la app
    └── web/plan-de-la-web.md
```

Antes del 6 dic 2026 el panel vivía en la raíz del repo y el proyecto Xcode también. Se movieron con `git mv` (el historial se conserva).

---

## 3. Cómo se conectan

```
                ┌──────────────── Supabase ────────────────┐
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
- **La web solo lee**, con la llave pública (publishable). Las políticas RLS (`supabase/migrations/20261020_rls_hardening.sql`) dejan leer `listings` y `events` a cualquiera; escribir solo a admins.
- **El panel sirve las páginas legales de la app.** `ios/VallartApp/AppConfig.swift` apunta a `https://vallartapp.vercel.app/privacy`, `/terms`, `/support` y `/business/login`. Apple revisa esas URLs: no se pueden romper.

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
- Bloque verde del **mapa interactivo**, accesos de "Planea tu viaje", invitación a la app.
- Pie con esquinas redondeadas y la palabra **"Vallarta" gigante** en mango.

Paleta (`web/app/globals.css`): arena `#f6f4ef` (fondo), noche `#0e1a2b` (texto/secciones oscuras), mango `#f2941a` (botones), selva `#1d5945`, bugambilia `#a3245e`, mar `#0b5c84`. Tipografías: Bricolage Grotesque (títulos) y Figtree (texto), de Google Fonts vía `next/font`.

### Páginas (69 generadas en el build)

| Ruta | Qué es | Datos |
| --- | --- | --- |
| `/` | Portada | Editorial + recomendados y eventos de la base |
| `/destinos`, `/destinos/[slug]` | 23 destinos en 6 regiones (Puerto Vallarta, Nayarit sur, Nayarit norte, Solo en lancha, Islas Marietas, Sierra) | Editorial (`lib/destinations.ts`) + lugares y eventos de esa zona |
| `/que-hacer`, `/que-hacer/[categoria]` | 9 categorías con filtro por destino | Base (`listings`) |
| `/lugar/[slug]` | Ficha de cada lugar: fotos, info, mapa, botones de reserva | Base |
| `/eventos`, `/eventos/[slug]` | Calendario por mes | Base (`events`) |
| `/guias`, `/guias/[slug]` | 6 artículos + 6 guías por perfil | Editorial (`lib/articles.ts`) + lugares relacionados |
| `/rutas`, `/rutas/[slug]` | 4 rutas con paradas | Editorial |
| `/planea`, `/planea/[slug]` | Cómo llegar, traslados del aeropuerto, cuándo ir (tabla de clima), moverse, consejos | Editorial |
| `/mapa` | Mapa con destinos y todos los lugares | MapLibre + OpenFreeMap (gratis, sin llave) |
| `/para-negocios` | Paquetes Básica / Destacada / Portada | Editorial |
| `/app` | Página de la app | — |
| `/creditos` | Autor y licencia de cada foto | `lib/photos.ts` |
| `/privacidad` | Aviso de privacidad del sitio, con la sección de enlaces de afiliado que pide CJ | Editorial |
| `/planea/traslados` | Del aeropuerto al hotel, con traslados y autos de afiliado | Editorial + `lib/enlaces.ts` |
| `/ir/x/[clave]` | Redirige tours, traslados y autos de `lib/enlaces.ts` con afiliado | — |
| `/reservar` | Redirige a Booking con afiliado (lo usa el buscador) | — |
| `/ir/[lugar]/[canal]` | Redirige cada botón de una ficha (booking, whatsapp, web, instagram, mapa) | — |
| `/sitemap.xml`, `/robots.txt` | SEO | — |

Las 12 páginas para Google del plan están cubiertas: tour a Islas Marietas, dónde hospedarse, todo incluido, Sayulita (destino), cómo llegar a Yelapa, ballenas, con niños, en pareja, pet friendly, Vallarta en 3 días (ruta), San Sebastián del Oeste (destino) y playas de la Riviera Nayarit. Además: LGBT+, presupuesto bajo y luna de miel.

### Archivos clave

| Archivo | Para qué |
| --- | --- |
| `lib/site.ts` | Nombre, URL, enlace a la App Store, URL del panel, correo de contacto |
| `lib/data.ts` | Lectura de Supabase, categorías, mapeo de zonas → destinos, slugs |
| `lib/destinations.ts` | Los 23 destinos (texto, foto, cómo llegar, coordenadas) |
| `lib/articles.ts` | Guías, rutas, "Planea tu viaje" y la tabla de clima |
| `lib/photos.ts` | Catálogo de fotos con autor y licencia |
| `lib/afiliados.ts` | Plantillas de afiliado `AFFILIATE_<PLATAFORMA>` (mismo sistema que Tequis) y búsquedas de Booking/Expedia |
| `lib/enlaces.ts` | Los 38 enlaces de tours, traslados y autos, y en qué destino, guía o ruta va cada uno |
| `lib/cta.ts` | Qué botones lleva cada ficha y a dónde mandan |
| `lib/nav.ts` | Menú principal |

### Monetización ya conectada

Plan completo, estado de cada programa y enlaces para darse de alta: **[`web/plan-afiliados.md`](web/plan-afiliados.md)**.

- **Hoteles:** buscador de Booking (portada, destinos, guías, categoría hoteles) y en cada ficha de hotel "Ver precios en Booking.com" + "Comparar en Expedia". En cada destino, "compara hoteles en Expedia".
- **Tours:** 38 enlaces verificados de Civitatis, GetYourGuide y Viator, por destino, guía, ruta y en las fichas de tours, lanchas y playas.
- **Traslados y autos:** `/planea/traslados` con Civitatis (12 % hasta el 31 ene 2027), Suntransfers, Booking, Discover Cars y Expedia.
- **Negocios:** WhatsApp con un mensaje que dice que llegaron por la guía, sitio web y Maps.
- **Fichas pagadas:** `is_premium` / `is_featured` van primero con etiqueta.
- **Las cuentas son las de Tequis Mágico** (CJ/Booking, Suntransfers, Expedia, Civitatis, GetYourGuide): solo falta registrar el sitio nuevo en cada una y poner las plantillas. Viator se abre de cero.

Sin plantilla los enlaces funcionan pero no pagan comisión.

### Fotos

36 fotos de Wikimedia Commons con licencia libre (CC BY, CC BY-SA, CC0, dominio público), bajadas a `web/public/fotos/` a 1600 px (12 MB en total). Cada una tiene autor, licencia y enlace en `lib/photos.ts`, y todas se listan en `/creditos`. Misma regla que Tequis: nada de Google Maps ni fotos de terceros sin licencia. Las fotos de los lugares salen de la base (las mismas de la app).

### Variables de entorno (`web/.env.example`)

| Variable | Para qué |
| --- | --- |
| `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` | Leer la base (la misma llave pública de la app) |
| `NEXT_PUBLIC_SITE_URL` | Dominio del sitio (canónicas, sitemap, robots). Hoy `https://vallartamagico.tech` |
| `NEXT_PUBLIC_SITE_NAME` | Nombre del sitio; cambia logo, títulos y textos de golpe |
| `NEXT_PUBLIC_PANEL_URL` | Dónde está el panel (aviso de privacidad, portal de negocios) |
| `AFFILIATE_BOOKING`, `AFFILIATE_EXPEDIA`, `AFFILIATE_CIVITATIS`, `AFFILIATE_GETYOURGUIDE`… | Plantillas de afiliado (formato en `web/plan-afiliados.md`) |

### Si Supabase no responde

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

| Pieza | Dónde | Cómo |
| --- | --- | --- |
| Panel | Vercel, proyecto `vallartapp` | Automático con cada push a `main` (*Root Directory = `web-admin`*, puesto el 6 dic 2026). Si un build falla, la versión publicada anterior sigue en línea. |
| Sitio público | Vercel, proyecto **`vallarta-web`** (cuenta de elbedev, aparte del panel). Dominio `vallartamagico.tech` (+ `www` que redirige con 308) | Automático con cada push a `main` (*Root Directory = `web`*). Las variables de la sección 4 ya están en Vercel (Production, Preview y Development). Si cambias una variable, hay que volver a publicar (Redeploy en Vercel o un push) |
| App | App Store Connect | Scripts de `ios/scripts/` |

Los dos proyectos de Vercel tienen *Ignored Build Step* = `git diff --quiet HEAD^ HEAD -- .`: un push que no toca `web/` no reconstruye el sitio, y uno que no toca `web-admin/` no reconstruye el panel.

### Sitio público: dominio y DNS

- **Dominio:** `vallartamagico.tech`, registrado en Hostinger. Los DNS se quedan en Hostinger (nameservers `dns-parking.com`), no en Vercel.
- **Registros en Hostinger:** `A @ → 216.198.79.1` y `64.29.17.1`, `CNAME www → cef4b845409bc7cf.vercel-dns-017.com.` (los que recomienda Vercel para este proyecto). Se dejaron los de correo que puso Hostinger (`MX 0 .`, SPF `-all`, DMARC `reject`): el dominio **no manda ni recibe correo**. Si algún día se quiere correo `@vallartamagico.tech`, hay que cambiar esos tres.
- **www:** en Vercel, `www.vallartamagico.tech` redirige con 308 a `vallartamagico.tech`.
- **HTTPS:** el certificado lo emite Vercel solo.

**Para cambiar al dominio definitivo:**
1. Comprarlo y, en Vercel → `vallarta-web` → Domains, agregarlo (y su `www`) con los registros que pida.
2. Cambiar `NEXT_PUBLIC_SITE_URL` en Vercel (y `NEXT_PUBLIC_SITE_NAME` si cambia la marca) y volver a publicar (Redeploy en Vercel). El valor por defecto está en `web/lib/site.ts`.
3. Dejar `vallartamagico.tech` en el proyecto con redirección 301/308 al nuevo, para no perder Google ni enlaces.
4. Actualizar la URL del sitio en cada programa de afiliados (CJ, Civitatis, GetYourGuide, Expedia, Viator). Los enlaces siguen pagando: el id va en el enlace, no en el dominio.
5. Search Console: agregar el dominio nuevo y usar *Cambio de dirección*.

---

## 7. Decisiones tomadas

| Fecha | Decisión | Por qué |
| --- | --- | --- |
| 6 dic 2026 | Monorepo `ios/` + `web-admin/` + `web/` + `supabase/` + `docs/` | Igual que Tequis Mágico; cada pieza con su propio `package.json` |
| 6 dic 2026 | La web lee directo de Supabase con la llave pública | Es la misma base de la app; no hace falta un API intermedio como en Tequis (allá la base está en un VPS sin API pública) |
| 6 dic 2026 | **La marca es Vallarta Mágico; el lugar es Puerto Vallarta** (igual que Tequis Mágico / Tequisquiapan). El nombre va en una sola variable (`NEXT_PUBLIC_SITE_NAME`) | Decisión del dueño. Sigue el riesgo de la operadora de tours que ya usa "Vallarta Mágico" y su dominio (ver plan): revisar el IMPI antes del logo final |
| 6 dic 2026 | Español primero, sin prefijo de idioma | El público principal es el turista mexicano; el inglés de las 5 páginas top va en la fase 3 |
| 6 dic 2026 | Fotos editoriales solo de Wikimedia Commons con crédito | Misma regla de licencias que Tequis |
| 6 dic 2026 | Salidas de las fichas por `/ir/` y del buscador por `/reservar` | El id de afiliado vive en el servidor y cada clic se podrá contar en un solo lugar |
| 6 dic 2026 | Afiliados con el mismo sistema de plantillas que Tequis y las mismas cuentas | Una sola contabilidad; solo hay que registrar el sitio en cada programa. Los tours van con Civitatis primero (cuenta activa, en español), luego GetYourGuide y Viator (Vallarta Adventures) |
| 6 dic 2026 | Booking solo en hoteles; la guía LGBT+ va sin buscador de hoteles | Booking prohíbe aparecer junto a contenido de alcohol (misma regla que Tequis) |
| 6 dic 2026 | Dominio provisional **vallartamagico.tech** en Vercel (proyecto `vallarta-web`), DNS en Hostinger | Para publicar y registrar los afiliados ya, mientras se define el nombre. Cambiarlo es una variable y una redirección (sección 6) |
| 6 dic 2026 | Modelo de caché clásico (`revalidate = 300`), sin Cache Components | Igual que Tequis; `revalidate` tiene que ser un número literal |
| 6 dic 2026 | En los textos la ciudad se llama siempre **Puerto Vallarta**, nunca "Vallarta" a secas (la palabra gigante del pie también) | Es su nombre oficial: fundada en 1851 como Las Peñas de Santa María de Guadalupe, municipio y nombre actual desde 1918 en honor a Ignacio L. Vallarta. La ruta pasó a `/rutas/puerto-vallarta-en-3-dias` |

---

## 8. Pendientes y alertas

### ⚠️ Urgente: la base de datos no responde

El 6 dic 2026 el dominio del proyecto de Supabase (`nvubaobivraevlnlpsjr.supabase.co`) no resuelve en DNS (NXDOMAIN, probado con 1.1.1.1 y 8.8.8.8). Lo más probable es que el proyecto esté **pausado** por inactividad (plan gratis). Mientras siga así, **la app publicada en la App Store no carga lugares ni eventos**, el panel no puede leer ni escribir y la web sale solo con el contenido editorial.

Qué hacer: entrar a supabase.com → el proyecto → *Restore/Resume*. Los proyectos gratis pausados se pueden restaurar durante un tiempo limitado, así que conviene hacerlo pronto. Para que no vuelva a pasar: plan Pro, o una tarea programada que haga una lectura cada pocos días.

### Sitio público

- [ ] Restaurar Supabase y revisar el sitio con datos reales (fichas, categorías, mapa con todos los lugares).
- [ ] Revisar si las descripciones de la base están en español o en inglés (la web las muestra tal cual).
- [x] Nombre: **Vallarta Mágico** (6 dic 2026).
- [x] Dominio provisional: **vallartamagico.tech** (Hostinger, comprado el 6 dic 2026, vence el 7 dic 2027).
- [x] Publicado en Vercel (`vallarta-web`) el 6 dic 2026.
- [ ] Dominio definitivo (vallartamagico.com está ocupado por la operadora; ver plan) y revisar la marca en el IMPI. Pasos para cambiarlo en la sección 6.
- [x] `vallarta-web` conectado a GitHub (`ElBeDev/vallartapp`, rama `main`).
- [ ] Afiliados: registrar el sitio en Civitatis, GetYourGuide, CJ y Expedia (cuentas de Tequis), darse de alta en Viator y poner las plantillas. Orden y enlaces en [`web/plan-afiliados.md`](web/plan-afiliados.md).
- [ ] Analítica (Umami como en Tequis) y conteo de clics en `/ir/` y `/reservar`.
- [ ] Google Search Console y Bing Webmaster con el sitemap.
- [ ] Versión en inglés de las 5 páginas top.
- [ ] Logo definitivo (el actual es provisional: sol poniéndose en el mar).

### Panel

- [x] *Root Directory* = `web-admin` en Vercel (6 dic 2026).

### App (de `lanzamiento.md`)

- [ ] Revocar el token `sbp_…` usado en una sesión anterior.
- [ ] SMTP propio para Auth (el integrado manda 2 correos por hora).
- [ ] Llave APNs y proteger `send-push-notification`.
- [ ] Ícono definitivo.
- [ ] Android (fase 2 del plan).
