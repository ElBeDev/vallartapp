# Analítica del sitio: visitas (Umami) y clics de salida

Desde el 10 dic 2026 puertovallartamagico.com cuenta dos cosas, las dos en nuestro VPS y sin cookies:

1. **Visitas** a las páginas, con **Umami 3.5.1** (código abierto, como en Tequis Mágico).
2. **Clics de salida**: cada botón que manda a Booking, Viator, WhatsApp, etc., en nuestra propia base.

Por qué así y no Google Analytics: no hace falta banner de cookies, no se guarda la IP y los datos se quedan en nuestro servidor. Está explicado en el aviso de privacidad (`/privacidad`, ES y EN).

> **Desde el 25 dic 2026 las visitas entran al Umami único del panel de todos los sitios**, `https://stats.elbedev.cloud` (proyecto `Turismo/panel`), con toda la historia de aquí y el mismo `website_id`. Caddy manda `/stats/script.js` y `/stats/api/send` de `panel.puertovallartamagico.com` a `127.0.0.1:3310`; la web no cambió. El tablero de abajo sigue abierto, pero **solo tiene lo anterior al cambio**. El contenedor `vallarta-umami` se apaga después de dos semanas de comparar.
>
> El panel también copia los clics de salida, con el usuario `stats_lectura` de la base, que solo puede leer `clicks` (`supabase/schema/2026-12-25-stats-lectura.sql`).

## Visitas: Umami

| Qué | Dónde |
| --- | --- |
| Tablero | **https://panel.puertovallartamagico.com/stats** (usuario `admin`; la contraseña la generó el servidor y está en `/etc/vallarta/umami-admin`, `chmod 600`: léela con `ssh root@72.60.173.175 cat /etc/vallarta/umami-admin` y cámbiala en Umami → Configuración → Perfil) |
| Código | `/opt/vallarta-umami/src` en el VPS (tag `v3.5.1` de github.com/umami-software/umami) |
| Imagen | `vallarta-umami:v3.5.1`, construida en el VPS con `--build-arg BASE_PATH=/stats` (la imagen oficial no acepta otra ruta y un subdominio nuevo pedía tocar el DNS) |
| Contenedor | `vallarta-umami` (Docker, `--restart unless-stopped`), en la red `vallarta-backend_default` y publicado solo en `127.0.0.1:3020` |
| Base | Base `umami` con usuario `umami` en el mismo Postgres del backend (contenedor `db`) |
| Variables | `/etc/vallarta/umami.env` (`chmod 600`): `DATABASE_URL` y `APP_SECRET`. Nunca en el repo |
| nginx | `location /stats` en el bloque de `panel.puertovallartamagico.com` (`scripts/vps/nginx-vallarta.conf`) → `127.0.0.1:3020` |
| Sitio en Umami | "Vallarta Mágico" (`puertovallartamagico.com`), `website_id` `dff78b96-442c-465b-9274-84a561b8df7f`. Es público (va en el HTML) y está en `NEXT_PUBLIC_UMAMI_WEBSITE_ID` de `/etc/vallarta/web.env` |
| Script | `<head>` de `web/app/[lang]/layout.tsx`, solo si hay `NEXT_PUBLIC_UMAMI_WEBSITE_ID`. Con `data-domains` (no cuenta en local) y `data-do-not-track="true"` |

### Actualizar Umami

```bash
ssh root@72.60.173.175
cd /opt/vallarta-umami/src && git fetch --depth 1 origin tag vX.Y.Z && git checkout vX.Y.Z
nice -n 19 docker build --build-arg BASE_PATH=/stats -t vallarta-umami:vX.Y.Z .
docker rm -f vallarta-umami
docker run -d --name vallarta-umami --restart unless-stopped --network vallarta-backend_default \
  -p 127.0.0.1:3020:3000 --env-file /etc/vallarta/umami.env vallarta-umami:vX.Y.Z
```

La compilación tarda varios minutos y usa memoria: hazla con `nice` para no estorbar a Tequis Mágico. Las migraciones de la base corren solas al arrancar el contenedor.

## Clics de salida

