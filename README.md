# Dime-Web

**Status:** not live. The iOS app was not released on the App Store, and the server has been taken down.

Marketing site + SEO-indexable deep pages for [Dime](https://dimestats.app),
the iOS NBA analytics app. Built with Next.js 15 (App Router + static
export), served from the existing Hetzner VM via Caddy alongside the
FastAPI backend.

## Scope

- Landing page converting visitors → App Store installs
- `/player/{id}` / `/team/{id}` / `/game/{id}` SSR-at-build pages for Google
  indexing + shareable links (planned)
- `/.well-known/apple-app-site-association` for iOS Universal Links

Explicitly **not** a web port of the iOS app — Dime's moat is iOS-native
(Live Activities, Dynamic Island, Widgets, Spotlight, App Intents). Web
exists to drive App Store installs, not substitute for the app.

## Stack

- **Next.js 15** — App Router, static export (`output: "export"`)
- **TypeScript** — strict mode, no `any`
- **Tailwind 3** — brand tokens mirror `Dime/Core/Extensions/Color+Dime.swift`
- **No client state library** — Server Components fetch from `/api/v1/*`,
  render, ship HTML. Zero JS required for content pages.
- **No design system dependency** — shadcn-style utility components live
  in `components/` when needed

## Local dev

```bash
npm install
npm run dev         # http://localhost:3000
npm run typecheck
npm run build       # produces out/
```

## Deploy

See [`deploy/README.md`](./deploy/README.md). TL;DR:

```bash
./deploy/redeploy-web.sh dime@<VM_IP>
```

## Repo layout

```
app/                  Next.js App Router pages
  layout.tsx          root layout, metadata, fonts
  page.tsx            / (landing)
  globals.css         Tailwind base
components/           shared React components (add as pages grow)
lib/
  api.ts              typed fetch wrappers over /api/v1/*
  types.ts            TypeScript mirrors of Pydantic schemas
  content.ts          static copy for landing page
public/
  .well-known/
    apple-app-site-association    Universal Links config
deploy/
  redeploy-web.sh     build + rsync script
  Caddyfile.snippet   to paste into Dime-Backend's Caddyfile
  README.md           runbook
```

## Related repos

- [Dime](https://github.com/Ernesto002/Dime) — iOS app (SwiftUI)
- [Dime-Backend](https://github.com/Ernesto002/Dime-Backend) — FastAPI backend
  serving `/api/v1/*` from this same domain
