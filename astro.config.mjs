import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 已配置指向免费简短主域名 https://daopanda.vercel.app
const SITE_URL = process.env.SITE_URL || 'https://daopanda.vercel.app';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  compressHTML: true,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
