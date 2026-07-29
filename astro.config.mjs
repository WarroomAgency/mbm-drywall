// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.mbmdrywall.com',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      changefreq: 'monthly',
      priority: 0.7,
      lastmod: new Date(),
      serialize(item) {
        if (item.url === 'https://www.mbmdrywall.com/') item.priority = 1.0;
        if (item.url.includes('/services/')) item.priority = 0.9;
        if (item.url.includes('/drywall-contractor/')) item.priority = 0.8;
        if (item.url.includes('/thank-you')) return undefined;
        return item;
      },
    }),
  ],
  image: {
    // Astro's built-in sharp service handles responsive AVIF/WebP generation
    responsiveStyles: true,
    layout: 'constrained',
  },
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
