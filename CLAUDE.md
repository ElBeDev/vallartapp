# VallartApp — monorepo

App iOS (`ios/`), panel Next.js (`web-admin/`) y sitio público Next.js (`web/`) sobre una sola base: nuestro backend en el VPS, compatible con Supabase (`https://api.puertovallartamagico.com`, ver `docs/infra/backend-vps.md`). Supabase hospedado ya no se usa. El registro completo del proyecto está en [`docs/PROYECTO.md`](docs/PROYECTO.md): actualízalo cuando cambie algo importante (piezas, decisiones, pendientes).

## Convenciones
- Cada app tiene su propio `package.json` y `node_modules`: corre los comandos dentro de `web/` o `web-admin/`, nunca en la raíz.
- La documentación va en `docs/`, en español.
- **El sitio y el panel corren en el VPS de Hostinger** (`ssh vps`, el mismo de Suki App: no tocar lo de Suki). Se publican con `scripts/deploy-vps.sh web|panel`; un push a `main` ya **no** publica nada. Variables en `/etc/vallarta/*.env` del VPS. Detalle en `docs/infra/vps.md`.

## Puntos no obvios
- `web-admin` sirve `/privacy`, `/terms`, `/support` y `/business/login`, y la app (`ios/VallartApp/AppConfig.swift`) enlaza ahí con `vallartapp.vercel.app`: Apple revisa esas URLs. Ese proyecto de Vercel ahora solo redirige (308, misma ruta) a `panel.puertovallartamagico.com`; no lo borres.
- La web (`web/`) solo lee la API con la llave `anon`. Si no responde, `lib/data.ts` devuelve listas vacías y el sitio sale con el contenido editorial; no lances errores desde ahí.
- El esquema de la base es `supabase/schema/vps-schema.sql` (idempotente; se aplica como `supabase_admin` en el contenedor `db` de `/opt/vallarta-backend`). Las migraciones viejas y `seed.sql` son solo historia. Los secretos del backend están en `/opt/vallarta-backend/.env` del VPS, nunca en el repo.
- **Fichas (lugares):** se cargan desde `data/fichas/<categoria>/*.json` con `web-admin/scripts/revisar_fichas.mjs` y `cargar_fichas.mjs` (upsert por `slug`), nunca a mano en la base. `verified_at` solo se pone después de **corroborar en el navegador** (sitio, redes, página en cada plataforma, fotos): Booking, Expedia, Civitatis y Viator bloquean a los scripts. Solo las verificadas van a Google, al sitemap y a "Recomendados". Plan: `docs/datos/plan-de-fichas.md`; Booking: `docs/web/booking-inventario.md`.
- `listings.slug` y `ref_code` (`VM-H001`) los pone la base y no se cambian: el slug es la URL y el `ref_code` va en el sid de cada clic. Las páginas de cada lugar en las plataformas están en `listing_links`, sin parámetros de afiliado; un trigger rechaza Booking fuera de `Hotels`.
- `category` en `listings` es el rawValue del enum de Swift (`"Hotels"`, `"Bars & Nightlife"`…), y `neighborhood` es el rawValue de `Neighborhood` (`"zonaRomantica"`; las filas viejas con el nombre se unificaron el 7 dic 2026). Hay zonas que solo entiende la web (`islasMarietas`, `sierra`…, lista en `data/fichas/LEEME.md`); la app las muestra como Centro hasta que se agreguen al enum. `web/lib/data.ts` normaliza todo.
- En las páginas de `web/`, `export const revalidate` tiene que ser un número literal (300); si se importa de una constante el build falla con "Invalid segment configuration export".
- **La app lee las guías y destinos de `/contenido/v1/{es,en}.json`** (`web/lib/contenido.ts`). Dentro de `v1` solo se agregan campos: quitar o cambiar uno rompe las apps ya instaladas. Después de tocarlo corre `node web/scripts/revisar_contenido.mjs`.
- Las fotos editoriales de `web/` son solo de Wikimedia Commons con licencia libre, con autor y licencia en `web/lib/photos.ts` (salen en `/creditos`).
- Afiliados: plantillas `AFFILIATE_<PLATAFORMA>` (mismo sistema que Tequis, `web/lib/afiliados.ts`) en `/etc/vallarta/web.env` del VPS, nunca en el repo. Los botones salen por `/reservar`, `/ir/[lugar]/[canal]` y `/ir/x/[clave]`; los enlaces de tours, traslados y autos están en `web/lib/enlaces.ts`. Booking solo en hoteles (prohíbe contenido de alcohol). Plan: `docs/web/plan-afiliados.md`.
- La marca es "Vallarta Mágico" (como Tequis Mágico) y el lugar es "Puerto Vallarta". La marca va en `NEXT_PUBLIC_SITE_NAME` / `web/lib/site.ts`: no la escribas a mano en páginas.
- `ios/scripts/*.sh` y `app_store.py` hacen `cd` a `ios/` (su carpeta padre): ahí están el `.xcodeproj` y `build/`.
- En los textos la ciudad es siempre "Puerto Vallarta", no "Vallarta" a secas. Nuevo Vallarta y Marina Vallarta son otros lugares.
- La web está en español (sin prefijo) y en inglés (`/en`, con rutas en inglés). Las páginas viven en `web/app/[lang]/` con carpetas en español y `web/proxy.ts` traduce la URL. Todo link interno va con `href(lang, '/ruta-en-español')` de `web/lib/i18n.ts`; el texto en inglés de destinos, guías y enlaces está en `web/lib/en/`. Si agregas una guía, ruta o "Planea", pon su slug en inglés en `web/lib/en/slugs.ts`.
