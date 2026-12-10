// Reglas de las fichas de data/fichas/ (docs/datos/plan-de-fichas.md y data/fichas/LEEME.md).
// Las usan revisar_fichas.mjs (antes de cargar) y cargar_fichas.mjs (no carga nada con errores).
//
// Errores: impiden cargar. Avisos: se pueden cargar, pero hay que mirarlos. Lo que falta en una ficha
// sin verified_at es aviso (está "por comprobar"); en una ficha verificada es error.
import fs from 'node:fs';
import path from 'node:path';

export const CATEGORIES = {
  Hotels: 'hoteles',
  Activities: 'tours',
  'Yacht Rentals': 'yates',
  Beaches: 'playas',
  Restaurants: 'restaurantes',
  'Bars & Nightlife': 'bares',
  'Spas & Wellness': 'spas',
  Shopping: 'compras',
  'Car & Moto Rental': 'renta-de-autos',
};

// Las 12 de la app (enum Neighborhood de Swift) y las que por ahora solo entiende la web.
export const NEIGHBORHOODS = [
  'centro', 'zonaRomantica', 'marina', 'hotelZone', 'nuevaVallarta', 'bucerías', 'laCruz', 'puntaMita', 'sayulita', 'sanPancho', 'yelapa', 'mismaloya',
  'bocaDeTomatlan', 'lasAnimas', 'quimixto', 'majahuitas', 'islasMarietas', 'loDeMarcos', 'guayabitos', 'sanSebastian', 'mascota', 'talpa', 'elTuito', 'sierra',
];

// Vocabulario cerrado de etiquetas (sección 7 del plan). Categorías sin lista: solo aviso.
const TOUR_TAGS = ['en barco', 'snorkel', 'buceo', 'ballenas', 'tirolesa', 'naturaleza', 'cultura', 'comida', 'para niños', 'privado', 'día completo', 'medio día'];
export const TAGS = {
  Hotels: ['todo incluido', 'boutique', 'solo adultos', 'frente al mar', 'familiar', 'lujo', 'económico', 'con spa', 'lgbt+', 'pet friendly', 'vista a la bahía'],
  Activities: TOUR_TAGS,
  'Yacht Rentals': TOUR_TAGS,
  Restaurants: ['mariscos', 'tacos', 'mexicana', 'internacional', 'frente al mar', 'desayunos', 'romántico', 'vegetariano', 'económico', 'de autor', 'italiana', 'española', 'asiática', 'cortes'],
  'Bars & Nightlife': ['azotea', 'en la playa', 'mezcal', 'cerveza artesanal', 'música en vivo', 'antro', 'lgbt+', 'cócteles', 'drag', 'para bailar'],
  'Spas & Wellness': ['masajes', 'temazcal', 'faciales', 'yoga', 'aguas termales', 'lgbt+'],
  Beaches: ['para nadar', 'surf', 'snorkel', 'familiar', 'tranquila', 'solo en lancha', 'con servicios', 'atardecer'],
};

// Plataformas por categoría (igual que web/lib/cta.ts y el panel). Booking solo en hoteles.
export const PLATFORMS_BY_CATEGORY = {
  Hotels: ['booking', 'expedia', 'hotelscom', 'vrbo'],
  Activities: ['civitatis', 'getyourguide', 'viator'],
  'Yacht Rentals': ['civitatis', 'getyourguide', 'viator'],
  'Spas & Wellness': ['civitatis', 'getyourguide', 'viator'],
  'Car & Moto Rental': ['discovercars', 'expedia'],
};

export const HOSTS = {
  booking: /(^|\.)booking\.com$/,
  expedia: /(^|\.)expedia\.(com|mx|com\.mx)$/,
  hotelscom: /(^|\.)(hotels|hoteles)\.com$/,
  vrbo: /(^|\.)vrbo\.com$/,
  civitatis: /(^|\.)civitatis\.com$/,
  getyourguide: /(^|\.)getyourguide\.(com|es|com\.mx)$/,
  viator: /(^|\.)viator\.com$/,
  discovercars: /(^|\.)discovercars\.com$/,
};

// Fotos: de Commons o de nuestro sitio (nunca enlazadas de otro servidor: el cargador las sube al Storage).
const PHOTO_HOSTS = /^(upload\.wikimedia\.org|thumb\.wikimedia\.org|puertovallartamagico\.com)$/;
export const SITE_PHOTOS = 'https://puertovallartamagico.com/fotos/';

