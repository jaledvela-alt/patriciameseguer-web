// Datos generales del sitio. Lo que está marcado como PENDIENTE debe confirmarlo la clienta.

export const SITIO = {
  nombre: 'Patricia Meseguer',
  lema: 'Espacios que emocionan',
  url: 'https://www.patriciameseguer.es',
  descripcion:
    'Patricia Meseguer, interiorista y diseñadora de espacios en Murcia. Interiorismo, rehabilitación, retail, diseño efímero, museografía, escenografía y dirección de arte.',
  ciudad: 'Murcia',
};

export const CONTACTO = {
  email: 'info@patriciameseguer.es',
  telefono: '691 038 967',
  telefonoHref: 'tel:+34691038967',
  // PENDIENTE: confirmar si la dirección debe seguir siendo pública.
  direccion: { calle: 'Calle Palmera 1, 2B', cp: '30009', ciudad: 'Murcia', region: 'Región de Murcia', pais: 'ES' },
  mostrarDireccion: true,
  redes: [
    { nombre: 'Instagram', url: 'https://www.instagram.com/patricia_meseguer/' },
    { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/patricia-meseguer-s%C3%A1nchez-6b833262' },
    { nombre: 'Facebook', url: 'https://www.facebook.com/patti.meseguer/' },
    // PENDIENTE: Behance, enlace no publicado.
  ],
  texto:
    'Cada proyecto tiene unos requerimientos propios y para mí es muy importante escucharte para poder ofrecerte soluciones a tu medida. Llámame o escríbeme: estaré encantada de ayudarte.',
};

// Nombres de menú propuestos en el brief. PENDIENTE: visto bueno de la clienta
// (los actuales son «Lo que soy / Lo que hago / Lo que proyecto»).
export const MENU = [
  { texto: 'Proyectos', href: '/lo-que-proyecto/' },
  { texto: 'Servicios', href: '/lo-que-hago/' },
  { texto: 'Sobre mí', href: '/lo-que-soy/' },
  { texto: 'Contacto', href: '/contacto/' },
];

export const GRUPOS_SERVICIO = {
  habitar: 'Habitar y comercio',
  cultura: 'Cultura y escena',
  efimero: 'Efímero',
} as const;

// Slug del servicio -> URL actual (se mantiene).
export const URL_SERVICIO: Record<string, string> = {
  interiorismo: '/interiorismo/',
  rehabilitacion: '/rehabilitacion/',
  retail: '/retail/',
  'diseno-efimero': '/diseno-efimero/',
  museografia: '/museografia/',
  'diseno-de-escenografia': '/diseno-de-escenografia/',
  'direccion-de-arte': '/direccion-de-arte/',
};

// Textos de la web actual con erratas corregidas (ver BRIEF.md).
export const INICIO = {
  parrafos: [
    'Trabajo con una red de profesionales y proveedores de confianza. Me gusta abordar proyectos que tienen como fuente de inspiración el pensamiento, la creatividad, la precisión, la sensibilidad, la naturaleza y la sostenibilidad.',
    'Me implico en proyectos creativos como el diseño de interiores, el diseño efímero y el retail, la escenografía, el diseño de proyectos museísticos o la dirección de arte.',
    'En todos ellos el diseño social adquiere cada vez más peso: crear diseños coherentes, conscientes y responsables. Se trata de diseñar objetos, espacios y procesos de colaboración, acción y cambio a favor de nuestra sociedad.',
    'La naturaleza es muy relevante en el diseño de mis proyectos. Busco materiales resistentes, de fácil montaje y sostenibles, para que los espacios efímeros o las viviendas se integren de forma armónica en su entorno.',
  ],
};

export const SOBRE_MI = {
  titular:
    'Creadora de espacios, donde el arte busca apoderarse de nuestra percepción y de nuestros sentidos, poniendo una atención extrema a cada mínimo detalle en lo que proyecto y elaboro.',
  parrafos: [
    'Nací en París. Mis padres, de origen español, se fueron a la capital francesa: mi padre por necesidad y mi madre, una mujer bella y elegante, por el amor que le tenía. La primera parte de mi vida la viví allí, rodeada de arquitectura neoclásica y contemporánea, palacios, arte, museos, ballet y conciertos de música clásica, ya que mi madre es una entendida en todo lo que tenga que ver con las artes y el sentir de lo bello.',
    'Mis estudios en el conservatorio de piano y de ballet formaron un todo, para que mi alma de niña siga hoy siendo risueña y esté conectada con todo aquello que toca la sensibilidad y la belleza.',
    'De sangre española, queríamos vivir en España y aquí cursé Historia del Arte, cuyos recuerdos son maravillosos: cada día descubría obras de arte de todos los países de nuestra tierra. Como había crecido entre museos, cogida de la mano de mi madre, pensé que un máster de museología y de gestión de espacios expositivos era lo más idóneo para completar mi formación. Con el tiempo, mi pasión por la arquitectura y el diseño me llevó a estudiar de nuevo, esta vez el Grado en Diseño de Interiores.',
    'Mis proyectos están íntimamente ligados al arte, la sensibilidad por la belleza y los detalles.',
  ],
  cita: 'La luz, la materia, el vacío, el sonido, lo natural, lo artificial buscan unirse para que la arquitectura te emocione.',
  formacion: [
    'Conservatorio de piano y ballet',
    'Historia del Arte',
    'Máster en museología y gestión de espacios expositivos',
    'Grado en Diseño de Interiores',
  ],
};

export const PROYECTOS_INTRO =
  'Trato de buscar lo que no se ha hecho. La cuestión es no dejarse llevar a un lugar común. Lo importante es poder viajar a otros mundos llenos de poesía y belleza.';
