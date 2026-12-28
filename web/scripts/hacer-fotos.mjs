// Deja cada foto de public/fotos en varios tamaños, en public/fotos-web/<foto>-<ancho>.webp y .avif. Corre solo antes de `dev` y `build`.
// Se hace en la Mac y scripts/deploy-vps.sh las sube ya listas: cuando el servidor las achicaba al momento, la memoria pasaba de
// 150 a 850 MB y PM2 reiniciaba la web varias veces al día (28 dic 2026). Mismo método que Valle de Bravo Mágico.
// La página pide siempre el .webp; al navegador que entiende AVIF (pesa la mitad) next.config.ts le da el .avif.
// Solo rehace las que cambiaron. No van a git, porque salen de public/fotos.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const web = path.resolve(import.meta.dirname, '..');
const de = path.join(web, 'public/fotos');
const a = path.join(web, 'public/fotos-web');
const lista = path.join(a, 'lista.json');
const ANCHOS = JSON.parse(fs.readFileSync(path.join(web, 'lib/anchos.json'), 'utf8'));
const FORMATOS = { webp: { quality: 74 }, avif: { quality: 47, chromaSubsampling: '4:2:0' } }; // pesan y se ven como las que hacía Next (28 dic 2026)

fs.mkdirSync(a, { recursive: true });
const antes = fs.existsSync(lista) ? JSON.parse(fs.readFileSync(lista, 'utf8')) : {};
const ahora = {};
const buenas = new Set(['lista.json']);
let hechas = 0;

for (const archivo of fs.readdirSync(de, { recursive: true }).filter((f) => f.endsWith('.jpg')).sort()) {
  const nombre = archivo.replace(/\.jpg$/, '');
  fs.mkdirSync(path.dirname(path.join(a, nombre)), { recursive: true });
  const original = fs.readFileSync(path.join(de, archivo));
  const huella = crypto.createHash('sha1').update(original).update(JSON.stringify(FORMATOS)).digest('hex');
  ahora[nombre] = huella;
  for (const ancho of ANCHOS) {
    for (const [formato, opciones] of Object.entries(FORMATOS)) {
      const salida = `${nombre}-${ancho}.${formato}`;
      buenas.add(salida);
      if (antes[nombre] === huella && fs.existsSync(path.join(a, salida))) continue;
      // Si la foto es más chica que el tamaño pedido, se queda como está: no se estira.
      await sharp(original).rotate().resize({ width: ancho, withoutEnlargement: true }).toFormat(formato, opciones).toFile(path.join(a, salida));
      hechas++;
    }
  }
}
for (const f of fs.readdirSync(a, { recursive: true })) if (/\.\w+$/.test(f) && !buenas.has(f)) fs.rmSync(path.join(a, f));
fs.writeFileSync(lista, JSON.stringify(ahora));
console.log(`fotos: ${Object.keys(ahora).length}, ${hechas} tamaños nuevos`);
