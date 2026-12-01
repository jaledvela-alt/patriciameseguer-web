// Descarga las imágenes de la web actual (WordPress) al repositorio.
// Uso: npm run imagenes   (necesita acceso a www.patriciameseguer.es)
// Astro genera después AVIF/WebP en varios tamaños al compilar.
import { readFile, mkdir, writeFile, access } from 'node:fs/promises';
import { dirname } from 'node:path';

const { imagenes, otras } = JSON.parse(await readFile(new URL('./imagenes.json', import.meta.url), 'utf8'));
const lista = [...imagenes, ...otras];
let ok = 0, saltadas = 0, fallos = [];
for (const { url, dest } of lista) {
  try { await access(dest); saltadas++; continue; } catch {}
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    await mkdir(dirname(dest), { recursive: true });
    await writeFile(dest, Buffer.from(await r.arrayBuffer()));
    ok++; process.stdout.write('.');
  } catch (e) { fallos.push(`${url} → ${e.message}`); }
}
console.log(`\nDescargadas: ${ok} · ya existían: ${saltadas} · fallos: ${fallos.length}`);
if (fallos.length) { console.log(fallos.join('\n')); process.exitCode = 1; }
