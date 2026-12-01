import type { APIRoute } from 'astro';
// Solo producción se indexa. La web de pruebas (ENTORNO=pruebas) queda fuera; además su .htaccess envía X-Robots-Tag: noindex.
export const GET: APIRoute = () => {
  const produccion = process.env.ENTORNO === 'produccion';
  const cuerpo = produccion
    ? 'User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: https://www.patriciameseguer.es/sitemap-index.xml\n'
    : 'User-agent: *\nDisallow: /\n';
  return new Response(cuerpo, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
