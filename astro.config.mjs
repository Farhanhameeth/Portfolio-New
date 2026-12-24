// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://farhanhameeth.tech',
  // Tag pages are thin lists of posts and carry noindex, so keep them out of the sitemap too.
  integrations: [react(), sitemap({ filter: (page) => !page.includes('/blog/tags/') })],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  markdown: {
    shikiConfig: { theme: 'vesper', wrap: true },
  },
});
