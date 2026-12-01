import type { APIRoute } from 'astro';
import { proyectos, servicios, urlProyecto, urlServicio } from '../lib/contenido';
import { CONTACTO, SITIO } from '../data/sitio';

export const GET: APIRoute = async () => {
  const p = await proyectos();
  const s = await servicios();
  const u = (r: string) => `${SITIO.url}${r}`;
  const txt = `# ${SITIO.nombre}

> ${SITIO.nombre} es interiorista y diseñadora de espacios arquitectónicos con base en Murcia (España). Su lema es «${SITIO.lema}». Une arte, escenografía y museografía con el interiorismo, con atención al diseño social, la naturaleza y la sostenibilidad.

Contacto: ${CONTACTO.email} · ${CONTACTO.telefono} · ${CONTACTO.direccion.ciudad}

## Servicios
${s.map((x) => `- [${x.data.titulo}](${u(urlServicio(x))}): ${x.data.descripcion}`).join('\n')}

## Proyectos
${p.map((x) => `- [${x.data.titulo}](${u(urlProyecto(x))}): ${x.data.subtitulo}. ${x.data.estado === 'propuesta' ? 'Propuesta (render). ' : ''}${x.data.disciplinas.join(', ')}.`).join('\n')}

## Páginas
- [Sobre mí](${u('/lo-que-soy/')}): trayectoria, de París a Murcia, y formación.
- [Contacto](${u('/contacto/')}): formulario, email y teléfono.
`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
