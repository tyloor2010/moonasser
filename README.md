<div align="center">

# moonasser.site

**Design Engineering · Interactive Systems · Computer Vision · Visual Archive**<br />
Mohamed Nasser

[![React](https://img.shields.io/badge/React-18-149eca?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-222?style=flat-square&logo=github&logoColor=white)](https://pages.github.com/)
[![Live site](https://img.shields.io/badge/Live-moonasser.site-111?style=flat-square&logo=googlechrome&logoColor=white)](https://moonasser.site)

[Live Site](https://moonasser.site) · [Selected Work](#selected-work) · [Design Archive](#design-archive) · [VisionTrack AI](#visiontrack-ai) · [MA Studio](#ma-studio)

</div>

<p align="center">
  <a href="https://moonasser.site">
    <img src="./public/media/c35d9f8d-f5c8-4e32-b5f2-5e5b08d03c2c/og-cover-face-v2.webp" alt="Mohamed Nasser — moonasser.site" width="100%">
  </a>
</p>

## What this site is

I build web products, computer-vision and robotics prototypes, interactive learning tools, games, and visual identities. `moonasser.site` brings those threads into one place: part portfolio, part project log, and part working archive of the systems and visuals behind the work.

The site is not a résumé with a gallery attached. Its long-form home page uses scroll as a timeline; projects open into their own case-study dialogs; a separate design catalog holds hundreds of finished pieces; and the motion archive lets the work play in context. The same interface contains product engineering, hardware-adjacent experimentation, game development, and more than 400 pieces of graphic and brand design.

## Visual system and interaction

The visual language is editorial rather than dashboard-like: paper and ink, signal red, yellow accents, heavy display type, and compact mono labels. `src/index.css` defines the color tokens and motion utilities; `tailwind.config.ts` maps them into the component styles. Archivo Black and JetBrains Mono are bundled from `@fontsource`, so typography does not depend on a font CDN.

`SiteHero` is a scroll-scrubbed introduction. Its progress follows the page position and interpolates between stages; the skill ticker and section content continue the same visual rhythm. `ScrollReveal` and the site-level `Reveal` use `IntersectionObserver` for one-shot entrances. Lenis only handles wheel and trackpad input on fine pointers, and is disabled when the visitor requests reduced motion. Long anchor jumps skip the reel with a short fade instead of animating through the whole page.

The sound layer in `src/lib/sfx.ts` synthesizes short effects with the Web Audio API rather than loading audio samples. Audio starts after a user gesture, has a persistent mute preference, and is controlled from the navigation.

## Selected work

Project data lives in `src/lib/projects.ts`; the home page renders the project list through `SiteWork`. The descriptions below follow that source.

| Project | Category | Focus |
| --- | --- | --- |
| VisionTrack AI | AI / Computer Vision | ITC-Egypt 2026 missing-person search concept using computer vision, camera feeds, and data. |
| VisionTrack AI v2 | AI / Computer Vision | Search & Match system for matching faces and identities across camera feeds. |
| SiderEdu | EdTech Platform | Online learning platform; designed and built as a full web experience. |
| MouSaSAT | EdTech Platform | SAT preparation site with organized practice resources. |
| Real SAT Prep | EdTech Platform | SAT practice and preparation hub with its own visual identity. |
| Sider IGCSE | EdTech Platform | Mascot-led IGCSE learning and revision companion. |
| STEM Egypt Hub | EdTech Platform | Egyptian secondary STEM platform with lessons, live classes, question banks, e-exams, and parent progress reports. |
| Step Education | EdTech Platform | Guided learning platform organized around clear next steps. |
| Synexis | Space / Data | NASA Space Apps Challenge lunar landing-site navigator using JPL Horizons data and lunar coordinates. |
| FieldWise | Space / AgriTech | NASA data project connecting climate, weather, soil, crops, and farmer priorities. |

### VisionTrack AI

VisionTrack is the flagship computer-vision project. The first version is presented as an ITC-Egypt 2026 system for finding missing persons from camera feeds and supporting data. The v2 entry focuses on real-time Search & Match. The home page includes the project story, supporting visuals, and links to the live system at [visiontrackai.site](https://visiontrackai.site/).

### MA Studio

I founded MA Studio. Its home-page section introduces the studio through its own cover artwork; the site positions it alongside the product and design work rather than treating it as a footer credit.

## Design archive

[`/designs`](https://moonasser.site/designs) is a browsable catalog of 476 design records. The collection covers MouSaSAT campaigns and learning material, SiderEdu, VisionTrack, branding, apparel, event work, mascots, stickers, and personal graphics. The largest groups in `src/lib/designs.ts` are MouSaSAT Showcase, MouSaSAT Ads, and SiderEdu.

The page starts with 48 cards and appends the next 48 when requested. Category changes reset the visible batch. Artwork opens in a dialog with previous/next controls and left/right arrow-key navigation. Cards reserve a 4:5 image stage and lazy-load their images, keeping the long archive from requesting every full-size image at once.

## Motion archive and Dev Field Book

The video archive is a section on the home page at [`/#videos`](https://moonasser.site/#videos), not a standalone `/videos` route. It contains 39 clips across cinematic films, presentations, stop motion, project showcases, motion design, and personal reels. The player has a poster-backed stage, a thumbnail rail, keyboard and touch navigation, scrubbing, mute, and fullscreen controls.

Videos use `preload="none"`. An `IntersectionObserver` starts playback only when at least a quarter of the stage is visible and the document is active; leaving the viewport or switching tabs pauses it. Aspect-ratio containers reserve the player and gallery geometry before media loads.

[`/book`](https://moonasser.site/book) presents the 80-chapter Dev Field Book in two locally hosted PDF editions: a dark screen-reading edition and a light print-friendly edition.

## Asset and rendering pipeline

The repository keeps **585 media files** in `public/media/`: 493 WebP, 43 JPEG, 3 PNG, 40 MP4, 2 WebM, and 4 PDF files. Source-side `.asset.json` descriptors under `src/assets/` map those files to their stable `/media/<id>/<filename>` URLs. Vite copies the public directory into `dist/`; images, video, posters, and documents are served from this site rather than an external media CDN.

The route shell is in `src/App.tsx`. `/designs`, `/book`, and the 404 page are lazy-loaded with a one-time reload guard for stale chunks after a deployment. The home page keeps its hero in the initial bundle and lazy-loads the larger sections.

```mermaid
flowchart LR
  App["React + TypeScript source"] --> Vite["Vite build"]
  Descriptors["src/assets/*.asset.json"] --> Vite
  SourceMedia["public/media/"] --> Vite
  Workflow["GitHub Actions: npm ci, npm run build"] --> Vite
  Vite --> Dist["dist/ (index, chunks, media, 404.html)"]
  Dist --> Artifact["Pages artifact"]
  Artifact --> Pages["GitHub Pages / moonasser.site"]
  Visitor["Browser request: /, /designs, /book"] --> Pages
  Pages -->|path has no static file| Fallback["404.html (copy of index.html)"]
  Fallback --> Router["BrowserRouter resolves the client route"]
  Router --> Lazy["Lazy page and section chunks"]
  Router --> AssetURL["Compiled descriptor URL: /media/..."]
  AssetURL --> PublishedMedia["dist/media/<id>/<filename>"]
```

## GitHub Pages

`vite.config.ts` uses `/` as the base because `moonasser.site` is a custom domain. The build script runs Vite and then `scripts/copy-spa-fallback.mjs`, which copies `dist/index.html` to `dist/404.html`. GitHub Pages serves that fallback for direct requests to client-side paths; React Router then resolves `/designs` or `/book` in the browser.

`.github/workflows/deploy.yml` runs on pushes to `main` and manual dispatch. It uses Node 20 and `npm ci`, builds `dist/`, uploads a Pages artifact named with the workflow attempt, then deploys that artifact as a unit rather than publishing individual files. Concurrency cancels an older in-progress Pages run when a newer one starts. `public/CNAME` binds the deployment to `moonasser.site`.

## Repository map

```text
src/
  App.tsx                    BrowserRouter routes and lazy page boundaries
  pages/                     Home, designs, book, and not-found pages
  components/
    site/                    Portfolio sections and feature systems
    ui/                      Button and dialog primitives used by the app
    Videos.tsx               Motion archive player
  lib/
    projects.ts              Project records rendered on the home page
    designs.ts               Design archive records
    sfx.ts                   Web Audio effects and mute preference
    lazyWithRetry.ts         Lazy-chunk retry behavior
  assets/                    Imported media descriptors and bundled assets
public/
  media/<id>/                Self-hosted image, video, poster, and PDF files
  CNAME                      Custom domain
scripts/
  copy-spa-fallback.mjs      Copies index.html to dist/404.html
.github/
  workflows/deploy.yml       GitHub Pages build and deployment
```

## Local development

Requires Node.js 20 or newer and npm.

```sh
npm install
npm run dev
npm run build
npm run preview
```

`npm run dev` starts Vite on port 8080. `npm run build` creates the production site in `dist/`, copies `public/media/`, and generates `dist/404.html`. `npm run preview` serves that build locally.

## About and contact

I’m Mohamed Nasser, founder of MA Studio and a frontend and design engineer working across web products, creative technology, and visual systems.

- Website: [moonasser.site](https://moonasser.site)
- Email: [moonasser.official@gmail.com](mailto:moonasser.official@gmail.com)
- GitHub: [@tyloor2010](https://github.com/tyloor2010)
