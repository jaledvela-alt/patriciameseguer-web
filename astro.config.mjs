// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.patriciameseguer.es',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/contacto/gracias/'),
    }),
  ],
  image: {
    responsiveStyles: false,
  },
  build: { inlineStylesheets: 'always', format: 'directory' },
});
