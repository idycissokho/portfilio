import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// URL de production (Hostinger)
const SITE = process.env.SITE_URL ?? 'https://idycissokho.gen9397.com';

export default defineConfig({
  site: SITE,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  prefetch: false,
});
