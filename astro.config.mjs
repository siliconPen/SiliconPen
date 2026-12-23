import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.siliconpen.com',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) =>
        !page.endsWith('/store.html') &&
        !page.endsWith('/404.html') &&
        !page.endsWith('/newletter.html') &&
        !page.includes('/api/'),
    }),
  ],
  build: {
    format: 'file'
  }
});
