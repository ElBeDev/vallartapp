// Carga fichas de data/fichas/ a la base del VPS (docs/datos/plan-de-fichas.md, sección 8).
//
// Uso, desde web-admin/ (la llave service_role solo vive en el VPS; se lee sin mostrarla):
//   export SUPABASE_URL=https://api.puertovallartamagico.com
//   export SUPABASE_SERVICE_KEY="$(ssh root@72.60.173.175 "grep ^SERVICE_ROLE_KEY= /opt/vallarta-backend/.env | cut -d= -f2-")"
//   node scripts/cargar_fichas.mjs ../data/fichas/hoteles/lote-01-….json             ← muestra lo que haría
//   node scripts/cargar_fichas.mjs ../data/fichas/hoteles/lote-01-….json --aplicar   ← lo hace
//
// Qué hace, por ficha (upsert por slug: si ya existe, la actualiza; slug y ref_code no cambian):
//   - escribe los campos de la ficha; content_verified = tiene verified_at. Nunca toca rating ni
//     review_count (salen de nuestras reseñas) ni is_featured ni is_premium (se ven en el panel); is_open
//     solo lo pone en true si la ficha está verificada (se comprobó que opera);
//   - `description` (lo que lee la app actual) = description_en, o description_es si no hay;
//   - fotos: las baja (Commons) o las lee de fotos/, las deja en JPG de 1600 px como máximo y las sube al
//     bucket listings en fichas/<ref_code>/. Las de nuestro sitio se quedan como están. Sin fotos en la
//     ficha, la deja sin fotos y la web usa la de su destino;
//   - listing_links: agrega o actualiza las plataformas de la ficha (no borra las que se pusieron en el panel).
// Solo los enlaces (después de revisar las páginas de las plataformas, sin tocar textos ni fotos):
//   node scripts/cargar_fichas.mjs ../data/fichas/hoteles --solo-enlaces                                 ← muestra los cambios
//   node scripts/cargar_fichas.mjs ../data/fichas/hoteles --solo-enlaces --quitar-sobrantes --aplicar    ← los hace
//   --quitar-sobrantes borra los enlaces que están en la base y ya no en la ficha (sin él, solo los avisa).
// No carga nada si alguna ficha tiene errores (los mismos de revisar_fichas.mjs, sin abrir URLs).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { createClient } from '@supabase/supabase-js';
import { checkAgainstBase, checkDuplicates, checkFicha, readBase, readFichas, SITE_PHOTOS } from './fichas-lib.mjs';

const args = process.argv.slice(2);
const apply = args.includes('--aplicar');
const linksOnly = args.includes('--solo-enlaces');
const dropExtra = args.includes('--quitar-sobrantes');
const targets = args.filter((a) => !a.startsWith('--'));
const { SUPABASE_URL, SUPABASE_SERVICE_KEY } = process.env;
if (!targets.length) {
  console.error('Uso: node scripts/cargar_fichas.mjs <archivo.json o carpeta> [--aplicar]');
  process.exit(2);
}
if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error('Faltan SUPABASE_URL y SUPABASE_SERVICE_KEY (ver el encabezado de este script).');
  process.exit(2);
}
const sb = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, { auth: { persistSession: false } });

// Commons pide un User-Agent que diga quién descarga.
const WIKI_UA = 'VallartaMagico/1.0 (https://puertovallartamagico.com)';

const entries = readFichas(targets);
const base = await readBase();
const dups = checkDuplicates(entries);
let blocked = 0;
entries.forEach((e, i) => {
  const errors = [...checkFicha(e.ficha, { file: e.file }).errors, ...(dups.get(i) ?? []), ...checkAgainstBase(e.ficha, base).errors];
  if (errors.length) {
    blocked++;
    console.log(`✗ ${e.ficha.slug ?? `(ficha ${i + 1})`} — ${path.basename(e.file)}`);
    for (const err of errors) console.log(`    ${err}`);
  }
});
if (blocked) {
  console.log(`\n${blocked} fichas con errores: no se cargó nada. Corre revisar_fichas.mjs para el detalle.`);
  process.exit(1);
}

