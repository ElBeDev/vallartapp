// Revisa y carga eventos de data/eventos/ a la base del VPS (data/eventos/LEEME.md).
//
// Uso, desde web-admin/ (la llave service_role solo vive en el VPS; se lee sin mostrarla):
//   export SUPABASE_URL=https://api.puertovallartamagico.com
//   export SUPABASE_SERVICE_KEY="$(ssh root@72.60.173.175 "grep ^SERVICE_ROLE_KEY= /opt/vallarta-backend/.env | cut -d= -f2-")"
//   node scripts/cargar_eventos.mjs ../data/eventos/2026-12.json             ← revisa y muestra lo que haría
//   node scripts/cargar_eventos.mjs ../data/eventos/2026-12.json --aplicar   ← lo hace
// Sin las variables solo revisa (no compara con la base ni escribe).
//
// Qué hace, por evento (upsert por slug: si ya existe, lo actualiza; el slug no cambia):
//   - title_es / description_es / recurrence_label_es = los textos en español del JSON; title_en… los de inglés;
//   - title / description / recurrence_label (lo que lee la app actual) = los de inglés, como en las fichas;
//   - is_public = true solo si el evento tiene verified_at (se corroboró la fecha en la fuente oficial).
//     Uno sin verificar se carga oculto. Nunca toca is_featured ni is_premium (se ven en el panel);
//   - no sube fotos: la página del evento usa la foto de su destino.
// No carga nada si algún evento tiene errores.
import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { NEIGHBORHOODS } from './fichas-lib.mjs';

export const EVENT_TAGS = ['fiesta', 'música', 'cultura', 'deporte', 'comida', 'lgbt+', 'familiar', 'naturaleza', 'religiosa', 'mercado', 'arte'];
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;

const args = process.argv.slice(2);
const apply = args.includes('--aplicar');
const targets = args.filter((a) => !a.startsWith('--'));
if (!targets.length) {
  console.error('Uso: node scripts/cargar_eventos.mjs <archivo.json o carpeta> [--aplicar]');
  process.exit(2);
}

function readEventos(paths) {
  const files = paths.flatMap((p) =>
    fs.statSync(p).isDirectory()
      ? fs.readdirSync(p).filter((f) => f.endsWith('.json') && f !== 'pendientes.json').map((f) => path.join(p, f))
      : [p],
  );
  return files.flatMap((file) => {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    const list = Array.isArray(data) ? data : data.eventos;
    if (!Array.isArray(list)) throw new Error(`${file}: se esperaba un arreglo de eventos`);
    return list.map((evento) => ({ file, evento }));
  });
}

/** Errores impiden cargar; avisos no. Como en las fichas, lo que falta en un evento verificado es error. */
export function checkEvento(e) {
  const errors = [];
  const warnings = [];
  const verified = !!e.verified_at;
  const missing = (msg) => (verified ? errors : warnings).push(msg);

  if (!e.slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.slug)) errors.push(`slug inválido: ${e.slug}`);
  for (const k of ['title', 'title_en', 'description', 'description_en']) if (!e[k]?.trim()) missing(`falta ${k}`);
  for (const k of ['description', 'description_en']) {
    const n = e[k]?.length ?? 0;
    if (n && (n < 150 || n > 700)) warnings.push(`${k}: ${n} caracteres (plan: 250–500)`);
  }
  // "Puerto Vallarta", nunca "Vallarta" a secas (Nuevo Vallarta, Marina Vallarta y los nombres propios sí).
  for (const k of ['title', 'description', 'recurrence_label']) {
    const bare = (e[k] ?? '').match(/(?<!Puerto |Nuevo |Marina |Riviera )\bVallarta\b/g);
    if (bare) warnings.push(`${k}: "Vallarta" a secas (${bare.length}); si no es nombre propio, "Puerto Vallarta"`);
  }
  if (!NEIGHBORHOODS.includes(e.neighborhood)) errors.push(`neighborhood desconocido: ${e.neighborhood}`);
  if (!e.address) warnings.push('sin dirección');
  if (e.latitude == null || e.longitude == null) warnings.push('sin coordenadas');
  else if (e.latitude < 20.2 || e.latitude > 21.3 || e.longitude < -105.8 || e.longitude > -104.4) errors.push('coordenadas fuera de la bahía');

  if (!ISO.test(e.start_date ?? '')) errors.push(`start_date no es ISO con zona: ${e.start_date}`);
  if (e.end_date != null && !ISO.test(e.end_date)) errors.push(`end_date no es ISO con zona: ${e.end_date}`);
  if (ISO.test(e.start_date ?? '') && e.end_date && new Date(e.end_date) < new Date(e.start_date)) errors.push('end_date antes de start_date');
  const last = e.end_date ?? e.start_date;
  if (last && new Date(last) < new Date()) warnings.push('ya terminó: la web no lo va a mostrar');

  if (e.is_recurring) {
    if (!e.recurrence_label || !e.recurrence_label_en) missing('evento que se repite sin recurrence_label y recurrence_label_en');
    if (!e.end_date) warnings.push('se repite y no tiene end_date: se mostrará hasta que se cierre en el panel');
  }
  if (e.is_free === false && e.ticket_price == null && !e.ticket_url) warnings.push('con costo pero sin precio ni enlace de boletos');
  if (e.ticket_price != null && typeof e.ticket_price !== 'number') errors.push(`ticket_price debe ser un número (MXN): ${e.ticket_price}`);
  if (e.is_free == null) warnings.push('is_free sin dato: la web no dirá si es gratis o con boleto');
  if (e.ticket_url) {
    try {
      const u = new URL(e.ticket_url);
      if (u.protocol !== 'https:') errors.push('ticket_url debe ser https');
    } catch {
      errors.push(`ticket_url inválida: ${e.ticket_url}`);
    }
  }
  if (e.instagram && !/^@[A-Za-z0-9._]+$/.test(e.instagram)) errors.push(`instagram debe ser "@usuario": ${e.instagram}`);
  const tags = e.tags ?? [];
  const bad = tags.filter((t) => !EVENT_TAGS.includes(t));
  if (bad.length) errors.push(`etiquetas fuera del vocabulario: ${bad.join(', ')} (data/eventos/LEEME.md)`);
  if (!Array.isArray(e.sources) || !e.sources.length) missing('sin fuentes');
  if (verified && (e.por_comprobar ?? []).length) errors.push('verificado pero con por_comprobar');
  return { errors, warnings };
}

