import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const imagen = z.object({
  src: z.string(),
  alt: z.string(),
  tipo: z.enum(['foto', 'plano']).default('foto'),
  oculta: z.boolean().default(false),
  grupo: z.string().optional(), // p. ej. «Propuesta conceptual» o «Proyecto realizado»
});

const lista = z.array(z.string()).nullish().transform((v) => v ?? []);

export const DISCIPLINAS = ['Interiorismo', 'Rehabilitación', 'Retail', 'Diseño efímero', 'Museografía', 'Escenografía', 'Dirección de arte'] as const;

const proyectos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    tituloOriginal: z.string().optional(),
    subtitulo: z.string(),
    descripcion: z.string().max(170),
    disciplinas: z.array(z.enum(DISCIPLINAS)).min(1),
    lugar: z.string().nullable(),
    anio: z.number().nullable(),
    alcance: z.string().nullable(),
    estado: z.enum(['construido', 'propuesta', 'pendiente']),
    cliente: z.string().optional(),
    color: z.string().regex(/^#[0-9a-f]{6}$/i).optional(), // tono de la obra; si falta, se saca de la portada
    destacado: z.boolean().default(false),
    orden: z.number(),
    portada: imagen,
    imagenes: z.array(imagen),
  }),
});

const servicios = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/servicios' }),
  schema: z.object({
    titulo: z.string(),
    grupo: z.enum(['habitar', 'cultura', 'efimero']),
    orden: z.number(),
    promesa: z.string(),
    descripcion: z.string().max(170),
    imagen: imagen,
    incluye: lista,
    tipos: lista,
    comoTrabajo: lista,
    claves: lista,
    relacionados: z.array(z.string()).default([]),
  }),
});

export const collections = { proyectos, servicios };
