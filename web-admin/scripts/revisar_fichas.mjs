// Revisa fichas de data/fichas/ antes de cargarlas (docs/datos/plan-de-fichas.md, sección 8).
//
// Uso, desde web-admin/:
//   node scripts/revisar_fichas.mjs ../data/fichas/hoteles/lote-01-….json   (o una carpeta)
//   node scripts/revisar_fichas.mjs ../data/fichas --sin-red                 (sin abrir URLs)
// Con SUPABASE_URL y SUPABASE_ANON_KEY (o SUPABASE_SERVICE_KEY) también compara con la base: avisa si
// una ficha nueva ya existe con otro slug.
//
// Abre cada enlace de plataforma, el sitio y las fotos: atrapa los 404 y las redirecciones a una
// búsqueda o a la portada. Booking, Expedia y Viator suelen bloquear a los scripts: eso sale como
// aviso y se corrobora en el navegador, que es la comprobación que cuenta.
//
// Sale con código 1 si hay errores.
import path from 'node:path';
import { checkAgainstBase, checkDuplicates, checkFicha, checkLink, pool, probe, readBase, readFichas } from './fichas-lib.mjs';

const args = process.argv.slice(2);
const offline = args.includes('--sin-red');
const targets = args.filter((a) => !a.startsWith('--'));
if (!targets.length) {
  console.error('Uso: node scripts/revisar_fichas.mjs <archivo.json o carpeta> [--sin-red]');
  process.exit(2);
}

const entries = readFichas(targets);
const dups = checkDuplicates(entries);
const base = await readBase().catch((e) => {
  console.warn(`(no pude leer la base: ${e.message})`);
  return null;
});

const results = entries.map((e, i) => {
  const { errors, warnings } = checkFicha(e.ficha, { file: e.file });
  errors.push(...(dups.get(i) ?? []));
  const notes = [];
  if (base) {
    const b = checkAgainstBase(e.ficha, base);
    errors.push(...b.errors);
    notes.push(...b.notes);
  }
  return { ...e, errors, warnings, notes };
});

if (!offline) {
  // Todo lo que hay que abrir, de 4 en 4.
  const jobs = [];
  for (const r of results) {
    const f = r.ficha;
    for (const [platform, url] of Object.entries(f.links ?? {})) jobs.push({ r, kind: 'link', platform, url });
    if (f.website) jobs.push({ r, kind: 'web', url: f.website });
    for (const p of f.photos ?? []) if (p.url) jobs.push({ r, kind: 'foto', url: p.url });
  }
  process.stdout.write(`Abriendo ${jobs.length} URLs…\n`);
  await pool(jobs, 4, async (job) => {
    if (job.kind === 'link') {
      const res = await checkLink(job.platform, job.url);
      if (res.error) job.r.errors.push(res.error);
      if (res.warning) job.r.warnings.push(res.warning);
      return;
    }
    const res = await probe(job.url, { method: job.kind === 'foto' ? 'HEAD' : 'GET' });
    if (res.status === 404 || res.status === 410) job.r.errors.push(`${job.kind}: no existe (${res.status}) ${job.url}`);
    else if (!(res.status >= 200 && res.status < 400)) job.r.warnings.push(`${job.kind}: no se pudo abrir (${res.status || res.error}) ${job.url}`);
  });
}

let nErr = 0;
let nWarn = 0;
let lastFile = '';
for (const r of results) {
  if (r.file !== lastFile) {
    console.log(`\n${path.relative(process.cwd(), r.file)}`);
    lastFile = r.file;
  }
  const mark = r.errors.length ? '✗' : r.warnings.length ? '·' : '✓';
  console.log(`  ${mark} ${r.ficha.slug ?? `(ficha ${r.index + 1})`}${r.notes.length ? `  — ${r.notes.join('; ')}` : ''}`);
  for (const e of r.errors) console.log(`      ERROR  ${e}`);
  for (const w of r.warnings) console.log(`      aviso  ${w}`);
  nErr += r.errors.length;
  nWarn += r.warnings.length;
}
const ok = results.filter((r) => !r.errors.length).length;
console.log(`\n${results.length} fichas: ${ok} sin errores, ${nErr} errores, ${nWarn} avisos.${base ? '' : ' (Sin comparar con la base: faltan SUPABASE_URL y una llave.)'}`);
process.exit(nErr ? 1 : 0);
