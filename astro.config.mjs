import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 默认指向免费免服务器 GitHub Pages 根域名；如后续切 Cloudflare Pages 或自有域名，只需改此处与 src/config/site.ts
const SITE_URL = process.env.SITE_URL || 'https://hellovvvvvv-max.github.io';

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
