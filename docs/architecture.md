# Architecture (Frontend SPA)

## Overview

- Application type: Single Page Application (Nuxt with SSR disabled)
- Runtime target: static hosting (GitHub Pages)
- Content source: local JSON files committed in repository
- Deployment model: GitHub Actions builds and publishes static output

## Runtime platform

- Build command: `npm run build` (Nuxt static generate)
- Output folder: `frontend/.output/public`
- Hosting: GitHub Pages
- CI/CD: workflow `deploy-pages-free.yml`

## SPA routing behavior

- Base URL is set from `NUXT_APP_BASE_URL` during build.
- For GitHub Pages deep links, `404.html` mirrors `index.html`.
- Client-side navigation is managed by Vue Router in history mode.

## Content flow

- Main public content is loaded from `frontend/app/content/site.json`.
- Content updates happen by editing repository files and committing changes.
- No runtime API or backend service is required in production.

## Next implementation steps

1. Split content into section-specific JSON files for easier editing.
2. Add schema validation for content files in CI.
3. Add SEO metadata and sitemap checks in build pipeline.
4. Introduce preview workflow for pull requests.
