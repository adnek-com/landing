// @ts-check
import sitemap from '@astrojs/sitemap'
import { defineConfig } from 'astro/config'

// Served by GitHub Pages under the custom domain in public/CNAME (see README).
export default defineConfig({
  site: 'https://adnek.com',
  output: 'static',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
})