| Qué | Dónde |
| --- | --- |
| Tabla | `public.clicks` (`supabase/schema/2026-12-10-clics.sql`, sección 9 de `vps-schema.sql`): `kind` (`lugar`, `enlace`, `buscador`), `target` (slug, clave del enlace o destino), `channel` (booking, viator, whatsapp…), `ref_code`, `src` (página de origen), `lang`, `created_at` |
| Quién escribe | La web, con la llave `anon`, desde `/ir/<lugar>/<canal>`, `/ir/x/<clave>` y `/reservar` (`web/lib/clics.ts`). Solo puede **insertar**; la escritura va en `after()`, cuando la redirección ya salió |
| Quién lee | Solo admins: página **Clics** del panel (`/clics`, últimos 30 días) o SQL en el contenedor `db` |
| Qué no se guarda | IP, cookies, navegador o cualquier dato de la persona. Los bots y los prefetch del navegador no se cuentan |
| Filtro de bots (19 dic 2026) | Solo se cuenta el clic con la marca `h=1`, que `web/components/ClickMark.tsx` agrega al enlace o al buscador justo cuando alguien hace clic, o el que viene de la app (`src=app` o `src=app-<pantalla>`). La redirección y el afiliado funcionan igual sin la marca |

El `ref_code` de la ficha también va en el `sid` de cada plataforma, así que los clics del panel se pueden cruzar con las comisiones de cada programa.

### Por qué el filtro

Del 10 al 19 dic 2026 hubo 6.099 salidas sin *user agent* de bot, desde 6.056 IP distintas, y solo 3 eran de una IP que cargó la página (una, la prueba de instalación). Son bots que sacan los enlaces del HTML y los piden con un navegador disfrazado. Los renglones viejos siguen en la tabla; el panel muestra solo desde `COUNT_FROM` (`web-admin/src/app/(admin)/clics/page.tsx`). Para consultas en SQL usa la misma fecha.

No se cuentan los clics sin JavaScript ni "Abrir en pestaña nueva" desde el menú del botón derecho. Las visitas de Umami tienen su propio filtro y también pueden incluir algún bot que sí ejecuta la página.

## Respaldo

El respaldo diario del backend (`/var/backups/vallarta`) incluye la tabla `clicks` porque está en la base `postgres`. Desde el 10 dic 2026 también guarda la base `umami` (`umami-<fecha>.dump`).

## Revisión con los datos del panel (25 dic 2026)

Lo que marcaba el panel y cómo quedó:

| Qué pasaba | Por qué | Arreglo |
| --- | --- | --- |
| La portada en español pedía `/rutas`, `/creditos`, `/privacidad` y `/para-negocios` sin parar (410 peticiones en 17 s, con 404) | Next adivina la forma de las rutas por su URL y aquí `proxy.ts` las reescribe: el botón EN (`/en`) le enseñaba que `/algo` es una portada | `experimental.optimisticRouting: false` en `web/next.config.ts`. No lo quites mientras haya rewrites |
| PageSpeed no podía calificar la portada (`NO_LCP`) | El carrusel se movía solo 20 px al abrir por el ajuste (snap), y Chrome deja de medir cuando algo se desplaza | `scroll-px` igual al `px` en `web/components/Carousel.tsx` |
| 502 de unos segundos, casi a diario | La web pasaba de 700 MB y PM2 la reiniciaba | `NODE_OPTIONS=--max-old-space-size=384` en `scripts/vps/ecosystem.config.cjs`, y Caddy espera hasta 15 s a que vuelva (`lb_try_duration` en `scripts/vps/vallarta.caddy`) |
| Google visitaba `/eventos/thursday-night-art-walk` y daba 404 | Ese evento cambió de dirección | Redirección 308 en `web/next.config.ts` |
| Fichas y eventos con cientos de apariciones y casi ningún clic ("tuna azul", "life fest puerto vallarta") | El título no decía qué era, la ciudad ni la fecha | `placeTitle` y `eventTitle`: tipo de lugar, ciudad, teléfono y horario; en eventos, fecha y boletos. Solo lo que la ficha sí trae |
| `/favicon.ico` daba 404 | Solo había `icon.svg` | `web/app/favicon.ico`, hecho a partir del SVG |

Para saber si los títulos sirvieron, compara los clics de Google en el panel a partir del 10 de enero de 2027.

## Revisión del 28 dic 2026

