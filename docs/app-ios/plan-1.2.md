# App 1.2: la guía completa dentro de la app

Fecha: 19 de diciembre de 2026. Estado: **programada y probada en el simulador. Falta probar en un iPhone real, capturas de tienda y enviarla**. Publicarla en la App Store lo decide el dueño.

Relacionados: [`rediseno-2026-12.md`](rediseno-2026-12.md) (el diseño de la 1.1), [`../web/plan-afiliados.md`](../web/plan-afiliados.md), [`../web/analitica.md`](../web/analitica.md), [`../PROYECTO.md`](../PROYECTO.md).

## 1. Qué se busca

Que la app muestre la misma información que puertovallartamagico.com y que un cambio en la web llegue a la app **sin subir otra versión**.

| Contenido | Web | App 1.1 | App 1.2 |
| --- | --- | --- | --- |
| Lugares y eventos | ✅ | ✅ misma base | ✅ |
| 23 destinos: texto, qué hacer, cómo llegar, preguntas frecuentes | ✅ | Solo la lista de lugares de la zona, y 8 en la portada | ✅ los 23 |
| 20 guías | ✅ | ❌ | ✅ |
| 4 rutas con paradas | ✅ | ❌ | ✅ |
| 6 páginas de "Planea tu viaje", con la tabla de clima | ✅ | ❌ | ✅ |
| Tours, traslados y autos (`lib/enlaces.ts`) | ✅ | ❌ | ✅ en cada destino y guía |
| Buscador de hoteles con fechas | ✅ | ❌ | ✅ |
| Español e inglés | ✅ | ✅ | ✅ |

## 2. Cómo: un solo archivo que publica la web

El contenido editorial vive en el código de la web (`web/lib/articles.ts`, `destinations.ts`, `destination-faqs.ts`, `enlaces.ts` y sus traducciones en `lib/en/`). **Se queda ahí.** La web lo publica además como JSON, uno por idioma:

```
https://puertovallartamagico.com/contenido/v1/es.json
https://puertovallartamagico.com/contenido/v1/en.json
```

Por qué así y no pasarlo a la base: no hay que migrar 53 textos en dos idiomas ni hacer un editor en el panel, y la web no cambia. Si un día se quiere editar desde el panel, se cambia de dónde sale el JSON y la app no se entera.

**Qué trae cada archivo**

| Clave | Contenido |
| --- | --- |
| `version`, `lang` | Versión del formato e idioma |
| `regions`, `destinations` | Texto, foto, región, `zones` (los valores de `neighborhood`), cómo llegar, distancia, coordenadas, `idealFor`, preguntas, claves de tours, guías relacionadas, destino para el buscador de hoteles y `url` en la web |
| `articles` | Guías, rutas y Planea: bloques (`h`, `p`, `list`, `tip`, `places`), paradas, si lleva buscador, claves de enlaces, `relatedPlaces` y `url` |
| `links` | Título, nota, plataforma y texto del botón. **Sin la URL de la plataforma:** la app siempre sale por `/ir/x/<clave>` |
| `climate`, `hotelDestinations`, `photos` | Tabla de clima, opciones del buscador, y autor y licencia de cada foto |

**Reglas**
- Los lugares relacionados van ya resueltos como lista de `slug`, con la misma selección que la web (`getPlacesBy`, máximo 8). Así la app no repite esa lógica.
- Dentro de `v1` solo se agregan campos. Quitar o cambiar uno es `v2`, porque habrá teléfonos con la versión vieja.
- La app ignora lo que no conoce: un bloque nuevo no puede tirar la pantalla.

**Tamaño:** 159 KB por idioma, sin comprimir (medido en producción el 19 dic 2026); menos que una foto.

**En el teléfono:** la app abre con la última copia guardada, pide la nueva y la cambia si llegó bien. Trae además una copia incluida para la primera vez sin internet. El texto se lee sin conexión; las fotos y los lugares sí la necesitan.

## 3. Antes que nada: el origen de los clics de afiliado

**Hecho el 19 dic 2026** en `web/lib/salida.ts`. Comprobado con Safari en el simulador: antes el origen llegaba vacío y ahora llega nuestro dominio.

**Problema, ya presente en la 1.1:** la app abre `/ir/<lugar>/booking` directo, y el clic llega a la red de afiliados **sin página de origen**. Según las notas de Tequis, CJ vigila ese dato y puede mandar a revisión los clics que llegan vacíos (`tequisMagico/docs/negocio/afiliados/booking.md`). Hasta el 19 dic no hay daño: el único clic registrado desde la app fue al mapa.

**Arreglo, solo en la web (sirve también para la 1.1 ya instalada):** cuando el clic viene de la app y va a una plataforma con comisión, `/ir/` responde una página mínima de nuestro dominio que redirige con JavaScript, en vez del 302. Es lo que ya hace Tequis. WhatsApp, mapa, sitio y redes siguen con 302.

En el mismo cambio:
- `lib/clics.ts` acepta `src=app` y también `src=app-…` (`app-guia-temporada-de-ballenas`), para saber qué pantalla vende.
- `/reservar` hace lo mismo para el buscador.
- Revisar en CJ, Expedia, Civitatis, GetYourGuide y Viator si hay que **declarar la app** como canal. Lo hace el dueño en sus cuentas.

## 4. Pantallas

**Pestañas (decidido el 19 dic 2026):** Explorar · **Guía** · Mapa · Eventos · Perfil. iPhone solo muestra bien cinco, así que Buscar deja de ser pestaña y pasa a una barra de búsqueda arriba en Explorar.

