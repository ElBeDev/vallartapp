# Fichas: los datos de la carga inicial

Aquí viven los lugares de la guía antes de entrar a la base. Si la base se pierde, se vuelve a llenar desde aquí. Plan completo: [`docs/datos/plan-de-fichas.md`](../../docs/datos/plan-de-fichas.md).

```
data/fichas/
  hoteles/lote-01-….json      ← un lote = un arreglo de fichas
  hoteles/fotos/…jpg          ← fotos con permiso o bajadas de Commons (opcional)
  tours/…  playas/…  yates/…  spas/…  compras/…  restaurantes/…  bares/…  renta-de-autos/…
  auditoria/                  ← revisión de las fichas que ya estaban en la base
  <categoria>/pendientes.json ← fichas investigadas que NO se cargan (no se pudo confirmar que operen, o falta una decisión); su `notes` dice por qué
```

## Flujo

1. **Investigar** (buscador, páginas): cada dato con su fuente en `sources`. Lo que no se pudo confirmar va en `por_comprobar`.
2. **Corroborar en el navegador**: sitio, redes, página en cada plataforma, fotos y coordenadas. Si todo pasa: `verified_at` con la fecha y `por_comprobar` vacío.
3. **Revisar**: `cd web-admin && node scripts/revisar_fichas.mjs ../data/fichas/hoteles/lote-01-….json`
4. **Cargar**: `node scripts/cargar_fichas.mjs ../data/fichas/hoteles/lote-01-….json` (muestra lo que haría) y, si está bien, con `--aplicar`.

## Formato de una ficha

```json
{
  "slug": "hotel-ejemplo",
  "name": "Hotel Ejemplo",
  "category": "Hotels",
  "neighborhood": "zonaRomantica",
  "address": "…, 48380 Puerto Vallarta, Jal.",
  "latitude": 20.59,
  "longitude": -105.23,
  "description_es": "2–4 frases escritas por nosotros…",
  "description_en": "The same, in natural English…",
  "price_range": 4,
  "phone": "+52 322 …",
  "website": "https://…",
  "instagram": "@…",
  "facebook": "https://www.facebook.com/…",
  "open_hours": null,
  "operator": null,
  "tags": ["solo adultos", "lujo", "vista a la bahía"],
  "is_lgbt_friendly": false,
  "photos": [
    { "url": "https://upload.wikimedia.org/wikipedia/commons/…", "author": "…", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:…" },
    { "file": "ejemplo-1.jpg", "author": "Hotel Ejemplo", "license": "Con permiso del negocio (correo del 10 dic 2026)", "source": "https://…" }
  ],
  "links": {
    "booking": "https://www.booking.com/hotel/mx/….html",
    "expedia": "https://www.expedia.mx/….h123456.Hotel-Information"
  },
  "sources": ["https://… (sitio oficial)", "https://www.openstreetmap.org/node/…"],
  "por_comprobar": ["expedia: no se pudo abrir la página"],
  "verified_at": null
}
```

| Campo | Regla |
| --- | --- |
| `slug` | Minúsculas y guiones. **Si el lugar ya está en la base, usa su slug** (si no, se duplica). Nunca se cambia después: es la URL |
| `category` | `Hotels`, `Activities`, `Yacht Rentals`, `Beaches`, `Restaurants`, `Bars & Nightlife`, `Spas & Wellness`, `Shopping`, `Car & Moto Rental` |
| `neighborhood` | Las de la app: `centro`, `zonaRomantica`, `marina`, `hotelZone`, `nuevaVallarta`, `bucerías`, `laCruz`, `puntaMita`, `sayulita`, `sanPancho`, `yelapa`, `mismaloya`. Solo en la web (la app aún las muestra como Centro): `bocaDeTomatlan`, `lasAnimas`, `quimixto`, `majahuitas`, `islasMarietas`, `loDeMarcos`, `guayabitos`, `sanSebastian`, `mascota`, `talpa`, `elTuito`, y `sierra` para lo que está tierra adentro sin pueblo propio (Canopy River, ranchos, el mariposario; en la web sale sin destino). Conchas Chinas y Amapas van en `zonaRomantica`; de Punta Negra a Mismaloya (Hilton, Garza Blanca, Mousai…), `mismaloya` |
| `latitude`, `longitude` | De OpenStreetMap o del sitio oficial, **nunca de Google Maps**. `null` si no se encontró (y va en `por_comprobar`) |
| `description_es`, `description_en` | Sección 6 del plan: 300–600 caracteres, sin precios ni horarios, sin copiar. "Puerto Vallarta", nunca "Vallarta" a secas |
| `photos` | `url` (Wikimedia Commons, `upload.wikimedia.org`) o `file` (en `fotos/` de la categoría), siempre con `author`, `license` y `source`. Vacío = foto del destino |
| `links` | Plataformas: `booking` (solo hoteles), `expedia`, `hotelscom`, `vrbo`, `civitatis`, `getyourguide`, `viator`, `discovercars`. URL limpia, sin `?…` |
| `operator` | Tours y yates: quién lo opera |
| `verified_at` | Fecha en que se corroboró **en el navegador**. Sin ella la ficha entra como no verificada |

El cargador nunca manda `rating` ni `review_count`: salen de nuestras reseñas.
