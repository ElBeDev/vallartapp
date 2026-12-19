// Revisa /contenido/v1/{es,en}.json, lo que lee la app (lib/contenido.ts): cantidades, textos vacíos y
// referencias rotas. Uso: node scripts/revisar_contenido.mjs [http://localhost:3001]
const base = process.argv[2] ?? 'https://puertovallartamagico.com';
const errors = [];
const bad = (m) => errors.push(m);
const load = async (l) => {
  const r = await fetch(`${base}/contenido/v1/${l}.json`);
  if (!r.ok) throw new Error(`${l}.json respondió ${r.status}`);
  const text = await r.text();
  return { data: JSON.parse(text), kb: Math.round(Buffer.byteLength(text) / 1024) };
};
const [es, en] = await Promise.all([load('es'), load('en')]);

for (const { data: c, kb } of [es, en]) {
  const n = (s) => c.articles.filter((a) => a.section === s).length;
  console.log(`${c.lang}: ${c.destinations.length} destinos, ${n('guias')} guías, ${n('rutas')} rutas, ${n('planea')} de Planea, ${Object.keys(c.links).length} enlaces, ${Object.keys(c.photos).length} fotos, ${kb} KB`);
  const dest = new Set(c.destinations.map((d) => d.slug));
  const art = new Set(c.articles.map((a) => `${a.section}/${a.slug}`));
  const regions = new Set(c.regions.map((r) => r.key));
  const link = (k, w) => c.links[k] || bad(`${c.lang} ${w}: no existe el enlace ${k}`);
  const photo = (k, w) => c.photos[k] || bad(`${c.lang} ${w}: no existe la foto ${k}`);
  c.topDestinations.forEach((s) => dest.has(s) || bad(`imperdible sin destino: ${s}`));
  for (const d of c.destinations) {
    const w = `destino ${d.slug}`;
    photo(d.photo, w);
    d.outLinks.forEach((k) => link(k, w));
    if (d.expedia) link(d.expedia, w);
    if (!regions.has(d.region)) bad(`${w}: región ${d.region}`);
    if (!d.intro.length || !d.highlights.length || !d.howToGet || !d.faqs.length || !d.zones.length) bad(`${c.lang} ${w}: falta contenido`);
    d.guides.forEach((g) => art.has(`${g.section}/${g.slug}`) || bad(`${w}: guía ${g.slug}`));
    if (!c.hotelDestinations.some((h) => h.value === d.hotelSearch)) bad(`${w}: hoteles en ${d.hotelSearch}`);
  }
  for (const a of c.articles) {
    const w = `${a.section}/${a.slug}`;
    photo(a.photo, w);
    a.outLinks.forEach((k) => link(k, w));
    if (!a.blocks.length && !a.stops.length) bad(`${c.lang} ${w}: sin texto`);
    for (const b of a.blocks) for (const k of Object.keys(b)) if (!['h', 'p', 'list', 'tip', 'places'].includes(k)) bad(`${w}: bloque desconocido ${k}`);
    a.stops.forEach((s) => !s.destination || dest.has(s.destination) || bad(`${w}: parada ${s.destination}`));
    for (const l of a.links) {
      const [, sec, slug] = l.path.split('/');
      if (sec === 'destinos' && slug && !dest.has(slug)) bad(`${w}: ${l.path}`);
      if (['guias', 'rutas', 'planea'].includes(sec) && slug && !art.has(`${sec}/${slug}`)) bad(`${w}: ${l.path}`);
    }
  }
  if (c.climate.length !== 12) bad('clima incompleto');
  const raw = JSON.stringify(c);
  if (/<\/?[a-z]+>|\*\*/.test(raw)) bad(`${c.lang}: hay HTML o Markdown en los textos`);
}
// Los dos idiomas con la misma forma; un texto largo idéntico es una traducción que falta.
const shape = (c) => JSON.stringify([c.destinations.map((d) => [d.slug, d.faqs.length, d.intro.length]), c.articles.map((a) => [a.slug, a.blocks.length, a.stops.length])]);
if (shape(es.data) !== shape(en.data)) bad('español e inglés no tienen la misma forma');
es.data.articles.forEach((a, i) => a.description === en.data.articles[i].description && bad(`sin traducir: ${a.slug}`));
es.data.destinations.forEach((d, i) => d.intro[0] === en.data.destinations[i].intro[0] && bad(`sin traducir: ${d.slug}`));

const closed = es.data.articles.flatMap((a) => a.blocks.flatMap((b) => (b.places ?? []).filter((p) => !p.open).map((p) => `${a.slug}: ${p.slug}`)));
if (closed.length) console.log('Aviso, lugares nombrados que ya no están abiertos:', closed.join(', '));
console.log('Sin lugares relacionados:', es.data.articles.filter((a) => a.relatedTitle && !a.relatedPlaces.length).map((a) => a.slug).join(', ') || 'ninguna');
const urls = [...new Set([es, en].flatMap(({ data: c }) => [...c.destinations, ...c.articles].flatMap((x) => [x.url, ...(x.links ?? []).map((l) => l.url)])))];
const photos = Object.values(es.data.photos).map((p) => p.url);
const check = [...urls, ...photos].map((u) => u.replace('https://puertovallartamagico.com', base));
while (check.length) {
  await Promise.all(check.splice(0, 6).map(async (u) => {
    const r = await fetch(u, { method: 'HEAD' });
    if (!r.ok) bad(`${r.status} ${u}`);
  }));
}
console.log(`${urls.length} páginas y ${photos.length} fotos revisadas`);
console.log(errors.length ? `✗ ${errors.length} problemas:\n${errors.join('\n')}` : '✓ Todo bien');
process.exit(errors.length ? 1 : 0);
