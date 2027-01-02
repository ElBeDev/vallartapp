# Plan de afiliados de Vallarta Mágico

6 de diciembre de 2026. Cómo gana dinero la web con reservas: qué programas ya tenemos por Tequis Mágico, qué falta dar de alta, dónde va cada enlace en el sitio y en qué orden hacer las cosas.

**Al darse de alta, recibir una aprobación o poner una plantilla, se actualiza la tabla de estado (sección 2).**

---

## 1. La idea en corto

- **Ya tenemos casi todo.** Las cuentas de Tequis Mágico en CJ (Booking, Suntransfers), Expedia, Civitatis y GetYourGuide son del mismo dueño y sirven para Vallarta Mágico. No hay que abrir cuentas nuevas: solo **registrar el sitio nuevo** dentro de cada una.
- **Lo nuevo de Vallarta son los tours.** Puerto Vallarta tiene muchísima más oferta que Tequis: 54 actividades en Civitatis, cientos en GetYourGuide y Viator. Y **Civitatis sí tiene traslados del aeropuerto de Puerto Vallarta**, con 12 % de comisión hasta el 31 de enero de 2027. En Tequis no se pudo usar porque no llegaban.
- **Lo único que hay que abrir de cero:** **Viator**, porque ahí vende Vallarta Adventures, la operadora más grande de la bahía. Opcional: **Impact**, para el programa directo de Vallarta Adventures.
- **El código ya está listo.** El sitio usa el mismo sistema de plantillas que Tequis (`AFFILIATE_<PLATAFORMA>`). En cuanto haya plantilla, cada botón empieza a pagar. Sin plantilla, los botones funcionan igual, solo que sin comisión.

---

## 2. Estado por programa

