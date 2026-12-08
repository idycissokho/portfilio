import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO : remplacer par l'URL définitive (domaine Vercel ou nom de domaine perso)
const SITE = process.env.SITE_URL ?? 'https://idy-cissokho.vercel.app';

export default defineConfig({
  site: SITE,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  prefetch: false,
});
