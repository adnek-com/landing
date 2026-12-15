// @ts-check
import sitemap from '@astrojs/sitemap'
import { defineConfig } from 'astro/config'

// Served by GitHub Pages under the custom domain in public/CNAME (see README).
// English at /, German at /de/ (src/i18n.ts); the sitemap lists both with hreflang.
export default defineConfig({
  site: 'https://adnek.com',
  output: 'static',
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', de: 'de' } } })],
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
})
