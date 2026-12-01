import { CONTACTO, SITIO } from '../data/sitio';
import { urlProyecto, type Proyecto } from './contenido';

// Solo datos confirmados y publicados en la web actual.
export function negocioLocal() {
  const d = CONTACTO.direccion;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITIO.url}/#negocio`,
    name: SITIO.nombre,
    slogan: SITIO.lema,
    description: SITIO.descripcion,
    url: `${SITIO.url}/`,
    email: CONTACTO.email,
    telephone: '+34 691 038 967',
    ...(CONTACTO.mostrarDireccion && {
      address: { '@type': 'PostalAddress', streetAddress: d.calle, postalCode: d.cp, addressLocality: d.ciudad, addressRegion: d.region, addressCountry: d.pais },
    }),
    areaServed: { '@type': 'City', name: 'Murcia' }, // PENDIENTE: confirmar zona de trabajo
    founder: { '@id': `${SITIO.url}/#patricia` },
    sameAs: CONTACTO.redes.map((r) => r.url),
  };
}

export function persona() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITIO.url}/#patricia`,
    name: 'Patricia Meseguer',
    jobTitle: 'Interiorista y diseñadora de espacios arquitectónicos',
    birthPlace: { '@type': 'City', name: 'París' },
    worksFor: { '@id': `${SITIO.url}/#negocio` },
    url: `${SITIO.url}/lo-que-soy/`,
    sameAs: CONTACTO.redes.map((r) => r.url),
  };
}

export function proyectoLd(p: Proyecto) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: p.data.titulo,
    alternativeHeadline: p.data.subtitulo,
    description: p.data.descripcion,
    url: `${SITIO.url}${urlProyecto(p)}`,
    creator: { '@id': `${SITIO.url}/#patricia` },
    genre: p.data.disciplinas.join(', '),
    ...(p.data.lugar && { locationCreated: { '@type': 'Place', name: p.data.lugar } }),
    ...(p.data.anio && { dateCreated: String(p.data.anio) }),
    inLanguage: 'es',
  };
}

export function migas(items: { nombre: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.nombre, item: `${SITIO.url}${it.url}` })),
  };
}
