import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jorgeacebes.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