Se recorrieron las 718 páginas del sitemap: todas abren y ningún enlace interno está roto.

| Qué pasaba | Por qué | Cómo quedó |
| --- | --- | --- |
| 12 de los 30 eventos decían "12:00 a.m." (Año Nuevo en el Malecón parecía ser la noche anterior) y Google recibía esa hora | Un evento sin hora se guarda de 00:00 a 23:59 y la web enseñaba esa medianoche | ✅ Publicado el 28 dic. `isAllDay` y `eventIso` en `web/lib/text.ts`: sin hora, solo se dice el día, y Google recibe solo la fecha |
| Los eventos de varios días solo decían el primero | La página usaba nada más `start` | ✅ Publicado el 28 dic. `eventWhen`: "Del 4 al 6 de marzo", en la página del evento y en las tarjetas |
| La web se reiniciaba sola: 6 veces entre el 26 y el 28 dic. El 27, una visita se fue después de esperar 8 segundos | Pasaba del tope de 700 MB de PM2 (`/root/.pm2/pm2.log`): el servidor achicaba las fotos al vuelo. Probado en la Mac: 147 MB con las páginas y 855 MB al pedir las fotos | ✅ Publicado el 28 dic. Las fotos suben ya hechas en 6 tamaños; en la misma prueba la memoria se queda en 154 MB. En el servidor, 280 MB después de recorrer las 718 páginas. **Confirmar el 4 de enero** que no hubo más reinicios: `pm2 list` decía 26 al publicar |
| 574 páginas (514 fichas y 60 de eventos) mandan a Google una descripción cortada con "…" | `excerpt` corta a 155 letras sin buscar el final de una frase | Corregido el 31 dic, falta publicar. `metaDescription` en `web/lib/text.ts` manda frases completas: 786 textos revisados y ninguno cortado |

**Al cargar un evento sin hora conocida:** guardarlo de 00:00 a 23:59, hora de Puerto Vallarta. La web ya entiende que no hay hora. La app de iOS lee las mismas fechas y no se revisó.

## Semana del 22 al 28 dic 2026

- **Personas:** unas 53, contra 49 la semana anterior, ya sin robots probables. El panel dice 80 y 63: todavía cuenta robots de Ashburn y Varsovia.
- **Google (21 al 27 contra 14 al 20):** 33 clics las dos semanas; apariciones, de 7,203 a 7,724; posición media, de 17.8 a 19.1.
- **Lo más visto:** la portada y Año Nuevo en el Malecón.
- **Oportunidad:** Life Fest (31 de enero de 2027). Entre el 14 y el 27, "life fest puerto vallarta" salió 411 veces y "life fest 2027 puerto vallarta" 239, en posición 8 a 9, sin clics.

### Lo que se hizo con eso (29 dic 2026, publicado)

- **Life Fest:** la página ya trae el cartel de 16 artistas, precios, sede, cómo llegar, dónde dormir y preguntas frecuentes, en los dos idiomas (`web/lib/eventos-detalle.ts`), y el título dice "cartel, boletos y dónde es". Está enlazada desde la portada. El botón lleva a `tickets.vallartalifefest.com`, el enlace del perfil @lifefestmx. No lleva Booking: es un evento de fiesta.
- **La hora no se puso:** `lifefestvallarta.com` dice 14:00, pero ni el perfil oficial ni la página de boletos enlazan ese dominio. Hay que ponerla cuando la publique @lifefestmx.
- **Todos los eventos** enlazan a los cuatro de fecha más cercana.
- **Bing** solo tenía 15 de las 718 páginas (Webmaster Tools, 29 dic), 0 citas en Copilot. Desde hoy `scripts/deploy-vps.sh web` termina avisándole con `scripts/indexnow.mjs`; aceptó las 718. La llave es pública: `web/public/fdac76e402e96021596d9c1a81634827.txt`.
- **Para Google, Gemini y los asistentes:** migas en datos estructurados en todas las páginas y fecha de revisión en el sitemap (fichas y Life Fest). `robots.txt` ya dejaba entrar a todos.
- **Medir el 12 de enero:** clics de "life fest…" en Google (van 6 en total desde el 8 dic) y páginas guardadas en Bing.
- Se pidió a Google volver a leer la página de Life Fest en los dos idiomas (Search Console, 29 dic).

