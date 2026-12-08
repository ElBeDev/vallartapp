# Cambio de dominio: vallartamagico.tech → puertovallartamagico.com

Fecha: 7 de diciembre de 2026 (hora de México).

## Qué cambia

| | Antes | Ahora |
| --- | --- | --- |
| Dominio del sitio | `vallartamagico.tech` (provisional) | **`puertovallartamagico.com`** (definitivo) |
| Registrador | Hostinger | Hostinger (comprado el 8 dic 2026 UTC, vence el 8 dic 2027) |
| DNS | Hostinger | Hostinger (se quedan ahí, igual que el .tech) |
| Proyecto de Vercel | `vallarta-web` | El mismo, `vallarta-web` |
| `www` | Redirige al dominio sin www | Igual: `www.puertovallartamagico.com` → `puertovallartamagico.com` |
| `vallartamagico.tech` | Sitio principal | **Redirección permanente (308)** al dominio nuevo, con la misma ruta (`/en/guides/…` → `puertovallartamagico.com/en/guides/…`) |

Lo que **no** cambia:

- **El panel** sigue en `vallartapp.vercel.app`. La app iOS enlaza a sus páginas legales (`/privacy`, `/terms`, `/support`, `/business/login`) y Apple las revisa: no se mueven. Si algún día se quiere `panel.puertovallartamagico.com`, el dominio viejo tiene que seguir funcionando.
- **La marca** que sale en el sitio sigue siendo la de `NEXT_PUBLIC_SITE_NAME` ("Vallarta Mágico"). Ver "Decisión pendiente" abajo.
- **Las rutas**: español sin prefijo e inglés en `/en`, iguales que hoy.

Por qué este dominio (comparación del 7 dic 2026): es `.com` (lo que más confianza da al turista de Estados Unidos y Canadá), lleva el nombre completo de la ciudad (la regla de los textos), sigue el modelo de `tequismagico.com` y no choca con `vallartamagico.com` / `.com.mx`, que son de una operadora de tours. Cuesta lo mismo al renovar.

## Pasos

1. **Vercel → `vallarta-web` → Domains:** agregar `puertovallartamagico.com` y `www.puertovallartamagico.com` (el `www` redirige con 308 al dominio sin www).
2. **Hostinger → DNS de `puertovallartamagico.com`:** cambiar el `A @` de estacionamiento por las IPs que pida Vercel para el proyecto y poner el `CNAME www` que indique. Dejar los registros de correo que pone Hostinger (`MX 0 .`, SPF `-all`, DMARC `reject`): el dominio no manda ni recibe correo hasta que se decida lo contrario.
3. **Variables en Vercel (Production):** `NEXT_PUBLIC_SITE_URL=https://puertovallartamagico.com`. Es de compilación: hay que volver a publicar.
4. **Código:** el valor por defecto de `web/lib/site.ts` y `web/.env.example` pasan a `https://puertovallartamagico.com`.
5. **Dominio viejo:** en Vercel, `vallartamagico.tech` y su `www` pasan a redirigir con 308 a `puertovallartamagico.com`. Vercel conserva la ruta. Mantener el `.tech` registrado hasta que venza (7 dic 2027) para que no se rompa ningún enlace que ya se haya compartido.
6. **Comprobar:**
   - HTTPS en el dominio nuevo y en `www`.
   - Canónicas, `hreflang`, `sitemap.xml` y `robots.txt` con el dominio nuevo, en español y en inglés.
   - `vallartamagico.tech/<ruta>` → `puertovallartamagico.com/<ruta>`.
   - Los botones de afiliado (`/ir/x/…`, `/reservar`) siguen redirigiendo.
7. **Docs:** `PROYECTO.md`, `CLAUDE.md`, `web/plan-afiliados.md` y este archivo.

## Después del cambio

- **Afiliados:** registrar **`https://puertovallartamagico.com`** (no el `.tech`) como sitio en CJ, Civitatis, GetYourGuide y Expedia, y usarlo en el alta de Viator. Las plantillas `AFFILIATE_*` no dependen del dominio. Orden y enlaces en [`plan-afiliados.md`](plan-afiliados.md).
- **Google Search Console:** agregar la propiedad de dominio `puertovallartamagico.com`. La verificación pide un registro TXT, que se pone en el DNS de Hostinger. Luego mandar el sitemap. El `.tech` nunca se dio de alta, así que no hace falta "cambio de dirección".
- **Bing Webmaster Tools:** se puede importar desde Search Console.

## Decisiones pendientes

- ~~¿La marca pasa a "Puerto Vallarta Mágico"?~~ **Decidido el 7 dic 2026: se queda "Vallarta Mágico".** Así se conoce el lugar en México y entre los extranjeros, y el nombre completo es muy largo para la marca. El dominio sí lleva el nombre completo de la ciudad.
- **Correo con el dominio** (por ejemplo `hola@puertovallartamagico.com`): hoy el contacto del sitio es un Gmail. Hostinger lo ofrece; habría que cambiar los registros MX/SPF/DMARC.
- **Marca en el IMPI:** sigue pendiente revisar "Vallarta Mágico" / "Puerto Vallarta Mágico" antes del logo final.

## Registro

| Fecha | Qué se hizo |
| --- | --- |
| 7 dic 2026 | Se compró `puertovallartamagico.com` en Hostinger y se escribió este plan |
| 7 dic 2026 | Pasos 1 a 6 hechos: dominio y `www` en Vercel, DNS en Hostinger (`A` 216.198.79.1 / 64.29.17.1, `CNAME www`), `NEXT_PUBLIC_SITE_URL` en Production, `vallartamagico.tech` y su `www` redirigiendo con 308. Se volvió a publicar la versión en línea para que tomara la variable. Comprobado: HTTPS, redirecciones con ruta, canónica, `robots.txt` y `sitemap.xml` con el dominio nuevo |
| 7 dic 2026 | El código (valor por defecto en `web/lib/site.ts` y `.env.example`) y los docs ya dicen `puertovallartamagico.com`, junto con la versión en inglés del sitio |
| 7 dic 2026 | Commit `c347b81` en `main`: el sitio en inglés y el dominio nuevo en producción. Comprobado en línea: `/en` con sus canónicas y `hreflang`, Civitatis en inglés con `aid`, el `.tech` redirigiendo con ruta y el panel sin cambios |
| 7 dic 2026 | Afiliados: el dominio nuevo quedó registrado en Civitatis y su plantilla está activa en Vercel. CJ, GetYourGuide y Expedia esperan a que el dueño inicie sesión; el alta de Viator quedó abierta en el navegador |
