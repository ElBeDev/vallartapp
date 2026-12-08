// Carga los lugares y eventos que sí quedaron en el repo al backend del VPS (docs/infra/backend-vps.md).
// Lee las listas de seed.mjs, seed_bars.mjs y seed_restaurants.mjs SIN ejecutarlas (esos scripts apuntan
// al Supabase viejo y algunos usan la API de administración), normaliza categorías y quita duplicados.
//
// Uso (en el VPS, con las llaves del backend):
//   SUPABASE_URL=https://api.puertovallartamagico.com SUPABASE_SERVICE_KEY=... node scripts/cargar_vps.mjs
// Después: node scripts/upload_images.mjs (fotos de Wikimedia para los que no tienen).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const dir = path.dirname(fileURLToPath(import.meta.url));
const { SUPABASE_URL, SUPABASE_SERVICE_KEY } = process.env;
if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) throw new Error('Faltan SUPABASE_URL y SUPABASE_SERVICE_KEY');
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, { auth: { persistSession: false } });

/** Saca el literal `const <nombre> = [ ... ]` (o `{ ... }`) de un archivo, cerrado en columna 0. */
function literal(text, name) {
  const start = text.indexOf(`const ${name} = `);
  if (start < 0) return null;
  const open = text[start + `const ${name} = `.length];
  const close = open === '[' ? ']' : '}';
  const from = start + `const ${name} = `.length;
  const end = text.indexOf(`\n${close}`, from);
  return text.slice(from, end + 2);
}

/** Evalúa el arreglo `name` del archivo. Si el archivo define `PHOTOS` (fotos por tipo), también lo carga. */
function readArray(file, name) {
  const text = fs.readFileSync(path.join(dir, file), 'utf8');
  const arr = literal(text, name);
  if (!arr) throw new Error(`${file}: no encontré const ${name}`);
  const photos = literal(text, 'PHOTOS');
  const PHOTOS = photos ? new Function(`return ${photos}`)() : {};
  return new Function('PHOTOS', `return ${arr}`)(PHOTOS);
}

// rawValue del enum de Swift (ios/VallartApp/Models.swift) = lo que espera la base.
const CATEGORY = {
  restaurants: 'Restaurants',
  hotels: 'Hotels',
  activities: 'Activities',
  beaches: 'Beaches',
  'bars & nightlife': 'Bars & Nightlife',
  bars: 'Bars & Nightlife',
  'yacht rentals': 'Yacht Rentals',
  yachts: 'Yacht Rentals',
  'spas & wellness': 'Spas & Wellness',
  spas: 'Spas & Wellness',
  shopping: 'Shopping',
  'car & moto rental': 'Car & Moto Rental',
  vehicles: 'Car & Moto Rental',
};
const normCategory = (c) => CATEGORY[String(c).toLowerCase()] ?? c;
const key = (name) => String(name).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

async function columnsOf(table) {
  // PostgREST publica el esquema en OpenAPI: solo mandamos columnas que existen.
  const res = await fetch(`${SUPABASE_URL}/rest/v1/`, { headers: { apikey: SUPABASE_SERVICE_KEY, Authorization: `Bearer ${SUPABASE_SERVICE_KEY}` } });
  const spec = await res.json();
  return new Set(Object.keys(spec.definitions?.[table]?.properties ?? {}));
}

function pick(row, cols) {
  return Object.fromEntries(Object.entries(row).filter(([k, v]) => cols.has(k) && k !== 'id' && v !== undefined));
}

const sources = [
  ['seed_restaurants.mjs', 'restaurants'],
  ['seed_bars.mjs', 'bars'],
  ['seed.mjs', 'listings'],
];

const listingCols = await columnsOf('listings');
const eventCols = await columnsOf('events');
const { data: existing, error: exErr } = await supabase.from('listings').select('name');
if (exErr) throw exErr;
const seen = new Set(existing.map((r) => key(r.name)));

const toInsert = [];
for (const [file, name] of sources) {
  let added = 0;
  for (const raw of readArray(file, name)) {
    const k = key(raw.name);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    const row = pick({ ...raw, category: normCategory(raw.category) }, listingCols);
    // Fotos que apuntaban al Storage del Supabase viejo ya no existen.
    row.photos = (raw.photos ?? []).filter((p) => typeof p === 'string' && !p.includes('supabase.co'));
    toInsert.push(row);
    added++;
  }
  console.log(`${file}: ${added} lugares nuevos`);
}

for (let i = 0; i < toInsert.length; i += 50) {
  const { error } = await supabase.from('listings').insert(toInsert.slice(i, i + 50));
  if (error) throw new Error(`insert listings: ${error.message}`);
}
console.log(`Listings insertados: ${toInsert.length}`);

// Eventos de seed.mjs (sin duplicar por título).
const { data: evExisting } = await supabase.from('events').select('title');
const evSeen = new Set((evExisting ?? []).map((r) => key(r.title)));
const events = readArray('seed.mjs', 'events')
  .filter((e) => !evSeen.has(key(e.title)))
  .map((e) => ({ ...pick(e, eventCols), photos: (e.photos ?? []).filter((p) => !String(p).includes('supabase.co')) }));
if (events.length) {
  const { error } = await supabase.from('events').insert(events);
  if (error) throw new Error(`insert events: ${error.message}`);
}
console.log(`Eventos insertados: ${events.length}`);

const { count } = await supabase.from('listings').select('*', { count: 'exact', head: true });
console.log(`Total de lugares en la base: ${count}`);
