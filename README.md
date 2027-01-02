<div align="center">

# Mohamed Nasser

Web interfaces, robotics, and visual work in one portfolio.

[moonasser.site](https://moonasser.site)

<img src="./public/avatar.jpg" alt="ASCII portrait of Mohamed Nasser" width="180" />

[![React](https://img.shields.io/badge/React-18-1b1b1b?style=flat-square&logo=react&logoColor=aaa)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-1b1b1b?style=flat-square&logo=typescript&logoColor=aaa)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-1b1b1b?style=flat-square&logo=vite&logoColor=aaa)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-1b1b1b?style=flat-square&logo=tailwindcss&logoColor=aaa)](https://tailwindcss.com/)
[![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-1b1b1b?style=flat-square&logo=github&logoColor=aaa)](https://pages.github.com/)

</div>

## The site

The homepage moves through project work, MA Studio, skills, apparel, VisionTrack, certificates, the design archive, the Dev Field Book, video, and contact. Each section is part of the same portfolio rather than a separate app.

The project gallery lives at [`/designs`](https://moonasser.site/designs); the book editions are at [`/book`](https://moonasser.site/book). React Router handles both routes. The gallery and book pages are lazy-loaded, as are the heavier homepage sections. Images, video, posters, and PDFs are served from `public/media/`.

## Routes

| Path | Page |
| --- | --- |
| `/` | Portfolio home |
| `/designs` | Filterable design archive |
| `/book` | Dev Field Book editions |
| `*` | Not-found page |

## Stack

Versions below are the ranges declared in `package.json`.

| Package | Version | Role |
| --- | --- | --- |
| React | `^18.3.1` | UI |
| React Router DOM | `^7.18.5` | Client-side routing |
| TypeScript | `^5.9.3` | Application and configuration types |
| Vite | `^5.4.21` | Development server and production build |
| React SWC plugin | `^3.11.0` | Vite's React transform |
| Tailwind CSS | `^3.4.19` | Utility styles |
| Radix Dialog / Slot | `^1.3.1` / `^1.5.0` | Dialog and button primitives |
| Lenis | `^1.3.27` | Smooth scrolling on fine pointers |
| Lucide React | `^0.462.0` | Interface icons |
| Class Variance Authority | `^0.7.1` | Button variants |
| clsx / tailwind-merge | `^2.1.1` / `^2.6.1` | Class-name composition |
| Archivo Black | `^5.3.1` | Display type |
| JetBrains Mono | `^5.3.1` | Monospaced type |

ESLint `^9.39.5` and typescript-eslint `^8.72.1` check the TypeScript and React source. GitHub Actions builds the site and publishes the `dist/` directory to GitHub Pages.

## Project map

```text
src/
  App.tsx                     Routes and lazy page boundaries
  pages/                      Home, gallery, book, and not found
  components/site/            Homepage sections and interactions
  components/ui/              Button and dialog primitives
  lib/                        Project data and browser utilities
  assets/projects/            Imported project marks
public/
  media/<id>/                 Portfolio images, video, and PDFs
  CNAME                       Custom domain
  favicon*                    Site icon files
scripts/
  copy-spa-fallback.mjs       Writes route shells and a 404 fallback
  repair_book_overflow.py     Repairs existing book PDF code panels
.github/workflows/
  deploy.yml                  Checks, builds, and deploys the site
```

## Work locally

Use Node.js 20 or newer and npm:

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
npm run build
npm run preview
```

There is no test runner configured. The production build writes to `dist/`, creates static app-shell files for `/designs` and `/book`, and copies `index.html` to `404.html` as a fallback for other paths.

## GitHub Pages

Pushes to `main` run the same install, typecheck, lint, and build commands. The workflow uploads `dist/` as the Pages artifact. `base: "/"` in `vite.config.ts` and `public/CNAME` keep the site on the custom domain; the root `CNAME` file is retained as well.

---

**Mohamed Nasser** ([**@tyloor2010**](https://github.com/tyloor2010))