## Revisión del 30 dic 2026

- **Personas (24 al 30 contra 17 al 23):** 43, contra 54. 29 llegaron de Google (antes 33) y ninguna de asistentes de IA.
- **Google (22 al 28 contra 15 al 21):** 32 clics las dos semanas; apariciones, de 7,220 a 7,878; posición media 19.5 (celular 11.4, computadora 34.8).
- **Clics de salida:** 4, dos de ellos a reservar (Civitatis y Expedia).
- Lo publicado el 29 todavía no se puede medir: Google va hasta el 28.

## Revisión del 31 dic 2026 (19:35)

- **Personas (últimos 7 días contra los 7 anteriores, misma hora):** 42, contra 66.
- **Google (23 al 29 contra 16 al 22):** 25 clics, contra 36; apariciones, de 7,585 a 7,786.
- **Life Fest explica parte de la baja:** sus apariciones pasaron de 1,187 a 513, en la misma posición (8 a 9). Parece que se buscó menos, no que bajamos de lugar.
- **El 30 hubo una señal buena, todavía de un solo día:** 1,251 apariciones y 5 clics, la mejor posición media desde el 22 (16.8). Confirmar el 12 de enero.

## Fotos y títulos para Google (publicado el 30 dic 2026)

- **Google no podía guardar ninguna foto de las fichas:** el almacén manda `X-Robots-Tag: none` en todo. Caddy ya lo quita en `/storage/v1/object/public/listings/` (`scripts/vps/vallarta.caddy`). Si se cambia de carpeta o de almacén, hay que revisarlo con `curl -sI <foto>`.
- **Fotos en el sitemap:** 572 (antes 0). Van las propias de cada ficha y evento, y la que abre cada destino y guía.
- **Permiso de fotos grandes** (`max-image-preview:large`) en las 722 páginas. Va en el layout: una página que ponga `robots: undefined` lo borra.
- **Foto al compartir:** 53 fichas (106 páginas) no tenían. Sin foto propia, sale la de su destino.
- **Títulos distintos por idioma** en 39 fichas y 5 mercados: `web/lib/titulos.ts`. Una ficha nueva con nombre igual en los dos idiomas se agrega ahí.
- **Enlace a Tequis Mágico y Valle de Bravo Mágico** en `/guias`. No va en el pie: Google pone los enlaces repartidos en pies de página como ejemplo de spam.
- Se revisaron las 722 páginas y las 253 fotos en línea: ninguna falla.

## Fecha de cada página en el sitemap (publicado el 30 dic 2026)

- 182 páginas no decían cuándo cambiaron; ahora las 722 lo dicen. Google solo usa esa fecha si es verdad, así que ninguna lleva "hoy" por sistema.
- **Guías, rutas y destinos:** el último cambio de su propio texto en git. Lo calcula `scripts/lastmod.mjs`, que corre solo al publicar, y queda en `web/lib/lastmod.json`.
- **Listados y destinos:** cuentan también la revisión más nueva de los lugares que enseñan. **Eventos:** el día en que se comprobaron sus datos.

## Páginas con apariciones y sin clics (publicado el 29 dic 2026)

Primer paso del plan de visibilidad. Se midieron las búsquedas en Search Console y se cambió lo que cada página contesta:

| Página | Lo que buscaban | Qué cambió |
|---|---|---|
| 12 eventos de enero a marzo de 2027 | Fechas, boletos y sede, también en inglés | Título propio y preguntas con respuesta (`web/lib/eventos-detalle.ts`) |
| Islas Marietas | "hoteles islas marietas" | Título nuevo y los 6 hoteles más cercanos |
| Tuna Azul y Pancho's Takos | Menú, horario, sucursales | Título y preguntas (`web/lib/lugares-detalle.ts`) |
| Restaurantes | Tipo de comida | Preguntas armadas con los lugares verificados |

Al revisar los eventos en sus páginas oficiales se corrigieron datos en `data/eventos/2026-12-temporada.json`. Ya se cargó en la base el 29 dic. Para repetirlo: `node scripts/cargar_eventos.mjs ../data/eventos/2026-12-temporada.json --aplicar`, desde `web-admin/`.

Medir el 12 ene 2027: clics y posición de estas páginas contra el 29 dic.
