// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.patriciameseguer.es',
  trailingSlash: 'always',
  output: 'static',
  adapter: vercel(),
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/contacto/gracias/'),
    }),
  ],
  image: {
    responsiveStyles: false,
  },
  build: { inlineStylesheets: 'auto' },
});
