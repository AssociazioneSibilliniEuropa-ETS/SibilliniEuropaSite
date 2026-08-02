# Frontend SPA (Nuxt)

Public website frontend configured as a Single Page Application (SSR disabled) and deployable as static files.

## Setup

Install dependencies from repo root:

```bash
npm install
```

## Development

Start dev server on `http://localhost:3000`:

```bash
npm run dev
```

## Build (Static SPA)

Generate static output:

```bash
npm run build
```

Preview locally:

```bash
npm run preview
```

Static files are generated in `.output/public` and deployed by the Pages workflow in [../.github/workflows/deploy-pages-free.yml](../.github/workflows/deploy-pages-free.yml).
