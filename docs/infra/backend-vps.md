# Backend propio en el VPS: fuera de Supabase

> **Desde el 23 dic 2026 esto corre en el VPS de turismo** (`root@72.60.173.175`, compartido con Tequis, Valle de Bravo, Huatulco, Guanajuato y el panel de números), con las mismas carpetas, puertos, PM2 y contenedores. Lo que cambió: la entrada es **Caddy** (`/etc/caddy/sites/vallarta.caddy`), sin nginx ni certbot, y Node es el 24. Donde abajo diga nginx, certbot, Suki o `72.61.127.60`, es historia. Mudanza: [`mudanza-vps-turismo.md`](mudanza-vps-turismo.md).

Fecha: 7 de diciembre de 2026. Decisión del dueño: **no más Supabase hospedado**. El proyecto `nvubaobivraevlnlpsjr.supabase.co` dejó de responder (NXDOMAIN desde el 6 dic) y con él la app, el panel y las fichas de la web. La base, el login y las fotos pasan al VPS (ver [`vps.md`](vps.md)).

**Regla número uno: no tirar Suki.** Todo va en contenedores aislados, con puertos solo locales.

---

## 1. La idea

La app iOS, el panel y la web hablan con Supabase usando sus librerías (supabase-swift, supabase-js y REST). En vez de reescribir todo, en el VPS corren **las mismas piezas de código abierto** que usa Supabase por dentro:

| Pieza | Para qué | Imagen | Puerto (solo local) |
| --- | --- | --- | --- |
| Postgres | La base (tablas, reglas RLS, funciones) | `supabase/postgres` | 127.0.0.1:54322 |
| GoTrue (Auth) | Cuentas, login con correo, enlace mágico y Apple | `supabase/gotrue` | 127.0.0.1:54399 |
| PostgREST | La API de tablas (`/rest/v1`) | `postgrest/postgrest` | 127.0.0.1:54300 |
| Storage | Fotos de lugares, eventos y avatares (`/storage/v1`), guardadas en disco | `supabase/storage-api` | 127.0.0.1:54350 |

nginx publica todo en **`https://api.puertovallartamagico.com`** con las mismas rutas que Supabase (`/rest/v1`, `/auth/v1`, `/storage/v1`). Para los clientes solo cambian dos cosas: **la URL y la llave**.

```
App iOS ─┐
Panel  ──┼──► https://api.puertovallartamagico.com ──► nginx ──┬─► /rest/v1    → PostgREST ─┐
Web    ──┘                                                     ├─► /auth/v1    → GoTrue    ─┼─► Postgres (contenedor)
                                                               └─► /storage/v1 → Storage   ─┘   /opt/vallarta-backend/volumes
```

No van: Studio (el panel web de Supabase), Realtime, Kong, Analytics ni Edge Functions. La app no los usa, salvo la función de avisos push (paso 9).

## 2. Qué cambia en cada cliente

| Cliente | Antes | Después |
| --- | --- | --- |
| App iOS (**ya cambiado en el código**) | `SupabaseConfig.projectURL` = `https://nvubaobivraevlnlpsjr.supabase.co` y llave `sb_publishable_…` | `https://api.puertovallartamagico.com` y la llave **anon** (JWT) del VPS. `AppConfig.webBaseURL` → `https://panel.puertovallartamagico.com`. **Hace falta una versión nueva en App Store** (la publicada apunta al Supabase muerto) |
| Panel | `NEXT_PUBLIC_SUPABASE_URL`, llave pública y service role de Supabase | Las del VPS, en `/etc/vallarta/panel.env` |
| Web | `SUPABASE_URL` y llave pública | Las del VPS, en `/etc/vallarta/web.env` |

## 3. Datos

- **Esquema:** `supabase/schema/vps-schema.sql`, reconstruido de `seed.sql`, las migraciones y el código de la app, el panel y la web. Varias tablas (`notifications`, `device_tokens`, `admin_users`) y la función `recalculate_rating` se habían creado a mano en el panel de Supabase y no estaban en el repo.
- **Lugares y eventos:** se vuelven a cargar con los scripts de `web-admin/scripts` (`seed*.mjs`, `upload_images.mjs`), que traen los datos y suben las fotos de Wikimedia Commons al Storage del VPS.
- **Lo que se pierde:** cuentas de usuarios, reseñas, favoritos y avisos que hubiera en Supabase, porque no hay respaldo. Si algún día se restaura ese proyecto, se pueden copiar con `pg_dump`.

## 4. Pasos

