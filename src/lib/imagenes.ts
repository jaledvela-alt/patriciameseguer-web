import type { ImageMetadata } from 'astro';

// Todas las imágenes del repositorio (src/assets). Se resuelven por ruta relativa,
// p. ej. "proyectos/laberinto/01-....jpg". Si aún no se han descargado,
// los componentes muestran un hueco marcado como pendiente.
const archivos = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,jpeg,png,webp,avif}');

export async function cargarImagen(src: string): Promise<ImageMetadata | null> {
  const cargador = archivos[`/src/assets/${src}`];
  if (!cargador) return null;
  return (await cargador()).default;
}

export function hayImagen(src: string): boolean {
  return Boolean(archivos[`/src/assets/${src}`]);
}
