import { defineConfig } from 'astro/config';

// Con dominio propio: site = 'https://tudominio.dev' y quitar `base`.
export default defineConfig({
  build: { inlineStylesheets: 'always' },
  site: 'https://arobert-s.github.io',
  base: '/arobert-blog',
});
