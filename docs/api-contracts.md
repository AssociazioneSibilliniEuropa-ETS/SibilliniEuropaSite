# Frontend Contracts (SPA)

This project currently has no runtime backend API. The "contracts" are the static content shape and route behavior.

## Content contract

Source file: `frontend/app/content/site.json`

Top-level object fields:

- `hero`
  - `kicker`: string
  - `title`: string
  - `subtitle`: string
- `highlights`: array of objects
  - `title`: string
  - `description`: string
- `contacts`
  - `email`: string
  - `city`: string

## Routing contract

- Application is served from base path `/<repo-name>/` on GitHub Pages.
- Unknown paths must resolve to SPA entrypoint through `404.html` fallback.
- Internal navigation must use client-side router links.

## Deployment contract

- Build command: `npm run build`
- Static output: `frontend/.output/public`
- Publish target: GitHub Pages artifact upload in workflow.