/** "Hotel_Mousai (2).JPG" → "hotel-mousai-2" */
function fileKey(name) {
  return decodeURIComponent(name)
    .replace(/\.[a-z0-9]+$/i, '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

/** Miniatura de Commons (~1600 px; las originales pueden pesar 20 MB), pedida a su API con la página
 *  File: de la fuente. Commons solo sirve ciertos anchos y devuelve el más cercano. */
async function commonsThumb(source) {
  const m = source.match(/^https:\/\/commons\.wikimedia\.org\/wiki\/(File:[^?#]+)$/);
  if (!m) return null;
  const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url&iiurlwidth=1600&titles=${m[1]}`;
  const res = await fetch(api, { headers: { 'User-Agent': WIKI_UA }, signal: AbortSignal.timeout(30000) });
  if (!res.ok) return null;
  const page = Object.values((await res.json()).query?.pages ?? {})[0];
  return page?.imageinfo?.[0]?.thumburl ?? null;
}

async function download(url, source) {
  for (const u of [await commonsThumb(source).catch(() => null), url].filter(Boolean)) {
    const res = await fetch(u, { headers: { 'User-Agent': WIKI_UA }, signal: AbortSignal.timeout(60000) });
    if (res.ok && (res.headers.get('content-type') ?? '').startsWith('image/')) return Buffer.from(await res.arrayBuffer());
  }
  throw new Error(`no se pudo bajar ${url}`);
}

async function storePhotos(ficha, file, listing) {
  const stored = [];
  for (const [i, p] of (ficha.photos ?? []).entries()) {
    const credit = { author: p.author.trim(), license: p.license.trim(), source: p.source.trim() };
    if (p.url?.startsWith(SITE_PHOTOS)) {
      stored.push({ url: p.url, ...credit });
      continue;
    }
    const objectPath = `fichas/${listing.ref_code}/${i + 1}-${fileKey(p.file ?? p.url.split('/').pop())}.jpg`;
    const url = sb.storage.from('listings').getPublicUrl(objectPath).data.publicUrl;
    // Ya subida en una carga anterior (misma ruta y misma fuente): no se vuelve a bajar.
    const already = (listing.photo_credits ?? []).some((c) => c.url === url && c.source === credit.source);
    if (!already) {
      const input = p.file ? fs.readFileSync(path.join(path.dirname(file), 'fotos', p.file)) : await download(p.url, credit.source);
      const jpg = await sharp(input).rotate().resize({ width: 1600, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
      const { error } = await sb.storage.from('listings').upload(objectPath, jpg, { contentType: 'image/jpeg', upsert: true });
      if (error) throw new Error(`subir ${objectPath}: ${error.message}`);
    }
    stored.push({ url, ...credit });
  }
  return stored;
}

function cleanLink(url) {
  const u = new URL(url);
  return `${u.origin}${u.pathname}`;
}

/** --solo-enlaces: deja listing_links como dicen las fichas. checked_at = hoy en los que cambian. */
async function syncLinks() {
  const ids = new Map(base.map((r) => [r.slug, r]));
  const { data: rows, error } = await sb.from('listing_links').select('listing_id, platform, url');
  if (error) throw new Error(`leer listing_links: ${error.message}`);
  const now = new Map(rows.map((r) => [`${r.listing_id} ${r.platform}`, r.url]));
  const today = new Date().toLocaleDateString('en-CA');
  const count = { nuevos: 0, cambiados: 0, quitados: 0 };
  for (const { ficha: f, file } of entries) {
    const listing = ids.get(f.slug);
    if (!listing) {
      console.log(`? ${f.slug} no está en la base: cárgala completa`);
      continue;
    }
    const links = Object.fromEntries(Object.entries(f.links ?? {}).map(([p, u]) => [p, cleanLink(u)]));
    for (const [platform, url] of Object.entries(links)) {
      const old = now.get(`${listing.id} ${platform}`);
      if (old === url) continue;
      count[old ? 'cambiados' : 'nuevos']++;
      console.log(`${old ? '~' : '+'} ${listing.ref_code} ${platform} ${url}`);
      if (!apply) continue;
      const row = { listing_id: listing.id, platform, url, checked_at: today, notes: `data/fichas/${path.basename(path.dirname(file))}/${path.basename(file)}` };
      const { error: e } = await sb.from('listing_links').upsert(row, { onConflict: 'listing_id,platform' });
      if (e) throw new Error(`${f.slug} ${platform}: ${e.message}`);
    }
    for (const r of rows.filter((x) => x.listing_id === listing.id && !links[x.platform])) {
      count.quitados += dropExtra ? 1 : 0;
      console.log(`${dropExtra ? '-' : '!'} ${listing.ref_code} ${r.platform} ${r.url}${dropExtra ? '' : ' (sobra: no está en la ficha)'}`);
      if (!apply || !dropExtra) continue;
      const { error: e } = await sb.from('listing_links').delete().eq('listing_id', listing.id).eq('platform', r.platform);
      if (e) throw new Error(`${f.slug} ${r.platform}: ${e.message}`);
    }
  }
  console.log(`\n${count.nuevos} nuevos, ${count.cambiados} cambiados, ${count.quitados} quitados. ${apply ? 'Hecho.' : 'Nada se escribió: vuelve a correrlo con --aplicar.'}`);
}

if (linksOnly) {
  await syncLinks();
  process.exit(0);
}

const summary = [];
for (const { ficha: f, file } of entries) {
  const existing = base.find((r) => r.slug === f.slug);
  const links = Object.entries(f.links ?? {});
  const label = `${existing ? `actualizar ${existing.ref_code}` : 'crear'.padEnd(16)} ${f.slug}`;
  const detail = `${(f.photos ?? []).length} fotos, ${links.length} enlaces${links.length ? ` (${links.map(([p]) => p).join(', ')})` : ''}, ${f.verified_at ? `verificada ${f.verified_at}` : 'NO verificada'}`;
  if (!apply) {
    console.log(`· ${label} — ${detail}`);
    continue;
  }

  const row = {
    slug: f.slug,
    name: f.name.trim(),
    category: f.category,
    neighborhood: f.neighborhood,
    address: f.address?.trim() || null,
    latitude: f.latitude ?? null,
    longitude: f.longitude ?? null,
    description: (f.description_en || f.description_es || '').trim(),
    description_es: f.description_es?.trim() || null,
    description_en: f.description_en?.trim() || null,
    price_range: f.price_range,
    phone: f.phone?.trim() || null,
    website: f.website?.trim() || null,
    instagram: f.instagram?.trim() || null,
    facebook: f.facebook?.trim() || null,
    open_hours: f.open_hours?.trim() || null,
    operator: f.operator?.trim() || null,
    tags: f.tags ?? [],
    is_lgbt_friendly: !!f.is_lgbt_friendly,
    content_verified: !!f.verified_at,
    verified_at: f.verified_at ?? null,
    updated_at: new Date().toISOString(),
    // Corroborada en el navegador = sigue operando: se abre aunque en la base estuviera cerrada.
    ...(f.verified_at ? { is_open: true } : {}),
  };
  const { data: listing, error } = await sb.from('listings').upsert(row, { onConflict: 'slug' }).select('id, ref_code, photos, photo_credits').single();
  if (error) throw new Error(`${f.slug}: ${error.message}`);

  const stored = await storePhotos(f, file, listing);
  // Sin fotos en la ficha: vacío, y la web pone la foto de SU destino. (Las de respaldo que traían las fichas
  // viejas eran de otro destino: la auditoría encontró todos los hoteles con la de Nuevo Vallarta.)
  const photos = stored.map((s) => s.url);
  const { error: photoError } = await sb.from('listings').update({ photos, photo_credits: stored }).eq('id', listing.id);
  if (photoError) throw new Error(`${f.slug} (fotos): ${photoError.message}`);

  if (links.length) {
    const rows = links.map(([platform, url]) => ({ listing_id: listing.id, platform, url: cleanLink(url), checked_at: f.verified_at ?? null, notes: `data/fichas/${path.basename(path.dirname(file))}/${path.basename(file)}` }));
    const { error: linkError } = await sb.from('listing_links').upsert(rows, { onConflict: 'listing_id,platform' });
    if (linkError) throw new Error(`${f.slug} (enlaces): ${linkError.message}`);
  }
  console.log(`✓ ${existing ? 'actualizada' : 'creada    '} ${listing.ref_code} ${f.slug} — ${detail}`);
  summary.push(f.slug);
}

console.log(
  apply
    ? `\n${summary.length} fichas cargadas. La web las muestra en 5 minutos como máximo: revisa /lugar/<slug> y cada botón /ir/<slug>/<plataforma>.`
    : `\n${entries.length} fichas listas. Nada se escribió: vuelve a correrlo con --aplicar.`,
);
