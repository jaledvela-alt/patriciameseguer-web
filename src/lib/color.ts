import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

// Color de cada obra, sacado de su imagen de portada: el tono vivo que más se repite.
// Sirve para teñir fondos, sombras y detalles de esa obra sin inventar una paleta.
const cache = new Map<string, string>();
const RESERVA = '#a24e42';

export async function colorDeObra(src: string): Promise<string> {
  if (cache.has(src)) return cache.get(src)!;
  let color = RESERVA;
  try {
    const ruta = fileURLToPath(new URL(`../assets/${src}`, import.meta.url));
    const { data } = await sharp(ruta).resize(48, 48, { fit: 'fill' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const cubos = new Map<number, { n: number; r: number; g: number; b: number }>();
    for (let i = 0; i < data.length; i += 3) {
      const r = data[i] / 255, g = data[i + 1] / 255, b = data[i + 2] / 255;
      const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
      const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
      if (s < 0.3 || l < 0.15 || l > 0.75) continue;
      let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      const cubo = Math.round(((h * 60 + 360) % 360) / 24) % 15;
      const c = cubos.get(cubo) ?? { n: 0, r: 0, g: 0, b: 0 };
      c.n++; c.r += data[i]; c.g += data[i + 1]; c.b += data[i + 2];
      cubos.set(cubo, c);
    }
    const mejor = [...cubos.values()].sort((a, b) => b.n - a.n)[0];
    if (mejor && mejor.n > 20) {
      const hex = (v: number) => Math.round(v / mejor.n).toString(16).padStart(2, '0');
      color = `#${hex(mejor.r)}${hex(mejor.g)}${hex(mejor.b)}`;
    }
  } catch {}
  cache.set(src, color);
  return color;
}

import type { Proyecto } from './contenido';
export const colorProyecto = (p: Proyecto) => (p.data.color ? Promise.resolve(p.data.color) : colorDeObra(p.data.portada.src));
