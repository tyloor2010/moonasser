# moonasser.site

Personal portfolio and project archive of Mohamed Nasser ([moonasser.site](https://moonasser.site)), covering web platforms, computer vision and robotics systems including VisionTrack AI, interactive EdTech tools, games, and visual design work.

**Live site:** [https://moonasser.site](https://moonasser.site)

## Routes

The application is a client-side React router. `/` contains the portfolio sections; `/designs` and `/book` are separate pages.

| Route      | Rendered content                                                                                                                                                       |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`        | Portfolio home, including the hero, work archive, MA Studio, skills, apparel, VisionTrack, certificates, design and book entrances, video archive, and contact section |
| `/designs` | Filterable design gallery with category filters, 48-item initial batches, a load-more control, and a keyboard-navigable preview dialog                                 |
| `/book`    | The Dev Field Book download page with dark and light PDF editions                                                                                                      |
| `*`        | Local 404 page                                                                                                                                                         |

On `/`, the content is organized with these section anchors:

| Anchor               | Component          |
| -------------------- | ------------------ |
| `#top`               | `SiteHero`         |
| `#ma-studio`         | `SiteMAStudio`     |
| `#skills`            | `SiteSkills`       |
| `#work`              | `SiteWork`         |
| `#apparel`           | `SiteApparel`      |
| `#vision-track-isef` | `SiteVisionTrack`  |
| `#certificates`      | `SiteCertificates` |
| `#designs`           | `DesignsEntrance`  |
| `#book`              | `BookEntrance`     |
| `#videos`            | `Videos`           |
| `#contact`           | `SiteContact`      |

## Technical decisions

### Self-contained media

The repository contains 585 files in `public/media/`: WebP and JPEG images, PNG assets, MP4 and WebM video, and PDF editions. Source imports resolve through 585 local `.asset.json` descriptors under `src/assets/`; the descriptors point to files in `public/media/` rather than external image or video CDNs. Vite copies these files into `dist/media/` during a production build.

### Rendering and media

- `/designs` renders 48 items per batch and exposes additional designs through the load-more control.
- Video cards use `preload="none"` and viewport observation to control playback.
- Route and component boundaries use lazy loading with retry behavior for stale deployment chunks.
- Typography is bundled locally through `@fontsource/archivo-black` and `@fontsource/jetbrains-mono`.

### GitHub Pages routing

`vite.config.ts` sets Vite's base to `/`. `npm run build` runs `vite build` and `scripts/copy-spa-fallback.mjs`, which copies `dist/index.html` to `dist/404.html`. The workflow in `.github/workflows/deploy.yml` installs the locked dependencies, builds the site, uploads `dist/` as a Pages artifact, and deploys it. `public/CNAME` points the custom domain to `moonasser.site`.

## Repository structure

```text
src/
  App.tsx
  assets/
  components/
    site/
    ui/
  lib/
  pages/
public/
  media/
scripts/
  copy-spa-fallback.mjs
.github/
  workflows/
```

## Local development

```sh
npm install
npm run dev
npm run build
npm run preview
```

`npm run dev` starts the Vite server on port 8080. `npm run build` creates `dist/`, copies the SPA fallback to `dist/404.html`, and copies `public/media/` into `dist/media/`. `npm run preview` serves the production build locally.
