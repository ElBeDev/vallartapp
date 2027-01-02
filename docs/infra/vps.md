# Mudanza a VPS: sitio y panel fuera de Vercel

> **Desde el 23 dic 2026 esto corre en el VPS de turismo** (`root@72.60.173.175`, compartido con Tequis, Valle de Bravo, Huatulco, Guanajuato y el panel de números), con las mismas carpetas, puertos, PM2 y contenedores. Lo que cambió: la entrada es **Caddy** (`/etc/caddy/sites/vallarta.caddy`), sin nginx ni certbot, y Node es el 24. Donde abajo diga nginx, certbot, Suki o `72.61.127.60`, es historia. Mudanza: [`mudanza-vps-turismo.md`](mudanza-vps-turismo.md).

Fecha: 7 de diciembre de 2026. Plan y registro de la mudanza del sitio público (`web/`) y del panel (`web-admin/`) de Vercel al VPS de Hostinger donde ya corre **Suki App**.

**Regla número uno: no tirar Suki.** Todo lo de Vallarta va aparte (carpetas, puertos, procesos, archivos de nginx) y cada cambio que toque algo compartido (nginx, firewall, memoria) se prueba antes de aplicarlo.

---

## 1. El servidor

| | |
| --- | --- |
| Acceso | `ssh vps` (alias en `~/.ssh/config`: `root@72.61.127.60`, llave `~/.ssh/id_rsa`) |
| Sistema | Ubuntu 24.04, 1 vCPU (AMD EPYC), 3.8 GB de RAM, 48 GB de disco |
| Ya instalado | nginx 1.24, certbot, Node 22, PM2, PostgreSQL 16 |
| Lo de Suki (no tocar) | nginx `sites-enabled/phpcontrol` (`suki-app.com`), PM2 `phpcontrol-backend` en el puerto 3000, base `phpcontroldb`, `/var/www/phpcontrol`, respaldo diario a las 2:00 (`crontab`) |

## 2. Cómo queda

```
                        nginx (80/443, certificados de certbot)
   ┌──────────────────────────────┼───────────────────────────────┐
suki-app.com          puertovallartamagico.com          panel.puertovallartamagico.com
   │                  (www y vallartamagico.tech              │
   ▼                   redirigen aquí)                        ▼
PM2 phpcontrol-backend        │                    PM2 vallarta-panel
:3000 (sin cambios)           ▼                    127.0.0.1:3011 (web-admin/)
                     PM2 vallarta-web
                     127.0.0.1:3010 (web/)
                              │
                              ▼
                 Supabase (la misma base de la app iOS)
```

| Pieza | Dominio | Proceso PM2 | Puerto (solo local) |
| --- | --- | --- | --- |
| Sitio público | `puertovallartamagico.com` (+ `www`, `vallartamagico.tech`, `www.vallartamagico.tech` → 301) | `vallarta-web` | 3010 |
| Panel | `panel.puertovallartamagico.com` | `vallarta-panel` | 3011 |

- Los datos están **en el mismo VPS** desde el 7 dic 2026: backend compatible con Supabase en Docker, publicado en `https://api.puertovallartamagico.com` (ver [`backend-vps.md`](backend-vps.md)).
- Las apps escuchan solo en `127.0.0.1`: desde fuera solo se llega por nginx.

### Carpetas en el VPS

```
/var/www/vallarta/
├── releases/web-<fecha>/      # cada versión del sitio, ya compilada
├── releases/panel-<fecha>/    # cada versión del panel
├── web   -> releases/web-…    # enlace a la versión en línea
├── panel -> releases/panel-…
└── ecosystem.config.cjs       # PM2: cómo arrancar las dos apps
/etc/vallarta/
├── web.env                    # variables del sitio (Supabase pública, afiliados, NEXT_PUBLIC_*)
└── panel.env                  # variables del panel (incluye la service role de Supabase): chmod 600
/etc/nginx/sites-available/vallarta  (+ enlace en sites-enabled)
```

Cada despliegue compila en una carpeta nueva y solo al final cambia el enlace y recarga PM2. Si la compilación falla, la versión en línea ni se entera. Se guardan las últimas 3 versiones para regresar a una con solo cambiar el enlace.

## 3. Riesgos y cómo se evitan