1. **Guía (nueva):** destinos por región, guías, rutas y "Planea tu viaje", cada uno con su foto.
2. **Destino:** texto, qué hacer, cómo llegar, preguntas que se abren y cierran, tours, buscador de hoteles, lugares por categoría, eventos, guías relacionadas y otros destinos de la región. Reemplaza a la lista simple de hoy; se llega también desde la portada y desde la zona de cada ficha. `sierra` no tiene página de destino: conserva la lista.
3. **Guía, ruta o Planea:** una sola pantalla para las tres, como `ArticleView.tsx`: bloques, consejo destacado, lugares con su ficha, paradas numeradas, tabla de clima, tours y lugares relacionados.
4. **Buscador de hoteles:** destino, fechas y personas. Abre `/reservar` en Safari.
5. **Portada:** los 8 imperdibles abren el destino completo, y se suman "Guías destacadas" y "Planea tu viaje".
6. **Enlaces internos:** `/destinos/…`, `/guias/…` o `/lugar/…` abren su pantalla en la app; lo desconocido abre la web.
7. **Compartir:** cada guía y destino comparte su página de la web en el idioma del teléfono.

**Reglas que no cambian:** paleta y contrastes del rediseño, modo claro, aviso de comisión junto a los enlaces, y Booking solo donde la web lo pone (nunca junto a alcohol: se respeta `booking` de cada guía).

## 5. Arreglos que entran en la misma versión

- **"Enlace" para entrar:** se oculta con un interruptor, como ya se hizo con Google, hasta que haya correo saliente (hoy `SMTP_HOST=localhost`). Quedan Apple y correo con contraseña.
- **Mensajes de cuenta en inglés** ("Check your email to confirm your account"): pasan a los dos idiomas.
- **Página `/app` de la web:** hoy promete avisos de lo que pasa en la semana. Sin la llave de Apple los avisos solo se ven al abrir la app: ajustar el texto o poner la llave.

## 6. Orden de trabajo

| # | Paso | Dónde | Termina cuando |
| --- | --- | --- | --- |
| 1 ✅ | Origen de los clics y `src=app-…` | Web | Un clic de la app a Booking sale con origen y se cuenta una vez; la 1.1 sigue funcionando |
| 2 ✅ | JSON `v1` en los dos idiomas | Web | Trae 23 destinos, 20 guías, 4 rutas y 6 de Planea, y ninguna clave, foto o lugar apunta a algo que no existe |
| 3 ✅ | Modelos, descarga, copia guardada y copia incluida | App | Abre con contenido en modo avión, recién instalada |
| 4 ✅ | Pantalla de artículo y de destino | App | Se ven completos los 53 textos en español e inglés |
| 5 ✅ | Pestaña Guía, portada, búsqueda y enlaces internos | App | Se llega a todo en tres toques o menos |
| 6 ✅ | Tours, traslados, autos y buscador de hoteles | App | Cada botón abre la página correcta y aparece en el panel → Clics |
| 7 ✅ | Arreglos de la sección 5 | App y web | — |
| 8 | Revisión y capturas nuevas | App | Lista de la sección 7 completa |
| 9 | Subir a App Store Connect y enviar | App | **Con el visto bueno del dueño** |

El paso 2 se publica en la web sin esperar a la app.

**Archivos nuevos en la app:** `GuideContent.swift` (modelos y descarga) y `GuideViews.swift` (pantallas). El proyecto no detecta archivos solo: hay que darlos de alta en el `.pbxproj`. No usar `ios/add_files.rb` ni `ios/generate_pbxproj.py`: tienen listas viejas y borrarían archivos actuales del proyecto. La copia incluida va como *data set* en `Assets.xcassets`, igual que las fuentes.

## 7. Cómo se revisa

- `node web/scripts/revisar_contenido.mjs [url]`: cantidades, traducciones que falten y referencias rotas.
- `ios/scripts/contenido.sh` antes de subir una versión: actualiza la copia que va dentro de la app.
- Simulador en español y en inglés, en iPhone grande y chico, con letra grande y con el sistema en modo oscuro.
- Sin internet: recién instalada y después de haberla usado.
- Con un JSON dañado o un bloque desconocido: la app usa la última copia buena.
- Enlaces en un iPhone real: si está instalada la app de Booking, el enlace puede abrirse ahí y perder la sesión que paga comisión. El simulador no lo muestra.
- `screenshots.sh` se actualiza: cambian los números de las pestañas.

## 8. Fuera de esta versión

- **Avisos push:** esperan la llave `.p8` de Apple.
- **Enlaces de la web que abren la app** (Universal Links): útil, pero hay que excluir `/ir/` y `/reservar` con cuidado. Para la 1.3.
- **Editar guías desde el panel**, Android e ícono definitivo.

## 9. Lo que decide el dueño

1. ~~**Pestañas:** ¿"Guía" entra en lugar de "Buscar"?~~ Sí (19 dic 2026).
2. **Cuentas de afiliado:** declarar la app donde lo pidan (sección 3).
3. **Cuándo enviarla** a revisión de Apple.

## 10. Registro

| Fecha | Qué |
| --- | --- |
| 19 dic 2026 | Plan escrito a partir del código de la web y de la app 1.1 |
| 19 dic 2026 | Pasos 2 a 7 hechos. Contenido en producción (`web/lib/contenido.ts`), `GuideContent.swift` y `GuideViews.swift`. Las fotos de la web se piden del tamaño que hace falta (`Site.sized`). Probado en simulador en es/en, con letra grande, sistema oscuro, sin servidor, con JSON dañado y con campos desconocidos. Pendiente: iPhone real (si la app de Booking intercepta el enlace), capturas y envío |
| 19 dic 2026 | Decidido: la pestaña Guía reemplaza a Buscar. Paso 1 hecho: los clics de afiliado de la app llevan página de origen |
