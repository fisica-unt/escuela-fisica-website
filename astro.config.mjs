import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://fisica-unt.github.io',
  base: '/escuela-fisica-website',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});
