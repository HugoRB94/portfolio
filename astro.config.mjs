import { defineConfig } from 'astro/config';

// Cambia `site` cuando tengas la URL definitiva (o tu dominio) en Vercel.
export default defineConfig({
  site: 'https://hugo-rodriguez.vercel.app',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