1. [x] **Docker** en el VPS (`docker.io` y el plugin de compose de Ubuntu). Los contenedores publican sus puertos **solo en 127.0.0.1**, porque Docker se salta ufw.
2. [x] **`/opt/vallarta-backend`**: `docker-compose.yml` con las cuatro piezas, `.env` con secretos nuevos (contraseña de Postgres, `JWT_SECRET`, llaves `anon` y `service_role` firmadas con ese secreto), `chmod 600`. Los scripts de arranque de la base son los del repo oficial de Supabase (`docker/volumes/db`).
3. [x] **Levantar** y comprobar que GoTrue y Storage crearon sus esquemas (`auth`, `storage`). Revisar la memoria de Suki.
4. [x] **Esquema de la app**: aplicar `vps-schema.sql`.
5. [x] **nginx**: `api.puertovallartamagico.com` → las tres rutas, con CORS para el panel. `nginx -t` y `reload`.
6. [x] **DNS** (`A api` → `72.61.127.60`) y **certbot**.
7. [x] **Cargar datos** con los scripts de semilla apuntando al VPS.
8. [x] **Web y panel**: cambiar las variables en `/etc/vallarta/*.env` y publicar con `scripts/deploy-vps.sh`.
9. [x] **Avisos push** (servicio listo; falta la llave): la función `send-push-notification` (Deno) pasa a un servicio pequeño de Node en el VPS (`/functions/v1/send-push-notification`). Necesita la llave `.p8` de APNs.
10. [ ] **App iOS**: cambiar URL y llave, compilar y subir una versión nueva.
11. [ ] **Correo del login** (enlace mágico y código): GoTrue necesita un SMTP. Mientras no haya, las cuentas con correo y contraseña se confirman solas (`MAILER_AUTOCONFIRM`), y el enlace mágico no llega.
12. [x] **Respaldos**: `pg_dump` diario de la base de Vallarta y copia de `volumes/storage`, junto al respaldo de Suki.
13. [x] **Docs**: `PROYECTO.md`, `CLAUDE.md`, `vps.md`.

## 5. Riesgos

| Riesgo | Qué se hace |
| --- | --- |
| Memoria (Suki + sitio + panel + 4 contenedores) | Postgres con parámetros chicos (`shared_buffers` 128 MB). Se mide `free -h` en cada paso. Hay 4 GB de swap |
| Docker se salta ufw con los puertos publicados | Todos los puertos van como `127.0.0.1:…` |
| Exponer la base | Postgres no se publica fuera del VPS. Solo PostgREST/GoTrue/Storage, y solo por nginx con HTTPS |
| La app publicada sigue apuntando al Supabase muerto | No tiene arreglo sin versión nueva: el paso 10 es urgente |
| Secretos | Solo en `/opt/vallarta-backend/.env` y `/etc/vallarta/*.env` (600). Nunca en el repo ni en el chat |

## 6. Registro

| Fecha | Qué se hizo |
| --- | --- |
| 7 dic 2026 | Plan. Viator verificado y plantilla puesta (`pid=P00336538`); los seis programas de afiliados ya cobran |
| 7 dic 2026 | **Backend en línea.** Docker (Ubuntu) y `/opt/vallarta-backend` con `supabase/postgres:17.6.1.136`, `gotrue:v2.199.0`, `postgrest:v14.18`, `storage-api:v1.98.7` (~250 MB de RAM en total). Secretos nuevos generados en el servidor. `api.puertovallartamagico.com` con certificado. Esquema aplicado (8 tablas, 2 buckets: `listings`, `photos`). Datos: 23 lugares y 6 eventos de `seed.sql` + 99 de `seed_restaurants.mjs`, `seed_bars.mjs` y `seed.mjs` (`web-admin/scripts/cargar_vps.mjs`) = **122 lugares**. Fotos: las que no tenían, o tenían nombres de íconos de iOS o URLs rotas de Unsplash, usan las fotos con licencia del sitio (`puertovallartamagico.com/fotos/…`). Web y panel apuntan a la API nueva. Servicio de push `vallarta-push` en `/functions/v1/`. Respaldo diario a las 2:30 (`/etc/cron.d/vallarta-backup` → `/var/backups/vallarta`, 14 días). La app iOS ya apunta a la API nueva en el código y compila. Suki respondió bien en cada paso |
| 7 dic 2026 | **Migración de fichas** (`supabase/schema/2026-12-07-fichas.sql`, también sección 7 de `vps-schema.sql`): `slug` y `ref_code` en las 122 (los slugs coinciden con las URLs que ya publicaba la web), `description_es`/`_en`, `photo_credits`, `content_verified`/`verified_at`, `operator`, `facebook` y la tabla `listing_links` (lectura pública, escribe el admin; Booking solo en hoteles). Zonas unificadas a rawValue y calificaciones copiadas en 0. Respaldo previo: `/var/backups/vallarta/listings-antes-fichas-20261207.sql` |

### Lo que se aprendió

- **La imagen `supabase/postgres` 17 crea `auth.uid()`, `auth.role()` y `auth.email()` a nombre de `postgres`**, y GoTrue no arranca ("must be owner of function uid"). Se pasaron las funciones y tablas de `auth` a `supabase_auth_admin`.
- **`roles.sql` del repo oficial se detiene en roles que esta imagen ya no trae** (`pgbouncer`, `supabase_functions_admin`), y `supabase_storage_admin` se queda sin contraseña. Se quitaron esas líneas y se pusieron las contraseñas a mano.
- **Wikimedia limita las descargas desde el VPS** (HTTP 429). Para fotos de relleno se usan las del sitio.
- **A `supabase_storage_admin` le faltaba `GRANT anon, authenticated, service_role`** (otra línea que se saltó al cortar `roles.sql`): Storage no podía hacer `SET ROLE` y **ninguna subida de fotos funcionaba**, ni del panel ni de los scripts ("permission denied to set role"). Se dio el 7 dic 2026 y quedó en `vps-schema.sql`, sección 5.
- **Los scripts `seed_hotels.mjs` y los demás de categoría no traían datos** (decían "ver el historial de la terminal"); los que sí tenían usaban la API de administración de Supabase con un token personal escrito en el código.
