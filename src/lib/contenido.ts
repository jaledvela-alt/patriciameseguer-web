import { getCollection, type CollectionEntry } from 'astro:content';
import { URL_SERVICIO } from '../data/sitio';

export type Proyecto = CollectionEntry<'proyectos'>;
export type Servicio = CollectionEntry<'servicios'>;

export const urlProyecto = (p: Proyecto | string) => `/portfolio/${typeof p === 'string' ? p : p.id}/`;
export const urlServicio = (s: Servicio | string) => URL_SERVICIO[typeof s === 'string' ? s : s.id];

export async function proyectos() {
  return (await getCollection('proyectos')).sort((a, b) => a.data.orden - b.data.orden);
}
export async function servicios() {
  return (await getCollection('servicios')).sort((a, b) => a.data.orden - b.data.orden);
}

export const ETIQUETA_ESTADO = { construido: 'Construido', propuesta: 'Propuesta', pendiente: null } as const;

// Normaliza una disciplina para usarla en filtros y atributos.
export const claveDisciplina = (d: string) =>
  d.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '-');

// Títulos que se conservan en francés: se marcan con lang="fr" y cursiva.
const FRANCES = new Set(['juste-la-fin-du-monde', 'cubes-marins', 'le-plaisir-de-diner', 'le-grand-bleu']);
export const tituloFrances = (p: Proyecto) => FRANCES.has(p.id);