function row(e) {
  return {
    slug: e.slug,
    title: e.title_en || e.title,
    title_es: e.title,
    title_en: e.title_en || null,
    description: e.description_en || e.description,
    description_es: e.description,
    description_en: e.description_en || null,
    neighborhood: e.neighborhood,
    address: e.address ?? null,
    latitude: e.latitude ?? null,
    longitude: e.longitude ?? null,
    start_date: e.start_date,
    end_date: e.end_date ?? null,
    is_free: e.is_free ?? null, // null = no se sabe: la web no dice ni gratis ni con boleto
    ticket_price: e.ticket_price ?? null,
    ticket_url: e.ticket_url ?? null,
    organizer: e.organizer ?? null,
    phone: e.phone ?? null,
    instagram: e.instagram ?? null,
    tags: e.tags ?? [],
    is_lgbt_friendly: !!e.is_lgbt_friendly,
    is_recurring: !!e.is_recurring,
    recurrence_label: e.is_recurring ? e.recurrence_label_en || e.recurrence_label : null,
    recurrence_label_es: e.is_recurring ? e.recurrence_label : null,
    recurrence_label_en: e.is_recurring ? e.recurrence_label_en || null : null,
    verified_at: e.verified_at ?? null,
    is_public: !!e.verified_at,
    updated_at: new Date().toISOString(),
  };
}

const entries = readEventos(targets);
const seen = new Map();
let blocked = 0;
for (const { file, evento } of entries) {
  const { errors, warnings } = checkEvento(evento);
  if (seen.has(evento.slug)) errors.push(`slug repetido (también en ${path.basename(seen.get(evento.slug))})`);
  seen.set(evento.slug, file);
  if (errors.length) blocked++;
  if (errors.length || warnings.length) {
    console.log(`${errors.length ? '✗' : '·'} ${evento.slug} — ${path.basename(file)}`);
    for (const m of errors) console.log(`    error  ${m}`);
    for (const m of warnings) console.log(`    aviso  ${m}`);
  }
}
console.log(`\n${entries.length} eventos: ${entries.length - blocked} sin errores, ${blocked} con errores.`);
if (blocked) {
  console.log('No se cargó nada.');
  process.exit(1);
}

const { SUPABASE_URL, SUPABASE_SERVICE_KEY } = process.env;
if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.log('(Solo revisión: faltan SUPABASE_URL y SUPABASE_SERVICE_KEY, ver el encabezado.)');
  process.exit(0);
}
const sb = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, { auth: { persistSession: false } });
const { data: existing, error: readError } = await sb.from('events').select('id, slug').in('slug', entries.map((x) => x.evento.slug));
if (readError) throw readError;
const bySlug = new Map(existing.map((r) => [r.slug, r.id]));

for (const { evento } of entries) {
  const r = row(evento);
  const id = bySlug.get(evento.slug);
  const label = `${id ? 'actualizar' : 'crear'}`.padEnd(11);
  const state = r.is_public ? `público, verificado ${r.verified_at}` : 'oculto (sin verificar)';
  if (!apply) {
    console.log(`· ${label} ${evento.slug} — ${r.start_date.slice(0, 10)}${r.end_date ? ` a ${r.end_date.slice(0, 10)}` : ''}, ${state}`);
    continue;
  }
  const { error } = id ? await sb.from('events').update(r).eq('id', id) : await sb.from('events').insert(r);
  if (error) {
    console.log(`✗ ${evento.slug}: ${error.message}`);
    process.exitCode = 1;
  } else console.log(`✓ ${id ? 'actualizado' : 'creado    '} ${evento.slug} — ${state}`);
}
if (!apply) console.log('\nNada se escribió: vuelve a correrlo con --aplicar.');
else console.log('\nLa web los muestra en 5 minutos como máximo: revisa /eventos y /en/events.');
