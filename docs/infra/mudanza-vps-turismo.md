# Mudanza de Vallarta Mágico al VPS de turismo

Fecha: 23 de diciembre de 2026. Decisión del dueño: pasar todo lo de Vallarta del VPS de Suki (`72.61.127.60`) al VPS de Tequis Mágico (`72.60.173.175`), que se puede ampliar y será el servidor de los sitios de turismo.

**Reglas:**
1. No tirar Tequis Mágico (servidor nuevo) ni Suki (servidor viejo).
2. No borrar nada del servidor viejo: lo de Vallarta se apaga, pero se queda para poder regresar.
3. No se cambia de dominio, de rutas ni de llaves: la app publicada, Google y los afiliados no deben notar nada.
4. Ningún secreto en este archivo, en el repo ni en el chat.

## 1. Qué se mueve

| Pieza | Viejo | Nuevo |
|---|---|---|
| Sitio (`:3010`) y panel (`:3011`) | PM2, `/var/www/vallarta` | Igual. Se copia la versión ya compilada |
| Avisos push (`:54360`) | PM2 | Igual |
| Backend: Postgres, GoTrue, PostgREST, Storage | Docker, `/opt/vallarta-backend` | Igual, con las mismas versiones de imagen |
| Umami (`:3020`) | Docker, imagen propia `vallarta-umami:v3.5.1` | La misma imagen, exportada e importada |
| Variables y secretos | `/etc/vallarta`, `/opt/vallarta-backend/.env` | Igual, con los mismos permisos |
| Entrada web y HTTPS | nginx + certbot | **Caddy**, el que ya usa Tequis |
| Respaldo diario | `/etc/cron.d/vallarta-backup` | Igual |

Puertos de Tequis: 3000, 3100, 3300, 5432. Puertos de Vallarta: 3010, 3011, 3020, 54300, 54322, 54350, 54360, 54399. No chocan.

**Diferencias que hay que cuidar**
- Node 22 en el viejo, Node 24 en el nuevo: se prueba antes de cambiar el dominio.
- Next.js falla con 500 si recibe `X-Forwarded-Proto: https` (ver `scripts/vps/nginx-vallarta.conf`). Caddy lo manda por defecto: hay que quitarlo en el sitio y el panel.
- Docker publica puertos saltándose ufw: todos van en `127.0.0.1`.

## 2. Pasos

### A. Respaldo
- [x] Vallarta: bases `postgres` y `umami`, fotos, secretos, nginx, certificados, versión en línea e imagen de Umami.
- [x] Tequis: base, Umami, fotos, repo de git, `/etc/tequis`, Caddyfile y servicios.
- [x] Copia en la Mac: `/Volumes/work/Turismo/respaldos/2026-12-23/` (fuera de los repos). Comprobar que cada archivo abre.

### B. Montar en el servidor nuevo, sin tocar lo que está en línea
- [x] Instalar Docker y PM2. Comprobar que Tequis sigue respondiendo.
- [x] Copiar archivos, secretos y versión compilada.
- [x] Copiar la base y las fotos (parando la base vieja unos segundos, para que la copia sea consistente).
- [x] Levantar contenedores, sitio, panel y push. Comparar conteos con el viejo.

### C. HTTPS antes del cambio
- [x] El nginx viejo pasa `/.well-known/acme-challenge/` al servidor nuevo, para que Caddy saque los certificados sin haber movido el DNS.
- [x] Agregar Vallarta a Caddy (`caddy validate` antes de `reload`; copia del Caddyfile anterior).
- [x] Probar los seis dominios contra la IP nueva con `curl --resolve`.

### D. Cambio
- [x] Apagar Vallarta en el viejo, copiar base y fotos finales y comparar conteos.
- [x] El nginx viejo reenvía todo a la IP nueva: quien tenga el DNS guardado también llega al servidor nuevo y no se pierde ninguna escritura.
- [x] DNS en Hostinger, `72.61.127.60` → `72.60.173.175`: `@`, `www`, `panel` y `api` de `puertovallartamagico.com`; `@` y `www` de `vallartamagico.tech`. No tocar MX, SPF, DMARC ni TXT.

