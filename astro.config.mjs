// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://kit.makibuild.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
