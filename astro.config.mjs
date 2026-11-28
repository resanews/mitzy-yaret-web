// @ts-check
import { defineConfig } from 'astro/config';

// Mientras no haya dominio propio, el sitio vive en GitHub Pages bajo /mitzy-yaret-web.
export default defineConfig({
  site: 'https://resanews.github.io',
  base: '/mitzy-yaret-web',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
});