| Programa | Comisión | Cuenta | Qué falta para Vallarta Mágico | Variable |
|---|---|---|---|---|
| **Booking.com LATAM** (por CJ) | 4 % de la estancia cumplida, solo si reservan **en la misma sesión** | ✅ La de Tequis (aprobada el 1 dic 2026) | ✅ **Hecho el 7 dic 2026:** propiedad **"Vallarta Mágico – Puerto Vallarta travel guide", PID 101953269** en CJ (Cuenta → Sitios promocionales), con el enlace "Evergreen" (AID 17293137). Plantilla puesta y comprobada | `AFFILIATE_BOOKING="https://www.anrdoezrs.net/click-101953269-17293137?url={url}&sid={sid}"` |
| **Suntransfers** (por CJ) | 4 % por viaje cumplido, cookie de 30 días | ✅ La de Tequis (aprobada el 1 dic) | ✅ **Hecho el 7 dic 2026:** mismo PID 101953269, AID 17183471. Plantilla puesta y comprobada | `AFFILIATE_SUNTRANSFERS="https://www.anrdoezrs.net/click-101953269-17183471?url={url}&sid={sid}"` |
| **Discover Cars** (directo) | 70 % de lo que gana Discover Cars por la renta y 30 % del seguro, cookie de 365 días. Paga por PayPal o transferencia, desde 200 USD | ✅ Aprobada el 28 dic 2026, registrada con puertovallartamagico.com | ✅ **Hecho el 1 ene 2027:** código puesto y tarjeta grande con foto "Renta un auto y recorre la costa" en la portada. Ver [la revisión del 1 de enero](#discover-cars-1-ene-2027). La solicitud por CJ ya no hace falta | `AFFILIATE_DISCOVERCARS` |
| **Expedia Group** (Travel Creator: Expedia, Hoteles.com, Vrbo) | 4 % hoteles, ~1.5 % autos; cuenta cualquier reserva de la marca hasta 7 días | ✅ La de Tequis | ✅ **Hecho el 7 dic 2026:** `camref` 1101l6zosF y `creativeref` 1101l87520 sacados del Link builder con "Shorten links" apagado. Plantilla puesta y comprobada. El Creator Hub no tiene lista de sitios: no hubo que registrar nada | `AFFILIATE_EXPEDIA="https://expedia.com/affiliate?siteid=1&landingPage={url}&camref=1101l6zosF&creativeref=1101l87520&pubref={sid}"` |
| **Civitatis** | 8 %; **12 % en traslados hasta el 31 ene 2027** | ✅ La de Tequis (aid 117003) | ✅ **Hecho el 7 dic 2026:** `https://puertovallartamagico.com` agregado como "Web 2" en Civitatis Pro → Mi cuenta → Mis datos, y plantilla puesta. Comprobado: los botones salen con `aid=117003&cmp=<clave>_<página>`. Opcional: marcar "Inglés" en "Idioma servicios", ahora que el sitio tiene versión en inglés | `AFFILIATE_CIVITATIS="+aid=117003&cmp={sid}"` |
| **GetYourGuide** | 8 % | ✅ La de Tequis (partner MWFKQ4L) | ✅ **Hecho el 7 dic 2026:** plantilla puesta y comprobada. El panel solo admite **una** página web y ahí está tequismagico.com: no se cambió. El `partner_id` paga igual desde cualquier sitio, y el `cmp` (`gyg-…_<página>`) separa las ventas de Vallarta en los reportes | `AFFILIATE_GETYOURGUIDE="+partner_id=MWFKQ4L&cmp={sid}"` |
| **Viator** | 8 %, cookie de 30 días | ✅ Activa | ✅ Plantilla puesta: los botones salen con `pid`, `mcid`, `medium` y `campaign` (comprobado el 23 dic 2026) | `AFFILIATE_VIATOR` |
| Vallarta Adventures directo (por Impact) | No es pública | ⬜ Opcional | Darse de alta en Impact y buscar "Adventures Vallarta (GLOBAL)" en su marketplace. Su programa de Awin se dio de baja en enero de 2026 | — |
| FareHarbor (FHDN) | 15 % | ⬜ Baja prioridad | Ninguna de las operadoras grandes de Puerto Vallarta usa FareHarbor; solo Vallarta Food Tours. No vale la pena por ahora | — |
| Klook, Tiqets | Varía | ⬜ No por ahora | Catálogo chico en Puerto Vallarta (ballenas, delfines, Aquaventuras) | — |

**Dónde viven las plantillas (desde el 7 dic 2026):** en el VPS, `/etc/vallarta/web.env`. Para cambiar una: editar ese archivo (`ssh root@72.60.173.175`) y publicar con `scripts/deploy-vps.sh web`. Las que se pusieron en Vercel el 7 dic ya no se usan.

**Los ids de afiliado nunca van en el repo.** Van como variables de entorno del sitio en el servidor (`/etc/vallarta/web.env` en el VPS). Los ids de Tequis están en `/etc/tequis/panel.env` en el VPS. Los de arriba (aid y partner) son públicos porque salen en cada enlace, pero los PID de CJ salen del portal.

---

## Revisión de enlaces del 23 dic 2026

Se abrieron en el navegador las páginas de todo lo que se ofrece, y se comprobó a dónde redirigen los botones del sitio (`/ir/…`, 474 en español e inglés).

| Plataforma | Páginas | Resultado |
|---|---|---|
| Civitatis | 52 (30 en español, 22 en inglés) | Todas abren, con precio. Seis tours no tenían fechas a la venta ([detalle](plan-temporada-alta.md#civitatis-tours-sin-fechas)) |
| GetYourGuide | 12 | Todas abren, con precio |
| Viator | 24 | 23 bien. **Barcos privados de Chica Locca (Y016)**: producto no disponible, quitado; queda el botón a su sitio |
| Hoteles (Booking, Expedia, Hoteles.com) | 139 | Ver [`booking-inventario.md`](booking-inventario.md#4-revisión-del-23-dic-2026) |
| Suntransfers, traslados de Booking, Discover Cars, autos y búsquedas de Expedia | 9 | Todas abren |

No se abrieron las versiones en inglés de Viator, GetYourGuide, Expedia, Discover Cars y traslados de Booking.

**Botones que salían sin comisión:**

- **Hoteles.com** (41 hoteles): faltaba `AFFILIATE_HOTELSCOM` en `/etc/vallarta/web.env`. Se usa la plantilla de Tequis, que es de la misma cuenta de Expedia Group.
- **Discover Cars**: resuelto el 1 ene 2027 con el alta directa.

Lo que se agregó después de la revisión y lo que falta está en [`plan-temporada-alta.md`](plan-temporada-alta.md).

**Próxima revisión:** marzo de 2027.

---

## Revisión del 29 dic 2026

- **Clics de personas** a plataformas desde el 19 de diciembre: 3 (Booking, Expedia y Civitatis, uno cada una).
- **Civitatis:** 0 reservas en diciembre. **Viator:** 0 en los últimos 30 días. En CJ (Booking) y Expedia, ninguna reserva de Vallarta. GetYourGuide, sin revisar.
- **Falta (dueño):** datos de pago en Viator y en Civitatis.
- [x] **Los robots ya no llevan nuestro código** (publicado el 29 dic). Antes salían miles a la semana con la etiqueta de afiliado, y eso son clics falsos para las plataformas. Ahora solo la llevan los clics con la marca `h=1` y los de la app (`isPerson` en `web/lib/clics.ts`, `affiliateUrl` en `web/lib/afiliados.ts`). Comprobado en línea con `scripts/afiliados/revisar_botones.py`: 597 botones; solo Discover Cars sale sin código, porque sigue sin aprobarse.

---

## Discover Cars (1 ene 2027)

- **Oferta temporal:** 80 % por un enlace en la portada (vence el 3 de enero) o 75 % por uno en el sitio (vence el 6). Cuenta solo el enlace, no el widget, y hay que avisar por correo a la encargada de afiliados. No dicen cuánto dura la comisión subida: **no quitar la tarjeta de la portada sin revisar eso.**
- **Cómo sale:** `/ir/x/dc-pvr`, con nuestro identificador y la etiqueta de la página en `data1`. Se ve en su panel, en los reportes de clics y comisiones.
- **Reglas:** nada de anuncios pagados, ni con su marca. Hay que identificarse como afiliado. Los sitios se declaran en la cuenta: Tequis, Valle, Huatulco y Guanajuato no llevan el código hasta que contesten.
- **Correo a la encargada de afiliados,** enviado el 1 de enero a las 18:57 desde el buzón de Tequis: pide el 80 %, cuánto dura, si la cuenta vale para los otros tres sitios y si pagan a un banco en México. Esperar respuesta.
- **Comprobado:** un clic de prueba desde la portada salió en su panel con la etiqueta `dc-pvr_portada` y nuestro sitio como origen. Su contador de la portada tarda; ver Reports → Clicks list.
- **Más visible (1 ene, tarde):** el dueño pidió que se viera más y que abajo la portada no fuera puro texto. El auto abre "Planea tu viaje" en grande y con foto; las otras cinco tarjetas, los eventos y el bloque del mapa también llevan foto. El enlace y la etiqueta son los mismos.

---

## Revisión del 2 ene 2027

- **Botones:** 597, todos salen con código, Discover Cars incluido (`scripts/afiliados/revisar_botones.py`).
- El script marcaba a Discover Cars como "sin código" por error: no conocía su parámetro `a_aid`. Corregido.
- **Analítica:** el script de Umami está en las 733 páginas.
- **Páginas sin botón que pague:** 19 de 733, todas de índice, app, mapa, negocios y privacidad.
- La revisión de los cinco sitios está en `../agent/SITIOS.md`.
- **Ese mismo día** se pusieron botones en los índices, en un artículo y en 21 eventos más: [`plan-botones-que-pagan.md`](plan-botones-que-pagan.md). Ya solo quedan nueve páginas sin ninguno, a propósito.

---

## 3. Enlaces para darte de alta (comprobados el 6 dic 2026)

| # | Qué | Enlace | Para qué |
|---|---|---|---|
| 1 | **Viator** (alta de afiliado) | https://partners.viator.com/signup?program=affiliate | Tours de Vallarta Adventures y el catálogo más grande en inglés |
| 2 | **CJ**: agregar propiedad | https://members.cj.com/ (Cuenta → Propiedades promocionales → Agregar) | Nuevo PID para Booking, Suntransfers y Discover Cars. **Necesita el sitio publicado con su dominio** |
| 3 | **Civitatis Pro**: agregar sitio | Panel de Civitatis (la cuenta ya existe). Alta nueva, si hiciera falta: https://www.civitatis.com/es/afiliados/ | Tours en español y traslados al 12 % |
| 4 | **GetYourGuide**: agregar sitio | https://partner.getyourguide.com/ (la cuenta ya existe). Alta: https://partner.getyourguide.com/es-es/signup | Tours |
| 5 | **Expedia Creator**: agregar sitio | https://creator.expediagroup.com/app/dash | Hoteles y autos |
| 6 | Impact (opcional) | https://app.impact.com/signup/none/create-new-mediapartner-account-flow.ihtml | Vallarta Adventures directo |
| 7 | ✅ Discover Cars directo (aprobado el 28 dic 2026) | https://www.discovercars.com/es/affiliate | Renta de autos en el aeropuerto |
| 8 | Suntransfers directo (no hace falta: ya está por CJ) | https://www.suntransfers.com/affiliate-program | — |
| 9 | FareHarbor (después) | https://fareharbor.com/become-an-affiliate/signup/ | Operadoras chicas que lo usen |

**Para los formularios:** usa **https://puertovallartamagico.com** como URL del sitio (dominio definitivo desde el 7 dic 2026, con el aviso de privacidad en `/privacidad` y la versión en inglés en `/en`). Casi todas las plataformas revisan que el sitio exista y tenga contenido propio.


**Versión en inglés del sitio (6 dic 2026):** los mismos botones salen en `/en` con `&lang=en`, y el servidor manda a la página en inglés de cada plataforma (Booking en inglés y dólares, expedia.com, Civitatis `/en/` con sus slugs en inglés, Suntransfers, GetYourGuide y Viator sin el prefijo de idioma). Las comisiones y las plantillas son las mismas; la etiqueta `sid` es la misma, así que los reportes no separan idioma todavía. Las URLs de Civitatis en inglés están en `web/lib/en/enlaces-en.ts`; GetYourGuide y Viator no se pudieron abrir desde el servidor (bloquean visitas automáticas), así que conviene probarlas en el navegador una vez.

---

## 4. Dónde va cada enlace en el sitio (ya programado)

| Lugar del sitio | Qué enlaces | Archivo |
|---|---|---|
| Buscador de hoteles (portada, destinos, guías, categoría hoteles) | Booking con fechas y personas. Pasa por `/reservar` | `components/BookingWidget.tsx`, `app/reservar/route.ts` |
| Ficha de cada hotel | "Ver precios en Booking.com" y "Comparar en Expedia" | `lib/cta.ts`, `/ir/<lugar>/booking` y `/expedia` |
| Ficha de tours, lanchas y playas | "Más tours para reservar en línea" de su zona | `app/lugar/[slug]/page.tsx` |
| Página de cada destino | "Tours a <destino>" (o autos para la sierra) y "compara hoteles en Expedia" | `TOURS_BY_DESTINATION`, `EXPEDIA_BY_DESTINATION` |
| Guías y rutas | "Resérvalo con un tour" al final (Marietas, Yelapa, ballenas, San Sebastián, tacos…) | `LINKS_BY_ARTICLE` |
| `/planea/traslados` (nueva) | Civitatis (12 %), Suntransfers, Booking, Discover Cars y Expedia autos | `LINKS_BY_ARTICLE.traslados` |
| `/que-hacer/tours` | Catálogos completos de Civitatis, GetYourGuide y Viator | `TOUR_CATALOGS` |

Todos los enlaces de tours, traslados y autos viven en un solo archivo: **`web/lib/enlaces.ts`** (38 enlaces). Cada uno sale por `/ir/x/<clave>?src=<página>`, que arma la etiqueta del clic (`sid`/`cmp`) como `<clave>_<página>`. Así los reportes de cada plataforma dicen qué página dejó cada venta. Las URLs y sus fuentes están en [`afiliados-urls-2026-12-06.md`](afiliados-urls-2026-12-06.md).

**Probado en local (6 dic 2026)** con ids de prueba:
- `/ir/x/civ-ballenas?src=guia-ballenas` → `…/avistamiento-ballenas-puerto-vallarta/?aid=TEST123&cmp=civ-ballenas_guia-ballenas`
- `/reservar?destino=Sayulita&src=portada` → `https://www.anrdoezrs.net/click-PIDTEST-AIDTEST?url=<booking codificada>&sid=buscador-sayulita_portada`

---

## 5. Reglas (vienen de Tequis y de los contratos)

- **Enlaces de afiliado solo en el sitio** (y en la app más adelante, siempre por `/ir/`). En Instagram, Facebook y correos se enlaza a nuestra página, nunca directo a la plataforma.
- **En bares, solo Civitatis** ([por qué](plan-temporada-alta.md#bares-solo-civitatis)).
- **Booking nunca junto a contenido de alcohol.** Por eso su botón va solo en hoteles. La guía LGBT+ (que habla de bares) no lleva el buscador. Los tours de tacos sí pueden ir: son Civitatis y GetYourGuide.
- **Aviso de afiliado** en cada bloque de enlaces y en el pie, y la sección "Enlaces de reserva y afiliados" en `/privacidad`, que pide CJ. Al sumar una red nueva, nombrarla ahí.
- **Nada de copiar** fotos, precios ni reseñas de las plataformas. Solo enlazar.
- **Booking solo paga en la misma sesión**: por eso el buscador manda fechas. A la app se le aplica lo mismo que en Tequis (abrir `/ir/` desde una página web para no perder el referrer). **Resuelto el 19 dic 2026:** con `src=app` y afiliado, `/ir/` y `/reservar` responden una página mínima que redirige con JavaScript (`web/lib/salida.ts`).
- **Entrar a cada plataforma al menos una vez al mes**: CJ cobra o desactiva las cuentas sin movimiento.
- **Revisar las URLs de `lib/enlaces.ts` cada 3 meses**: los tours cambian de URL o desaparecen.

---

## 6. Orden de trabajo

**Ya hecho (6 dic 2026):**
- [x] Sistema de plantillas igual al de Tequis (`lib/afiliados.ts`), `/ir/x/<clave>` para enlaces fijos y `/reservar` y `/ir/<lugar>/<canal>` con afiliado.
- [x] 38 enlaces verificados en `lib/enlaces.ts`, repartidos en destinos, guías, rutas, fichas, la categoría de tours y la página de traslados.
- [x] Página nueva `/planea/traslados` (aeropuerto → hotel).
- [x] Aviso de privacidad del sitio con la sección de afiliados (`/privacidad`).

**Lo que sigue, en orden:**
1. **Restaurar Supabase** (ver `docs/PROYECTO.md`). Sin base, las fichas no salen y las plataformas verían un sitio a medias.
2. ~~Decidir el dominio y publicar el sitio~~ **Hecho:** publicado el 6 dic 2026 y, desde el 7 dic 2026, en el dominio definitivo https://puertovallartamagico.com (el `.tech` redirige ahí).
3. **Civitatis y GetYourGuide:** agregar el sitio en sus paneles y poner las dos plantillas. Es lo más rápido (las cuentas ya existen) y lo que más paga en Vallarta, sobre todo los traslados al 12 % antes del 31 de enero.
4. **CJ:** crear la propiedad "Vallarta Mágico" y sacar el PID. Plantillas de Booking y Suntransfers.
5. **Expedia:** plantillas de Expedia y Hoteles.com.
6. **Viator:** darse de alta. Cuando aprueben, poner la plantilla y confirmar el formato del enlace.
7. **Analítica** (Umami como en Tequis) y conteo de clics en `/ir/` y `/reservar`, para saber qué funciona.
8. **Inventario de hoteles con su página exacta en Booking y Expedia**, como `booking-inventario.md` de Tequis. Hoy la ficha manda a una búsqueda con el nombre del hotel; la página exacta convierte más.
9. **Tratos directos con operadoras** (plan de la web, fase 2): Vallarta Adventures por Impact, Marigalante, Open Air Expeditions y las demás, con código de descuento o un enlace de WhatsApp que las identifique.

---

## 7. Variables del sitio (resumen)

```bash
# web: variables del servidor (VPS: /etc/vallarta/web.env; luego scripts/deploy-vps.sh web)
AFFILIATE_BOOKING="https://www.anrdoezrs.net/click-<PID Vallarta>-17293137?url={url}&sid={sid}"   # formato exacto: el que dé el portal de CJ
AFFILIATE_SUNTRANSFERS="https://www.anrdoezrs.net/click-<PID Vallarta>-17183471?url={url}&sid={sid}"
AFFILIATE_DISCOVERCARS=                                          # puesta el 1 ene 2027
AFFILIATE_EXPEDIA="https://expedia.com/affiliate?siteid=1&landingPage={url}&camref=<camref>&creativeref=<creativeref>&pubref={sid}"
AFFILIATE_HOTELSCOM="https://www.hotels.com/affiliate?landingPage={url}&camref=<camref>&creativeref=<creativeref>&pubref={sid}"
AFFILIATE_CIVITATIS="+aid=117003&cmp={sid}"
AFFILIATE_GETYOURGUIDE="+partner_id=MWFKQ4L&cmp={sid}"
AFFILIATE_VIATOR=                                                # al aprobarse
```

Los dominios de CJ cambian (`anrdoezrs.net`, `jdoqocy.com`, `tkqlhce.com`, `dpbolvw.net`): cualquiera de los cuatro sirve. Copia el que dé el portal.