| Riesgo | Qué se hace |
| --- | --- |
| Compilar Next.js se acaba la memoria (1 vCPU, 3.8 GB, sin swap) y tumba a Suki | Swap de 4 GB **antes** de compilar. Compilación con `nice -n 19 ionice -c3` y `NODE_OPTIONS=--max-old-space-size=1536`. Se compila una app a la vez |
| Un error en nginx tumba todos los sitios | El sitio de Vallarta va en su propio archivo. Siempre `nginx -t` antes de `systemctl reload nginx` (recargar, nunca reiniciar) |
| Pedir `puertovallartamagico.com` antes de que exista su bloque en nginx mostraría Suki (es el único sitio con 443) | El bloque de nginx se crea **antes** de cambiar el DNS |
| Firewall: cerrar algo que Suki usa | Se permiten 22, 80 y 443. El 3000 de Suki hoy se ve desde fuera, pero todo su tráfico entra por nginx (`/api`, `/auth`, `/webhook`, `/health` → 127.0.0.1:3000). Antes de cerrarlo se revisa que nada llame a `IP:3000`. Si hay duda, se deja abierto y se apunta como pendiente |
| Unos minutos sin HTTPS al cambiar el DNS (el certificado se pide cuando el dominio ya apunta al VPS) | TTL de 300 s y certbot justo después del cambio. Mientras el DNS se propaga, quien todavía resuelva a Vercel sigue viendo el sitio en Vercel (no se quita de Vercel hasta el final) |
| Perder variables de entorno | Se bajan de Vercel con `vercel env pull` directo al servidor; nunca pasan por el repo ni por el chat |
| La app iOS enlaza a `vallartapp.vercel.app/privacy`, `/terms`, `/support`, `/business/login` (Apple las revisa) | `vallartapp.vercel.app` se queda como **redirección 301** al panel nuevo con la misma ruta, hasta que una versión nueva de la app use `panel.puertovallartamagico.com` (ver sección 6) |

## 4. Pasos

1. [x] **Swap de 4 GB** (`/swapfile`, `vm.swappiness=10`), persistente en `/etc/fstab`.
2. [x] **Firewall (ufw):** permitir 22, 80 y 443; activar. Comprobar que `suki-app.com` y `ssh vps` siguen respondiendo.
3. [x] **Carpetas y variables:** `/var/www/vallarta`, `/etc/vallarta/web.env` y `panel.env` (de Vercel, `chmod 600`).
4. [x] **Script de despliegue** `scripts/deploy-vps.sh` (en el repo): sube el código con rsync, compila en una carpeta nueva, cambia el enlace, recarga PM2, revisa que responda y, si no, regresa a la versión anterior.
5. [x] **Primer despliegue del sitio** (`vallarta-web`, :3010) y prueba local en el VPS (`curl 127.0.0.1:3010`).
6. [x] **Primer despliegue del panel** (`vallarta-panel`, :3011) y prueba local.
7. [x] **nginx:** `sites-available/vallarta` con los cuatro dominios del sitio y el del panel, en el puerto 80. `nginx -t`, `reload`. Prueba con `curl --resolve` (sin tocar el DNS).
8. [x] **DNS en Hostinger:** `A @` y `www` de `puertovallartamagico.com`, `A` de `panel`, y `A @`/`www` de `vallartamagico.tech` → `72.61.127.60`.
9. [x] **HTTPS:** `certbot --nginx` para cada dominio, con redirección de http a https.
10. [x] **Comprobar en línea:**
    - Portada, `/en`, guías, fichas, `/ir/x/...`, `/reservar`, sitemap y robots.
    - Redirecciones de `www` y del `.tech`.
    - Panel (login).
    - Suki sigue arriba.
11. [x] **Vercel** (falta quitar los dominios de la cuenta, ver registro):
    - `vallarta-web`: quitar los dominios y desconectar Git. Ya no se usa.
    - `vallartapp`: reemplazarlo por una redirección 301 a `panel.puertovallartamagico.com` y desconectar Git.
12. [x] **Docs:** `PROYECTO.md`, `CLAUDE.md` (un push a `main` ya **no** publica nada), `plan-afiliados.md` (las variables viven en `/etc/vallarta/web.env`).
13. [ ] **Supabase (cuando vuelva):** agregar `https://panel.puertovallartamagico.com` en *Auth → URL Configuration* (Site URL / Redirect URLs) para el login del panel y del portal de negocios.

## 5. Cómo publicar después de la mudanza

```bash
# Desde la raíz del repo, en la Mac:
scripts/deploy-vps.sh web      # el sitio
scripts/deploy-vps.sh panel    # el panel
```

Para cambiar una variable (por ejemplo una plantilla de afiliado): editar `/etc/vallarta/web.env` en el VPS y volver a publicar. Las `NEXT_PUBLIC_*` se fijan al compilar; las demás basta con `pm2 reload vallarta-web --update-env`, pero publicar de nuevo es lo seguro.

Regresar a la versión anterior: `ssh vps 'ln -sfn /var/www/vallarta/releases/<anterior> /var/www/vallarta/web && pm2 reload vallarta-web'`.

## 6. Pendiente fuera del VPS

- **App iOS:** en la próxima versión, cambiar en `ios/VallartApp/AppConfig.swift` las URLs de `vallartapp.vercel.app` a `panel.puertovallartamagico.com`, y en App Store Connect la URL de privacidad y soporte. Mientras tanto, la redirección de Vercel las mantiene vivas.
- **Publicar al hacer push** (opcional): una GitHub Action que corra el mismo script con una llave de despliegue.

## 7. Registro

