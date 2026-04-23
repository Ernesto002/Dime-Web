# CLAUDE.md — Dime-Web

Marketing site + SEO deep pages for Dime (https://dimestats.app). Static-exported
Next.js served from the Hetzner VM alongside the FastAPI backend. Separate repo
from Dime (iOS) and Dime-Backend (FastAPI).

## Knowledge Base (shared vault)

This repo shares the Obsidian vault at `~/Desktop/Dime-KB/` with the iOS +
backend repos. The hub note covering this repo specifically:

- **`~/Desktop/Dime-KB/architecture/dime-web.md`** — web topology + routing + deploy

All KB slash commands (`/kb-status`, `/search-kb`, `/log-decision`, `/flag-gap`,
`/resolve-gap`, `/update-kb`, `/smart-commit`) work identically from this repo.

**Auto-invoke policy identical to the other two repos** — check the KB before
writing code; log decisions for non-obvious design forks; flag gaps for
deferred work; resolve gaps when they close.

---

## Project Overview

iOS-only product with a web footprint for marketing + SEO. Three routing
tiers:

- `/` — landing page (hero, 7 proprietary metrics, iOS-native feature grid, App Store CTA)
- `/player/{id}` · `/team/{id}` · `/game/{id}` — SSR-at-build pages rendering
  backend data (deferred, scaffold-only this session)
- `/.well-known/apple-app-site-association` — Universal Links config (gated
  on Apple Developer Program enrollment for real Team ID)
- `/api/v1/*` — served by FastAPI (Dime-Backend repo; unchanged by this repo)

## Stack

- **Next.js 15.0.3** + **React 19** + **TypeScript 5.7** strict mode
- **Tailwind 3.4** with `dime-orange` / `dime-court` / `stat-positive/negative/neutral`
  brand tokens mirroring `Color+Dime.swift` on iOS
- **Static export** (`output: "export"` in `next.config.ts`) — no Node runtime
  on the VM, Caddy `file_server` handles everything
- **No client-side state library** — this is a content site

---

## Architecture

### Data fetching

- All `/api/v1/*` calls happen in **Server Components at build time**
- `lib/api.ts` owns the fetch layer: base URL from `DIME_API_BASE` env (defaults
  to `https://dimestats.app/api/v1`), shallow snake_case→camelCase conversion,
  typed responses
- `lib/types.ts` mirrors only the Pydantic schema fields actually consumed —
  don't pre-declare the full backend surface

### Static export + Caddy

- `npm run build` emits `out/` with `index.html` + per-page directories
  (Next.js `trailingSlash: true`, so `/player/lebron-james/` → `out/player/lebron-james/index.html`)
- `deploy/redeploy-web.sh` rsyncs `out/` to `/opt/dime-web/` on the VM
- Caddy's `file_server` with `try_files` handles routing; `/api/v1/*` stays
  on the existing uvicorn reverse_proxy

### Universal Links

- `public/.well-known/apple-app-site-association` ships with JSON declaring
  path patterns that should deep-link to the app
- Caddy's `handle /.well-known/*` block forces `Content-Type: application/json`
  (iOS rejects any other type + any redirect in the chain)
- Currently has a `TEAMID_PLACEHOLDER` — real Team ID lands post-enrollment

---

## Conventions

### TypeScript

- **Strict mode on**, no `any` without a comment explaining why
- **Server Components by default**; add `"use client"` only when necessary
  (interaction, hooks, browser APIs). A marketing site should be ~100% server
- **Named exports** for reusability; default exports only for Next.js page
  files (which require default export of the page component)
- **snake_case → camelCase at the API boundary**, not in components. The
  camelize helper in `lib/api.ts` is the only place snake_case lives

### Styling

- **Tailwind utility-first**; no CSS modules or styled-components
- **Brand tokens via Tailwind config**, not inline hex — if the iOS palette
  shifts, both files update together in the same commit
- **Dark mode is the default** — matches the iOS app's visual identity;
  there's no light-mode toggle in scope
- **`text-balance` on headings** for better line-wrapping; Tailwind 3.4+ supports it natively

### Components

- Pages assemble sections; sections stay in the same file until they grow
  past ~80 lines, then split into `components/`
- Keep `components/` flat initially; add subdirectories only when the file
  count crosses ~15
- Props objects destructured in the signature; no `any` Props types

### Routing

- `app/` is the App Router tree; each directory is a route segment
- Dynamic segments: `app/player/[id]/page.tsx` (square brackets, standard Next.js)
- `generateStaticParams()` in dynamic routes to enumerate all valid IDs at
  build time (fetches `/api/v1/players` once and builds every `/player/{id}`)

---

## Red Lines

- **Never add a client runtime dependency that defeats static export.** No
  SSR-at-request, no API routes that need a Node runtime. If a feature
  genuinely requires runtime code, surface the trade-off before adopting it —
  the "static export, no Node on VM" decision is load-bearing for the
  zero-cost infrastructure story.
- **Never import SwiftUI / iOS types.** The iOS repo's Codable structs are
  not source-of-truth here; `lib/types.ts` is a hand-maintained mirror.
  When the backend adds a field iOS consumes, add it here only if a web
  page actually consumes it.
- **Never serve secrets or tokens from this repo.** The backend handles
  auth / tokens / APNs entirely. This is a public-read static site.
- **Never commit `.env*.local` or `.env.production`.** `.gitignore` handles it.
- **No `useEffect` in marketing pages.** If you reach for it, you're probably
  about to defeat the static-export story; reconsider.

---

## Common Tasks

### Add a new page

1. Create `app/<route>/page.tsx` with a default-exported async function
2. If data-backed, `import { api } from "@/lib/api"` and fetch inside the component
3. Add `export const metadata` or `generateMetadata()` for SEO
4. For dynamic routes (`app/player/[id]/page.tsx`), add `generateStaticParams`
   that enumerates every valid ID — the build fails loudly if the API is
   unreachable at build time, which is the intended behavior

### Update brand colors

1. Edit `tailwind.config.ts` under `theme.extend.colors`
2. Mirror the change in iOS `Dime/Core/Extensions/Color+Dime.swift` in the
   same commit (cross-repo coordination)

### Deploy

```bash
./deploy/redeploy-web.sh dime@5.78.193.3
```

Runs `npm ci` (if missing), `npm run build`, rsyncs `out/` to `/opt/dime-web/`,
smoke-tests the live URL and the `apple-app-site-association` Content-Type.

---

## Known Quirks

- **Static export + image optimization don't mix.** `next/image` with the
  default loader needs a runtime. We set `images.unoptimized = true` in
  `next.config.ts` and use `<img>` semantics. If image weight becomes real,
  configure a custom loader pointing at a CDN — don't switch off static export.
- **`trailingSlash: true` is deliberate.** Caddy's `try_files` shape is
  simpler with trailing slashes; `/player/lebron-james/` resolves cleanly
  to `index.html` inside the directory. Changing this requires updating
  the Caddyfile snippet too.
- **`apple-app-site-association` served without a file extension.** The
  file lives at `public/.well-known/apple-app-site-association` (no `.json`).
  Caddy's `handle /.well-known/*` block forces `Content-Type: application/json`;
  iOS rejects any other Content-Type, and rejects any redirect chain to get
  to the file. Test with `curl -I` after every deploy.
- **Team ID in `apple-app-site-association` is currently `TEAMID_PLACEHOLDER`.**
  Real value lands post-Apple-Developer-Program-enrollment (tracked in the
  vault's `known-gaps-and-issues.md`).
- **Build-time data fetch caches for the life of the deploy.** A deploy at
  09:00 captures backend state at 09:00; the pages stay frozen on that
  snapshot until the next deploy. Acceptable for scraped data that updates
  daily — add ISR or nightly VM cron if it becomes noticeable.

---

## Cross-Repo Coordination

Three repos, one vault, one operator:

- **iOS (`~/Desktop/Dime/`)** — SwiftUI app. Consumes `/api/v1/*`; owns
  Universal Links entitlement; deep-link routing via `DeepLinkRouter`.
- **Backend (`~/Desktop/Dime-Backend/`)** — FastAPI on the Hetzner VM. Owns
  `/api/v1/*` + Caddy config + systemd units for API + live-poller + APNs.
- **Web (this repo)** — Static site served by the same Caddy, same VM,
  same domain as the backend.

When a change crosses repos (e.g. adding a new backend field that web + iOS
both want to surface): backend ships first, then iOS + web pick up the field
independently. Never land a web commit that depends on backend changes that
aren't merged yet.

Caddy config lives in **Dime-Backend**, not this repo. Changes to the
Caddyfile (including the snippet from `deploy/Caddyfile.snippet`) are
applied via `Dime-Backend/deploy/scripts/redeploy.sh`. This repo only owns
content + build.

---

## Do Not Generate

- **Repo CLAUDE.md** — this file
- **Next.js config** (`next.config.ts`) — static-export config is load-bearing; changing `output` breaks the deploy story
- **Tailwind config** (`tailwind.config.ts`) — brand tokens come from iOS; don't redefine them here
- **API client** (`lib/api.ts`) — extend it with new routes, don't build a parallel fetch flow
- **Caddyfile snippet** (`deploy/Caddyfile.snippet`) — canonical config for the site; edit the Caddyfile in Dime-Backend via the snippet
