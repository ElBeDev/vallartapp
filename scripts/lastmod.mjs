#!/usr/bin/env node
// Fecha del último cambio de las guías, rutas, destinos y páginas fijas, para el <lastmod> del sitemap (web/app/sitemap.ts).
// Lo corre deploy-vps.sh antes de subir web/, porque en el servidor no hay git. Escribe web/lib/lastmod.json.
//   node scripts/lastmod.mjs
// Cada guía y destino toma la fecha del renglón más nuevo de su propio bloque (español e inglés), no la del archivo entero:
// si todo llevara la misma fecha, Google dejaría de hacerle caso. Fichas y eventos no van aquí: usan su fecha de revisión.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64e6 });
const dia = (s) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Mexico_City' }).format(new Date(s * 1000));

/** Los renglones de un archivo con la fecha de su último cambio (hoy, si aún no está en git). */
function renglones(archivo) {
  const out = [];
  let fecha = 0;
  for (const l of git('blame', '--line-porcelain', '--', archivo).split('\n')) {
    if (l.startsWith('author-time ')) fecha = Number(l.slice(12));
    else if (l.startsWith('\t')) out.push({ texto: l.slice(1), fecha });
  }
  return out;
}

/** { slug: fecha } de un archivo con un bloque por slug. `inicio` reconoce el renglón donde empieza cada uno. */
function bloques(archivo, inicio) {
  const fechas = {};
  let slug = null;
  for (const { texto, fecha } of renglones(archivo)) {
    const m = texto.match(inicio);
    if (m) slug = m[1];
    else if (/^(\];|\};|export |const )/.test(texto)) slug = null;
    if (slug) fechas[slug] = Math.max(fechas[slug] ?? 0, fecha);
  }
  return fechas;
}
const mayor = (a, b) => Object.fromEntries(Object.keys(a).map((k) => [k, dia(Math.max(a[k], b[k] ?? 0))]));

const ES = /^ {4}"?slug"?: ['"]([^'"]+)['"]/;
const EN = /^ {2}'?([a-z0-9-]+)'?: \{/;
const guias = bloques('web/lib/articles.ts', ES);
const guiasEn = bloques('web/lib/en/articles-en.ts', EN);
const faltan = Object.keys(guiasEn).filter((k) => !guias[k]);
if (faltan.length) throw new Error(`Guías con inglés que no se encontraron en articles.ts: ${faltan.join(', ')}`);
const articulos = mayor(guias, guiasEn);
const destinos = mayor(bloques('web/lib/destinations.ts', ES), bloques('web/lib/en/destinations-en.ts', EN));

const paginas = {};
for (const [ruta, dir] of [['/', ''], ['/mapa', 'mapa/'], ['/app', 'app/'], ['/para-negocios', 'para-negocios/'], ['/destinos', 'destinos/'], ['/que-hacer', 'que-hacer/'], ['/guias', 'guias/'], ['/rutas', 'rutas/'], ['/planea', 'planea/'], ['/eventos', 'eventos/']]) {
  const f = `:(literal)web/app/[lang]/${dir}page.tsx`;
  const s = git('status', '--porcelain', '--', f).trim() ? Date.now() / 1000 : Number(git('log', '-1', '--format=%at', '--', f).trim());
  if (!s) throw new Error(`Sin fecha para ${ruta}`);
  paginas[ruta] = dia(s);
}
writeFileSync(join(ROOT, 'web/lib/lastmod.json'), `${JSON.stringify({ paginas, articulos, destinos }, null, 2)}\n`);
console.log(`lastmod: ${Object.keys(paginas).length} páginas, ${Object.keys(articulos).length} guías y ${Object.keys(destinos).length} destinos → web/lib/lastmod.json`);