| Fecha | Qué se hizo |
| --- | --- |
| 7 dic 2026 | Revisión del VPS (solo lectura) y este plan |
| 7 dic 2026 | **Mudanza hecha.** Swap de 4 GB; ufw con 22/80/443 (el 3000 de Suki ya no se ve desde fuera: todo su tráfico entraba por nginx); `/etc/vallarta/{web,panel}.env`; sitio en PM2 `vallarta-web` (compiló en ~2 min) y panel en `vallarta-panel`; nginx `sites-available/vallarta`; DNS a `72.61.127.60`; certificados de certbot para los 5 nombres. Suki respondió 200 en cada paso |
| 7 dic 2026 | Vercel: `vallarta-web` desconectado de GitHub; `vallartapp` desconectado y reemplazado por una redirección 308 a `panel.puertovallartamagico.com` (comprobado: `/privacy`, `/terms`, `/support`, `/business/login`). **Pendiente del dueño:** quitar `puertovallartamagico.com` y `vallartamagico.tech` de la cuenta de Vercel (el CLI pide aprobación humana); no afecta el tráfico |
| 22 dic 2026 | Vercel: `vallartamagico.tech` y `www.vallartamagico.tech` quitados del proyecto `vallarta-web` desde el panel (llegó un aviso de "misconfigured domains"). `puertovallartamagico.com` ya no estaba en Vercel. Comprobado: el `.tech` sigue redirigiendo con 301 desde el VPS y `vallartapp.vercel.app/privacy` sigue con su 308 al panel |
| 22 dic 2026 | Vercel: `vallartamagico.tech` borrado también de la cuenta (Domains; 0 alias relacionados). Ya no queda en Vercel ningún dominio de Vallarta Mágico. El `.tech` sigue registrado en Hostinger y redirigiendo desde el VPS |
| 28 dic 2026 | **Fotos ya hechas en varios tamaños.** La web pasaba de 700 MB al achicarlas y PM2 la reiniciaba. Ahora se hacen en la Mac y `deploy-vps.sh web` las sube listas. Detalle: [`../web/analitica.md`](../web/analitica.md), revisión del 28 dic. |
| 25 dic 2026 | **Next 16.5.3 en el sitio y el panel, por seguridad.** El sitio usaba la 16.3.4 y el panel la 16.1.6, con fallas críticas publicadas (ejecución de código en el optimizador de imágenes, entre otras). También React 19.2.8 y dependencias del panel; `npm audit` queda en cero. Se compiló en la Mac, se comparó página por página con lo que estaba en línea y se publicó con `scripts/deploy-vps.sh panel` y `web` (versiones `panel-20261225-142838` y `web-20261225-142955`). Comprobado: 718 de 718 páginas del sitemap, `/contenido/v1/`, API, login, las páginas que revisa Apple y que el panel pide sesión. No se probó entrar al panel con una cuenta. Para regresar, la versión anterior sigue en `releases/` |
| 25 dic 2026 | El servidor recibió un tercer sitio, Valle de Bravo Mágico (`valle-web`, puerto 3030, `/etc/caddy/sites/valle.caddy`). No se tocó nada de Vallarta |
| 2 ene 2027 (UTC) | Revisión: en el mismo servidor ya están también Huatulco Mágico (`huatulco-web`, `/etc/caddy/sites/huatulco.caddy`), Guanajuato Mágico (`guanajuato-web`, `/etc/caddy/sites/guanajuato.caddy`) y el panel de números (`stats-web`, `/etc/caddy/sites/stats.caddy`) |

### Lo que se aprendió (para no repetirlo)

- **Vercel no deja bajar las variables "Sensitive"**: `vercel env pull` las trae como `[SENSITIVE]`. Hubo que rehacer `web.env` con los valores conocidos (plantillas de afiliado, URL y llave pública de Supabase). La *service role* del panel sí bajó bien. **La fuente de verdad ahora son los archivos de `/etc/vallarta/`.**
- **No mandar `X-Forwarded-Proto` al sitio.** Con ese encabezado, el rewrite interno de `proxy.ts` (`/` → `/es`) Next lo trata como externo, intenta `https://localhost:3010` y la página da 500. Sin él funciona. Las canónicas no cambian, porque salen de `NEXT_PUBLIC_SITE_URL`.
- **certbot junta nombres en un bloque** y puede dejar un dominio con el certificado de otro (`www.puertovallartamagico.com` quedó con el del `.tech` y no conectaba). El archivo de nginx se reescribió a mano con un bloque por certificado. Copia en el repo: `scripts/vps/nginx-vallarta.conf`.
- **SSH se corta a veces en comandos largos.** Para tareas largas en el servidor, usar `systemd-run` o `nohup` y leer el log después.

### Caché de compilación (7 dic 2026)

`rsync --exclude .next` no borra la `.next` que ya estaba en `/var/www/vallarta/src/<app>/`, y `deploy-vps.sh` la copiaba a cada versión nueva. Con esa caché vieja de Turbopack la compilación de la web falló con "next/font/google queries have exactly one entry" (en local compilaba bien). El script ahora borra `$REL/.next` antes de compilar.
