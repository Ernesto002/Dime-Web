import type { MetadataRoute } from "next";
import { api } from "@/lib/api";

/**
 * Build-time sitemap covering every static URL Dime-Web emits. Drives
 * search engine indexing for the ~600+ player / team / game SSG pages
 * that previously had no discovery path. Next.js generates this as
 * `/sitemap.xml` during `npm run build` (works under `output: "export"`).
 *
 * Lists:
 *   - Static pages: `/`, `/privacy`, `/support`
 *   - Every active player: `/player/{slug}`
 *   - Every team: `/team/{slug}`
 *   - Last 30 days of games: `/game/{id}` (matches `app/game/[id]/page.tsx`'s
 *     window — same source of truth)
 *
 * The base URL is hardcoded to `https://dimestats.app`. If the production
 * domain ever changes, update this constant AND the canonical/metadataBase
 * references in `app/layout.tsx` together — both refer to the same canonical
 * origin and search engines penalize divergence.
 */

const SITE = "https://dimestats.app";

// Required for `output: "export"` — Next.js needs the route marked
// static-only so it can prerender to a flat file rather than expecting
// a Node runtime. Without this, the build fails with "force-static not
// configured on route /sitemap.xml".
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // Static pages — landing + the legal/contact pair shipped for App Store
  // readiness. `priority` reflects relative importance for crawl budget;
  // `changeFrequency` is a hint, not a guarantee.
  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE}/support`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  // Players + teams — enumerate every entity the SSG pages cover. Same
  // `safePlayers / safeTeams` calls the page routes use, so the sitemap
  // can never list URLs the build didn't actually generate.
  const [players, teams] = await Promise.all([
    api.safePlayers(),
    api.safeTeams(),
  ]);

  const playerEntries: MetadataRoute.Sitemap = players.map((p) => ({
    url: `${SITE}/player/${p.id}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.7,
  }));

  const teamEntries: MetadataRoute.Sitemap = teams.map((t) => ({
    url: `${SITE}/team/${t.id}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.7,
  }));

  // Games — last 30 days, mirroring `app/game/[id]/page.tsx`'s window.
  // Stale games drop off the sitemap on the next build. Iterates daily
  // calls to `safeGamesOnDate` — same pacing the route already uses, so
  // adding the sitemap doesn't measurably grow build-time API load.
  const gameIds = new Set<string>();
  for (let days = 0; days < 30; days++) {
    const d = new Date(now);
    d.setDate(now.getDate() - days);
    const batch = await api.safeGamesOnDate(d);
    for (const g of batch) gameIds.add(g.id);
  }
  const gameEntries: MetadataRoute.Sitemap = Array.from(gameIds).map((id) => ({
    url: `${SITE}/game/${id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  return [...staticEntries, ...playerEntries, ...teamEntries, ...gameEntries];
}
