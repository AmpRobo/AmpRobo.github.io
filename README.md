# AmpRobo.github.io

Source of the AmpRobo website, <https://amprobo.github.io/>.

It is built with [VitePress](https://vitepress.dev/) on the same framework as
[amphix-doc](https://github.com/AmpRobo/amphix-doc): a bilingual site
(English at `/`, Simplified Chinese at `/zh/`) with a one-click language
toggle, light / dark mode, and a custom home page component.

## Layout

```text
.vitepress/
  config.ts                     site config: nav bar, locales, <head>
  theme/
    index.ts                    extends the default theme, registers components
    components/AmpRoboHome.vue  the home page: all copy (en + zh), sections, styles
    components/LanguageToggle.vue  English / 中文 switch in the nav bar
    styles/vars.css             brand colors and theme overrides
docs/
  index.md                      English home page (renders <AmpRoboHome />)
  zh/index.md                   Chinese home page (renders <AmpRoboHome />)
  public/                       static files served as-is
    logo.png
    img/products/  img/services/  img/media/
.github/workflows/gitpage.yml   builds and deploys to GitHub Pages
api/contact.js                  optional contact-form endpoint (Vercel), see below
```

## Editing content

All text on the home page lives in the `COPY` object at the top of
`.vitepress/theme/components/AmpRoboHome.vue`, with one entry per language
(`en`, `zh`). Change both entries together.

- **Open source** workflow: `open.modules` (text), `MODULES` / `LINES` (diagram)
- **Products**: `products.items` (text), `PRODUCTS` (names and images)
- **Services** carousel: `services.slides` (text), `SLIDES` (images, same order)
- **Media** / honors: `media.items` (text), `MEDIA` (images, same order)
- **Contact**: `EMAIL` and the `contact` section of the template

Images go in `docs/public/img/` and are referenced without the `docs/public`
prefix, e.g. `img('products/edge-robo.png')`.

The nav bar is built in `.vitepress/config.ts` from the section anchors
(`#open-source`, `#products`, `#services`, `#media`, `#contact`).

## Run locally

Requires Node.js 22+.

```sh
npm ci
npm run dev       # dev server with hot reload, http://localhost:5173
npm run build     # static build in .vitepress/dist
npm run preview   # serve the build
```

## Deploy

Every push to `main` runs `.github/workflows/gitpage.yml`, which builds the
site and publishes `.vitepress/dist` to GitHub Pages. In the repository
settings, **Settings → Pages → Build and deployment → Source** must be set to
**GitHub Actions** (the old Jekyll build is no longer used).

## Contact form API (optional)

`api/contact.js` is a Vercel Function that turns a contact-form submission
into an Issue in `AmpRobo/AmpRobo.github.io`. The current site shows the
contact email directly and does not call it; it is kept for a future form.

1. Import this repository into Vercel.
2. Create a fine-grained GitHub token with Issues read/write access to
   `AmpRobo/AmpRobo.github.io`.
3. Add the token in Vercel Project Settings > Environment Variables as
   `GITHUB_TOKEN`, then redeploy.
4. Create the `contact` and `website` labels in the GitHub repository.

Requests are accepted from `https://amprobo.github.io` by default. For a
custom domain, set `CONTACT_ALLOWED_ORIGINS` in Vercel to a comma-separated
list of complete origins, then redeploy.
