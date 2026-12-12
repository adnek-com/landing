# adnek landing page

The public landing page for [adnek](https://github.com/adnek-com/adnek), privacy-first web analytics you run yourself.
A static [Astro](https://astro.build) site: one page, no cookies, no third-party requests. The only script is a few lines
that show the Copy buttons on code blocks; without it the page works the same.

## Develop

Needs Node.js 22.12 or later and pnpm 10.

```sh
pnpm install
pnpm dev       # http://localhost:4321/
pnpm build     # static site in dist/
pnpm preview   # serve dist/ locally
```

## Layout

| Path | What it is |
|---|---|
| `src/pages/index.astro` | The page: content, markup and its scoped styles |
| `src/styles/tokens.css` | Design tokens mirrored from the app (`web/src/styles.css` in the adnek repo). Change colors there first, then copy them here |
| `src/styles/global.css` | Base styles, type roles, buttons, frames and code panels |
| `src/components/Shot.astro` | Product screenshots: AVIF/WebP, light and dark (follows `prefers-color-scheme`), a phone crop below 48rem |
| `src/assets/` | Screenshots (PNG at 2x, optimized at build time) and the self-hosted Geist fonts |
| `src/pages/robots.txt.ts` | `robots.txt` pointing at the generated sitemap |
| `public/og.png` | Social preview image (1200 × 630) |
| `public/fonts/OFL.txt` | License of the Geist fonts |

### Screenshots

The screenshots come from a local adnek instance with demo data ("Demo shop", range Nov 27 – Dec 10, 2026, compared
with the previous period), taken with Playwright at device scale factor 2 in light and dark:

| File | Page | Viewport | Clip |
|---|---|---|---|
| `overview-*` | Overview | 1440 × 900 | none |
| `phone-*` | Overview | 375 × 844, mobile emulation | none |
| `funnel-*` | Funnels › Checkout (product page → cart → checkout → order) | 1100 × 760 | x 242, width 840, height 662 |
| `funnel-phone-*` | Funnels › Checkout | 375 × 844, mobile emulation | top 640 px |

Keep them free of personal data: demo sites and a "Demo User" account only. Replace the PNGs in `src/assets/` with
the same file names.

## Deploy

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`
(Settings › Pages › Source: GitHub Actions). The site is served at **https://adnek.com** (`public/CNAME`,
`site` in `astro.config.mjs`).

DNS for the apex domain (GitHub Pages): `A` records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
`185.199.111.153` and `AAAA` records `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`,
`2606:50c0:8003::153`; optionally `www` as a `CNAME` to `adnek-com.github.io`. Then set the custom domain under
Settings › Pages and enable "Enforce HTTPS". Verify the domain for the organization (Settings › Pages › Verified
domains) so nobody else can claim it on GitHub Pages.

## License

The site's code is under the [MIT License](LICENSE). The Geist and Geist Mono fonts are under the
[SIL Open Font License 1.1](public/fonts/OFL.txt). The adnek name and wordmark and the product screenshots are not
covered by the MIT License. adnek itself is licensed under AGPL-3.0-only.
