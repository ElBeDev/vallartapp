# Eventos: el calendario de la web y la app

Aquí viven los eventos antes de entrar a la base, igual que las fichas (`../fichas/LEEME.md`). Si la base se pierde, se vuelven a cargar desde aquí. Los del panel se pueden seguir capturando a mano; los de este folder se cargan con el script.

```
data/eventos/
  2026-12-temporada.json   ← un archivo = un arreglo de eventos (o { "eventos": [...] })
  pendientes.json          ← investigados pero sin fecha confirmada de esta edición: NO se cargan
```

## Flujo

1. **Investigar:** solo eventos con la fecha **de esta edición** publicada por el organizador, el ayuntamiento o prensa local del año. Nada de fechas deducidas de años anteriores. Cada dato con su URL en `sources`.
2. **Corroborar en el navegador** la fuente de la fecha (y que el evento siga en pie). Si pasa: `verified_at` con la fecha y `por_comprobar` vacío. Sin `verified_at` el evento se carga **oculto** (`is_public = false`).
3. **Revisar y cargar** (desde `web-admin/`):
   `node scripts/cargar_eventos.mjs ../data/eventos/…json` (revisa y muestra lo que haría) y, si está bien, con `--aplicar`. Upsert por `slug`.

## Formato

| Campo | Regla |
| --- | --- |
| `slug` | Minúsculas y guiones, **con el año o la temporada** (`banderas-bay-regatta-2027`, `art-walk-puerto-vallarta-2026-2027`). Es la URL: no se cambia |
| `title`, `description` | En español. `description` de 250–500 caracteres, escrita por nosotros. "Puerto Vallarta", nunca "Vallarta" a secas (salvo nombres propios) |
| `title_en`, `description_en` | En inglés natural. Son también los que lee la app (como en las fichas) |
| `neighborhood` | Las mismas zonas de las fichas (`../fichas/LEEME.md`) |
| `latitude`, `longitude` | De OpenStreetMap, **nunca de Google Maps**. `null` si no hay |
| `start_date`, `end_date` | ISO con zona: `2026-12-12T18:00:00-06:00` (Puerto Vallarta y Bahía de Banderas usan la hora del centro, sin horario de verano). Si no se sabe la hora, `T00:00:00-06:00` y `"hora_conocida": false` |
| `is_recurring`, `recurrence_label`, `recurrence_label_en` | Lo que se repite cada semana durante una temporada: `start_date` = primer día de la temporada, `end_date` = último. La web los junta en "Cada semana y cada temporada" |
| `is_free`, `ticket_price` (MXN), `ticket_url` | Enlace oficial, https, sin parámetros |
| `organizer`, `instagram` (`@usuario`), `phone` | Del organizador |
| `tags` | De esta lista: `fiesta`, `música`, `cultura`, `deporte`, `comida`, `lgbt+`, `familiar`, `naturaleza`, `religiosa`, `mercado`, `arte` |
| `sources`, `por_comprobar`, `verified_at`, `notes` | Como en las fichas |

La página de cada evento usa la foto de su destino. Los eventos que ya terminaron dejan de salir solos (la web muestra los que no han terminado).
