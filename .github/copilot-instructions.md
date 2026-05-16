# Copilot Instructions

## Project Overview

**Mona Mayhem** is a retro arcade-themed GitHub Contribution Battle Arena built with Astro v5. Users enter two GitHub usernames and the app fetches their contribution graphs to compare them head-to-head.

This repository is also a workshop template — the `workshop/` directory contains step-by-step guides and `docs/` holds the GitHub Pages site for the workshop. The actual app lives in `src/`.

## Commands

```bash
npm install       # Install dependencies
npm run dev       # Start dev server (localhost:4321)
npm run build     # Build for production
npm run preview   # Preview the production build
```

There are no test or lint scripts configured.

## Architecture

**Rendering mode:** Full SSR (`output: 'server'`) with the `@astrojs/node` adapter in `standalone` mode. There is no static pre-rendering — all pages and API routes are server-rendered at request time.

**Key files:**
- `src/pages/index.astro` — Main battle page (currently a placeholder; this is where the UI gets built)
- `src/pages/api/contributions/[username].ts` — Dynamic API route that fetches a GitHub user's contribution graph from `https://github.com/{username}.contribs`. Contains a `TODO` stub — the GET handler needs to be implemented.
- `astro.config.mjs` — Astro config; sets SSR mode and Node adapter.

**API routes** must include `export const prerender = false;` and export named HTTP method handlers (`GET`, `POST`, etc.) typed as `APIRoute` from `astro`.

**File-based routing:** Astro's file-system router maps `src/pages/api/contributions/[username].ts` to `/api/contributions/:username`. Dynamic segments use `[param]` in filenames; accessed via `params.username` in the route handler.

## Conventions

- TypeScript strict mode (`astro/tsconfigs/strict`). All new files should be `.ts` or `.astro`.
- `.astro` files use frontmatter (between `---` fences) for server-side logic and component imports; HTML/JSX-like template below.
- The contributions API scrapes GitHub's public contribution endpoint, not the GitHub REST/GraphQL API — no token required, but response parsing must handle GitHub's HTML or SVG format.
- The `workshop/` and `docs/` directories are workshop content only — do not modify them when building app features.
- The GitHub Pages deploy (`deploy.yml`) publishes `docs/` as the workshop site, not the Astro app itself. The Astro app is run locally or deployed separately.
