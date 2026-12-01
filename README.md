# patriciameseguer.es

Web de Patricia Meseguer, interiorista y diseñadora de espacios en Murcia. Sustituye a la web de WordPress y mantiene sus URLs.

Está hecha con [Astro](https://astro.build): genera HTML estático, optimiza las imágenes (AVIF y WebP en varios tamaños) y apenas carga JavaScript. Se publica en Hostinger (cuenta de velaiastudio) mediante una GitHub Action.

## Instalación

Necesitas Node 22 o superior.

```bash
npm install
npm run dev      # servidor local en http://localhost:4321
npm run build    # genera la web en dist/
npm run preview  # sirve dist/ en local
```

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Proyectos (un archivo por proyecto) | `src/content/proyectos/*.md` |
| Servicios (uno por servicio) | `src/content/servicios/*.md` |
| Contacto, menú, textos de Inicio y Sobre mí | `src/data/sitio.ts` |
| Imágenes | `src/assets/` (proyectos, servicios, páginas, marca) |
| Estilos generales (colores, tipografía) | `src/styles/global.css` |
| Formulario (PHP para Hostinger) | `public/api/contacto.php` |
| Redirecciones y cabeceras | `public/.htaccess` |
| Publicación | `.github/workflows/publicar.yml` |

Todo lo marcado como `PENDIENTE` está a la espera de que lo confirme la clienta.

## Añadir un proyecto

1. Crea la carpeta `src/assets/proyectos/<slug>/` y copia las imágenes (JPG o PNG, cuanto más grandes mejor: Astro genera los tamaños).
2. Copia un archivo de `src/content/proyectos/` como `<slug>.md`. El nombre del archivo es la URL: `/portfolio/<slug>/`.
3. Rellena la cabecera:
   - `titulo`, `subtitulo` y `descripcion` (máx. 170 caracteres, es la meta descripción).
   - `disciplinas`: una o varias de Interiorismo, Rehabilitación, Retail, Diseño efímero, Museografía, Escenografía, Dirección de arte. Sirven para los filtros.
   - `lugar`, `anio`, `alcance`: si no se conocen, `null` y no se muestran.
   - `estado`: `construido` o `propuesta`.
   - `destacado: true` para que salga en Inicio (se muestran los 4 primeros por `orden`).
   - `portada` e `imagenes`: cada imagen con `src`, un `alt` que describa lo que se ve y `tipo` (`foto` o `plano`; los planos van en su propio bloque).
4. Escribe el texto debajo, con los apartados `## El reto`, `## El concepto` y `## Solución y materiales`.
5. Si el proyecto ilustra un servicio, añade su slug en `relacionados` del servicio.
6. Si el título está en francés, añade el slug a la lista `FRANCES` de `src/lib/contenido.ts`.

## Publicación

- **Rama `main`**: se publica en producción (`FTP_DIR_PRODUCCION`).
- **Cualquier otra rama**: se publica en la web de pruebas (`FTP_DIR_PRUEBAS`), que no se indexa (robots.txt bloquea todo y se envía `X-Robots-Tag: noindex`).

Forma de trabajar: crea una rama, revisa el cambio en la web de pruebas y, si está bien, fusiona con `main`.

Secretos del repositorio en GitHub (Settings > Secrets and variables > Actions):

| Secreto | Ejemplo |
| --- | --- |
| `FTP_SERVIDOR` | `ftp.velaiastudio.com` (lo da Hostinger en Archivos > Cuentas FTP) |
| `FTP_USUARIO` | usuario FTP |
| `FTP_CLAVE` | contraseña FTP |
| `FTP_DIR_PRODUCCION` | `domains/patriciameseguer.es/public_html/` |
| `FTP_DIR_PRUEBAS` | `domains/<subdominio-de-pruebas>/public_html/` |

Variable opcional `PUBLIC_GA_ID` (Settings > Variables): el ID de Google Analytics. Si existe, aparece el aviso de cookies y la analítica solo se carga si la visitante acepta.

## Formulario de contacto

`public/api/contacto.php` valida los campos, filtra spam (campo trampa, tiempo mínimo y límite de 5 envíos por hora e IP) y envía el mensaje con `mail()` de Hostinger.

Crea en el servidor, **fuera** de `public_html`, el archivo `contacto-config.php` (al lado de `public_html`):

```php
<?php
return [
  'destino' => 'info@patriciameseguer.es',
  'remitente' => 'web@patriciameseguer.es', // un buzón del dominio, para que no vaya a spam
];
```

Para que los correos no acaben en spam, el dominio debe tener SPF y DKIM configurados en Hostinger.

## Antes de cambiar el dominio

No se toca el dominio sin aprobación. Antes:

1. Copia de seguridad completa de WordPress (archivos y base de datos).
2. Revisar los DNS, sobre todo los registros MX, para no cortar el correo de info@.
3. Comprobar que las 20 URLs actuales responden (lista en la documentación del encargo).
