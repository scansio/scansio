import { defineConfig } from 'astro/config';

// The public origin drives canonical URLs, Open Graph tags, robots.txt and the
// sitemap. Override it at build time with SITE_URL (a Dokploy build argument).
const site = process.env.SITE_URL || 'https://emmanuel-paul-elom.fasthotspot.net';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
