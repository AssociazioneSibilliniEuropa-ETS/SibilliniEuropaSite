# SIBILLINI-EUROPA Frontend (SPA)

Repository currently focused on the public website frontend only.

## Project layout

- `frontend/`: Nuxt public website configured as SPA
- `docs/`: migration and hosting notes

## Quick start

1. Install dependencies:
   - `npm install`
2. Start the SPA in development:
   - `npm run dev`

## Build and preview

1. Generate static SPA files:
   - `npm run build`
2. Preview locally:
   - `npm run preview`

## Deployment (GitHub Pages)

- Workflow: `.github/workflows/deploy-pages-free.yml`
- Trigger: push to `main` affecting `frontend/**` or workflow file
- Base URL is automatically set to `/<repo-name>/`
- SPA fallback is generated via `404.html` for client-side routing

Detailed guide: `docs/zero-cost-hosting.md`.
