# adnek landing page

The public landing page for [adnek](https://github.com/adnek-com/adnek), privacy-first web analytics you run yourself.
A static [Astro](https://astro.build) site: one page in English and German, no cookies, no third-party requests. The only scripts are a few lines
that show the Copy buttons, place the header menus and switch the appearance, plus an inline line that applies a stored appearance before the
first paint; without them the page works the same and follows the system appearance.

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
| `src/components/Landing.astro` | The page: markup, its scoped styles and the small script for Copy buttons and the appearance choice |
| `src/pages/index.astro`, `src/pages/de/index.astro` | English at `/`, German at `/de/`; both render `Landing.astro` |
| `src/i18n.ts` | All text, English and German. German is typed against English, so a missing key fails the type check |
| `src/styles/tokens.css` | Design tokens mirrored from the app (`web/src/styles.css` in the adnek repo), light and dark in one block with `light-dark()`. Change colors there first, then copy them here |
| `src/styles/global.css` | Base styles, type roles, buttons, frames, code panels, segmented control |
| `src/components/Shot.astro` | Product screenshots: AVIF/WebP, a light and a dark picture (CSS shows the one for the theme), a phone crop below 48rem |

### Languages and appearance

Text lives in `src/i18n.ts`; add a key to `en` and the same key to `de`. A new language is a new dictionary (with its
own `name`, written in that language, and `path`), an entry in `dicts`, a page under `src/pages/<lang>/` and a locale
in the sitemap config; the language menu, `hreflang` alternates and `og:locale:alternate` pick it up from `dicts`.
Nothing redirects by browser language.

Both controls sit in the header as menus on the native Popover API (light dismiss and Esc come from the browser):
a globe button with the current language opens the language list (works without JavaScript), and an icon button
showing the current appearance (monitor, sun, moon) opens System, Light and Dark. The page follows the system
appearance; Light or Dark is stored under `adnek_theme`, as in the app, and set on `<html data-theme>`; System removes
the key. An inline script applies the stored choice before the first paint. The screenshots are English in both languages.
| `src/assets/` | Screenshots (PNG at 2x, optimized at build time) and the self-hosted Geist fonts |
| `src/pages/robots.txt.ts` | `robots.txt` pointing at the generated sitemap |
| `public/og.png` | Social preview image (1200 × 630) |
| `public/fonts/OFL.txt` | License of the Geist fonts |

### Screenshots

The screenshots come from a local adnek instance with demo data ("Demo shop", loaded with
`deploy/compose/demo-ecommerce.sql` from the adnek repo; range Nov 27 – Dec 10, 2026, compared with the previous period),
taken with Playwright at device scale factor 2 in light and dark, signed in as a viewer named "Demo User"
(`adnek user create --role viewer --name "Demo User"`). Last taken from develop 793bde8 (December 16, 2026). The figures
in `src/i18n.ts` (3,743 visitors, 24 %, Search 1,550, the funnel steps) must match the screenshots.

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