const KNOWN_KEYS = new Set([
  'slug', 'name', 'category', 'neighborhood', 'address', 'latitude', 'longitude', 'description_es', 'description_en',
  'price_range', 'phone', 'website', 'instagram', 'facebook', 'open_hours', 'operator', 'tags', 'is_lgbt_friendly',
  'photos', 'links', 'sources', 'por_comprobar', 'verified_at', 'notes',
]);

// Lat 20.2–21.1 y lng −105.7 a −104.7: de Guayabitos a Talpa y de Cabo Corrientes a Mascota.
const BOUNDS = { lat: [20.2, 21.1], lng: [-105.7, -104.7] };

export const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

export function normName(name) {
  return String(name ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' y ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Lee uno o varios archivos o carpetas de data/fichas (todas las .json de adentro). */
export function readFichas(args) {
  const files = [];
  const walk = (p) => {
    const stat = fs.statSync(p);
    if (stat.isDirectory()) for (const f of fs.readdirSync(p).sort()) walk(path.join(p, f));
    else if (p.endsWith('.json')) files.push(p);
  };
  for (const a of args) walk(path.resolve(a));
  const out = [];
  for (const file of files) {
    let data;
    try {
      data = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (e) {
      throw new Error(`${file}: JSON inválido (${e.message})`);
    }
    if (!Array.isArray(data)) throw new Error(`${file}: debe ser un arreglo de fichas`);
    data.forEach((ficha, i) => out.push({ file, index: i, ficha }));
  }
  return out;
}

function isUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

/** "Vallarta" a secas en un texto: ni Puerto, ni Nuevo, ni Marina delante, ni parte de un nombre propio. */
function bareVallarta(text, ficha) {
  const allowed = [ficha.name, ficha.operator, 'Vallarta Adventures', 'Vallarta Mágico', 'Riviera Vallarta'].filter(Boolean);
  let t = String(text ?? '');
  for (const a of allowed) t = t.split(a).join(' ');
  return /(?<!Puerto |Nuevo |Marina )\bVallarta\b/.test(t);
}

/** Revisa una ficha sin red. Devuelve { errors, warnings }. */
export function checkFicha(ficha, { file } = {}) {
  const errors = [];
  const warnings = [];
  const verified = !!ficha.verified_at;
  const missing = (msg) => (verified ? errors : warnings).push(msg);

  for (const k of Object.keys(ficha)) if (!KNOWN_KEYS.has(k)) warnings.push(`campo desconocido "${k}"`);

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(ficha.slug ?? '')) errors.push('slug inválido (minúsculas, números y guiones)');
  if (!ficha.name?.trim()) errors.push('falta name');
  else if (/\bPV\b/.test(ficha.name)) warnings.push('el nombre lleva "PV": ¿es el nombre real?');

  const cat = ficha.category;
  if (!CATEGORIES[cat]) errors.push(`category inválida "${cat}"`);
  else if (file && !file.split(path.sep).includes(CATEGORIES[cat])) warnings.push(`está en otra carpeta que su categoría (${CATEGORIES[cat]}/)`);
  if (!NEIGHBORHOODS.includes(ficha.neighborhood)) errors.push(`neighborhood inválido "${ficha.neighborhood}" (lista en data/fichas/LEEME.md)`);

  if (!ficha.address?.trim()) {
    if (['Beaches', 'Activities', 'Yacht Rentals'].includes(cat)) warnings.push('sin dirección');
    else missing('falta address');
  }

  const { latitude: lat, longitude: lng } = ficha;
  // Tours y yates sin muelle fijo (salen de donde esté el hotel) pueden ir sin coordenadas.
  if (lat == null || lng == null) ['Activities', 'Yacht Rentals'].includes(cat) ? warnings.push('sin coordenadas') : missing('sin coordenadas');
  else if (typeof lat !== 'number' || typeof lng !== 'number') errors.push('latitude y longitude deben ser números');
  else if (lat < BOUNDS.lat[0] || lat > BOUNDS.lat[1] || lng < BOUNDS.lng[0] || lng > BOUNDS.lng[1]) errors.push(`coordenadas fuera de la bahía (${lat}, ${lng})`);

  for (const k of ['description_es', 'description_en']) {
    const d = ficha[k]?.trim();
    if (!d) missing(`falta ${k}`);
    else {
      if (d.length < 250 || d.length > 650) warnings.push(`${k} mide ${d.length} caracteres (plan: 300–600)`);
      if (bareVallarta(d, ficha)) errors.push(`${k} dice "Vallarta" a secas: es "Puerto Vallarta"`);
      if (/\$\s?\d|\bMXN\b|\bUSD\b|\d+\s?(pesos|dólares|dollars)/i.test(d)) warnings.push(`${k} parece tener precios`);
    }
  }

  if (!Number.isInteger(ficha.price_range) || ficha.price_range < 0 || ficha.price_range > 4) errors.push('price_range debe ser 0–4');
  if (ficha.phone && !/^\+\d[\d\s-]{7,}$/.test(ficha.phone)) warnings.push(`teléfono con formato raro "${ficha.phone}" (+52 322 …)`);
  for (const k of ['website', 'facebook']) if (ficha[k] && !isUrl(ficha[k])) errors.push(`${k} no es una URL`);
  if (ficha.instagram && !/^@[\w.]+$/.test(ficha.instagram) && !/^https:\/\/(www\.)?instagram\.com\//.test(ficha.instagram)) warnings.push(`instagram con formato raro "${ficha.instagram}" (@usuario)`);

  const tags = ficha.tags ?? [];
  if (!Array.isArray(tags)) errors.push('tags debe ser un arreglo');
  else {
    if (tags.length < 3 || tags.length > 6) warnings.push(`${tags.length} etiquetas (plan: 3–6)`);
    const vocab = TAGS[cat];
    if (vocab) {
      const bad = tags.filter((t) => !vocab.includes(t));
      if (bad.length) errors.push(`etiquetas fuera del vocabulario: ${bad.join(', ')} (sección 7 del plan)`);
    } else if (tags.length) warnings.push(`${cat} no tiene vocabulario de etiquetas en el plan: agrégalo primero`);
  }
  if (typeof ficha.is_lgbt_friendly !== 'boolean') warnings.push('falta is_lgbt_friendly (true/false)');

  const photos = ficha.photos ?? [];
  if (!Array.isArray(photos)) errors.push('photos debe ser un arreglo');
  else {
    if (photos.length === 0) warnings.push('sin fotos: usará la foto del destino');
    photos.forEach((p, i) => {
      const where = `foto ${i + 1}`;
      if (!!p.url === !!p.file) errors.push(`${where}: lleva url o file (uno de los dos)`);
      if (p.url) {
        try {
          if (!PHOTO_HOSTS.test(new URL(p.url).hostname)) errors.push(`${where}: solo de Wikimedia Commons o de nuestro sitio`);
        } catch {
          errors.push(`${where}: url inválida`);
        }
      }
      if (p.file && file) {
        const full = path.join(path.dirname(file), 'fotos', p.file);
        if (!fs.existsSync(full)) errors.push(`${where}: no existe ${path.relative(process.cwd(), full)}`);
      }
      for (const k of ['author', 'license', 'source']) if (!p[k]?.trim()) errors.push(`${where}: falta ${k}`);
      if (p.license && !/CC BY|CC0|public domain|dominio p[uú]blico|permiso/i.test(p.license)) warnings.push(`${where}: licencia "${p.license}" no parece libre`);
    });
  }

  const links = ficha.links ?? {};
  const allowed = PLATFORMS_BY_CATEGORY[cat] ?? [];
  for (const [platform, url] of Object.entries(links)) {
    if (!HOSTS[platform]) {
      errors.push(`links: plataforma desconocida "${platform}"`);
      continue;
    }
    if (platform === 'booking' && cat !== 'Hotels') errors.push('links: Booking solo va en hoteles');
    else if (!allowed.includes(platform)) errors.push(`links: ${platform} no va en ${cat}`);
    try {
      const u = new URL(url);
      if (u.protocol !== 'https:' || !HOSTS[platform].test(u.hostname)) errors.push(`links.${platform}: no es una página https de ${platform}`);
      if (u.search || u.hash) errors.push(`links.${platform}: quita los parámetros (${u.search}${u.hash})`);
    } catch {
      errors.push(`links.${platform}: URL inválida`);
    }
  }
  if (cat === 'Hotels' && !links.booking && !links.expedia) warnings.push('hotel sin página en Booking ni Expedia (el botón buscará el nombre)');
  if (['Activities', 'Yacht Rentals'].includes(cat) && Object.keys(links).length === 0) warnings.push('tour sin página en ninguna plataforma');

  if (!Array.isArray(ficha.sources) || ficha.sources.length === 0) missing('sin sources');
  const pending = ficha.por_comprobar ?? [];
  if (ficha.verified_at != null && !/^\d{4}-\d{2}-\d{2}$/.test(ficha.verified_at)) errors.push('verified_at debe ser AAAA-MM-DD o null');
  if (verified && pending.length) errors.push(`tiene verified_at pero quedan cosas por comprobar: ${pending.join('; ')}`);
  if (!verified) warnings.push(`sin verified_at: entra como NO verificada${pending.length ? ` (por comprobar: ${pending.join('; ')})` : ''}`);

  return { errors, warnings };
}

/** Duplicados de slug y de nombre entre todas las fichas leídas. */
export function checkDuplicates(entries) {
  const out = new Map(); // index → errores
  const bySlug = new Map();
  const byName = new Map();
  entries.forEach((e, i) => {
    const s = e.ficha.slug;
    const n = `${e.ficha.category}|${normName(e.ficha.name)}`;
    if (bySlug.has(s)) out.set(i, [...(out.get(i) ?? []), `slug repetido con ${path.basename(entries[bySlug.get(s)].file)}`]);
    else bySlug.set(s, i);
    if (byName.has(n)) out.set(i, [...(out.get(i) ?? []), `mismo nombre que otra ficha en ${path.basename(entries[byName.get(n)].file)}`]);
    else byName.set(n, i);
  });
  return out;
}

/** Lo que hay en la base (slug, nombre, ref_code), si hay llave. null si no. */
export async function readBase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY ?? process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const res = await fetch(`${url}/rest/v1/listings?select=id,slug,ref_code,name,category,photos,photo_credits&limit=5000`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  });
  if (!res.ok) throw new Error(`La base respondió ${res.status}`);
  return res.json();
}

/** Compara con la base: una ficha nueva con el nombre de una que ya existe debe usar su slug. */
export function checkAgainstBase(ficha, base) {
  const errors = [];
  const notes = [];
  const same = base.find((r) => r.slug === ficha.slug);
  if (same) {
    notes.push(`actualiza ${same.ref_code} (en la base: "${same.name}")`);
    if (same.category !== ficha.category) notes.push(`cambia de categoría: ${same.category} → ${ficha.category}`);
  } else {
    const twin = base.find((r) => normName(r.name) === normName(ficha.name));
    if (twin) errors.push(`ya existe en la base como "${twin.slug}" (${twin.ref_code}): usa ese slug para actualizarla`);
    else notes.push('ficha nueva');
  }
  return { errors, notes };
}

// ── Red ────────────────────────────────────────────────────────────────────

/** Abre una URL como un navegador. { status, finalUrl, error } */
export async function probe(url, { method = 'GET' } = {}) {
  try {
    const res = await fetch(url, { method, redirect: 'follow', headers: { 'User-Agent': UA, 'Accept-Language': 'es-MX,es;q=0.9,en;q=0.8' }, signal: AbortSignal.timeout(20000) });
    res.body?.cancel?.().catch(() => {});
    return { status: res.status, finalUrl: res.url };
  } catch (e) {
    return { status: 0, finalUrl: url, error: e.cause?.code ?? e.name };
  }
}

const SEARCH_RE = /searchresults|hotel-search|\/search|\/s\/|\/buscar/i;

/** ¿La página de la plataforma sigue ahí? Las que bloquean robots (403, 429…) quedan para el navegador. */
export async function checkLink(platform, url) {
  const r = await probe(url);
  const final = new URL(r.finalUrl);
  const original = new URL(url);
  if (r.status === 404 || r.status === 410) return { error: `${platform}: ya no existe (${r.status})` };
  if (r.status >= 200 && r.status < 300) {
    if (SEARCH_RE.test(final.pathname)) return { error: `${platform}: redirige a una búsqueda (${final.pathname})` };
    if (/^\/([a-z]{2}(-[a-z]{2})?\/?)?$/i.test(final.pathname)) return { error: `${platform}: redirige a la portada` };
    const key = (p) => p.replace(/\.[a-z]{2}(-[a-z]{2})?\.html$/i, '.html').replace(/\/$/, '').split('/').pop();
    if (final.hostname.replace(/^www\./, '') === original.hostname.replace(/^www\./, '') && key(final.pathname) !== key(original.pathname)) {
      return { warning: `${platform}: redirige a otra página (${final.pathname}): corrobóralo en el navegador` };
    }
    return { ok: true };
  }
  return { warning: `${platform}: no se pudo comprobar (${r.status || r.error}): corrobóralo en el navegador` };
}

/** Corre `fn` sobre `items` con `n` a la vez. */
export async function pool(items, n, fn) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(n, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i], i);
      }
    }),
  );
  return out;
}