### E. Dejar todo conectado
- [x] Probar en línea: portada, `/en`, ficha, fotos, `/ir/`, `/reservar`, sitemap, robots, `/contenido/v1/`, API, login, Storage, panel, `/stats`, redirecciones y las páginas que revisa Apple.
- [x] `scripts/deploy-vps.sh` apunta al servidor nuevo; publicar una vez para probarlo.
- [x] Respaldo diario funcionando en el nuevo; quitarlo del viejo.
- [x] Comprobar Tequis y Suki.
- [x] Actualizar `CLAUDE.md`, `PROYECTO.md`, `vps.md`, `backend-vps.md` y los scripts que mencionan el servidor.

## 3. Cómo regresar

Antes del paso D no hay nada que regresar: el sitio sigue en el viejo.

Después del paso D:
1. En el viejo: restaurar `/etc/nginx/sites-available/vallarta` desde `/root/mudanza-2026-12-23/`, `nginx -t` y `reload`.
2. `cd /opt/vallarta-backend && docker compose start`, `docker start vallarta-umami` y `pm2 start vallarta-web vallarta-panel vallarta-push`.
3. DNS de vuelta a `72.61.127.60` (TTL de 300 s).
4. Si ya hubo escrituras en el nuevo, copiar antes la base de regreso.

El viejo se conserva al menos 14 días. **Borrarlo lo decide el dueño.** Sus certificados ya no se renuevan después del cambio de DNS.

## 4. Registro

| Hora (UTC) | Qué se hizo |
|---|---|
| 16:10–16:18 | Respaldos en la Mac. El primer intento salió vacío por un error del script; se vio al verificar y se repitió. Los archivos abren y los volcados se leen |
| 16:16 | Docker 29.1.3, compose 2.40.3 y PM2 6.0.14 en el servidor nuevo, sin reiniciar nada de Tequis |
| 16:19 | Copia en frío de la base y las fotos (21 s de pausa en el viejo) y ensayo completo en el nuevo |
| 16:22 | Certificados de los seis nombres, sacados por Caddy a través del nginx viejo antes de mover el DNS |
| 16:23 | Prueba contra la IP nueva: 714 de 714 páginas del sitemap responden 200; enlaces de afiliado, panel, API y redirecciones iguales al viejo. Registro, login, permisos y subida y lectura de una foto de 6 MB, bien (sobre la copia de ensayo) |
| 16:24:22–16:25:20 | **Corte.** Copia final con conteos iguales: 350 fichas, 42 eventos, 6,111 clics, 192 enlaces, 240 fotos, 1 usuario |
| 16:25 | DNS: los seis registros A a `72.60.173.175`. Correo y TXT sin cambios |
| 16:26 | Respaldo diario instalado y probado en el nuevo; quitado del viejo |
| 16:26–16:29 | `scripts/deploy-vps.sh web` y `panel` publicados en el nuevo |

## 5. Pendiente

- [ ] Los respaldos diarios se guardan en el mismo VPS: hace falta una copia automática fuera (la de la Mac del 23 dic es manual).
- [x] El servidor se reinició el 29 y el 30 dic 2026 (UTC) y todo volvió solo: Docker, PM2 y Caddy. Revisado el 2 ene 2027 (UTC).
- [ ] A partir del 6 ene 2027, si todo va bien: decidir si se borra lo de Vallarta en el servidor de Suki (`/var/www/vallarta`, `/opt/vallarta-*`, `/etc/vallarta`, `/var/backups/vallarta`, `/root/mudanza-2026-12-23`, imágenes de Docker, sitio de nginx y sus certificados). Antes de febrero, para que certbot no intente renovar dominios que ya no apuntan ahí.
- [ ] **Ampliar el VPS** (hoy 1 núcleo y 4 GB). Ya viven ahí cuatro sitios y el panel de números sin ampliarlo. El 2 ene 2027 (UTC) había 2.1 GB de memoria disponible, 15 GB de disco libre y el procesador casi sin uso: por ahora alcanza. La memoria va justa: PM2 reinició `vallarta-web` varias veces entre el 23 y el 25 dic por pasar de 700 MB (`max_memory_restart`). Con Next 16.5.3, `pm2 ls` marca 7 reinicios de `vallarta-web` desde el 30 dic; ahí también cuentan las publicaciones, y falta separar cuáles fueron por memoria.
