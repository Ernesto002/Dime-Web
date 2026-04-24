import type { Player, PlayerStats, ProprietaryMetrics, Team, Game, GameDetail } from "./types";

// Runs in Server Components during `next build`. Use the VM's local loopback
// when building on the VM (nightly cron), or the public URL when building
// on a laptop without VM access. Override via `DIME_API_BASE` if needed.
const API_BASE =
  process.env.DIME_API_BASE?.replace(/\/$/, "") ?? "https://dimestats.app/api/v1";

// Shallow snake_case → camelCase conversion. Matches the iOS APIClient's
// JSONDecoder `.convertFromSnakeCase` behavior closely enough for the flat
// payload shapes the web MVP consumes.
function camelize<T>(value: unknown): T {
  if (Array.isArray(value)) return value.map(camelize) as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      const camel = k.replace(/_([a-z])/g, (_m, c: string) => c.toUpperCase());
      out[camel] = camelize(v);
    }
    return out as T;
  }
  return value as T;
}

class ApiError extends Error {
  constructor(public status: number, public path: string, message: string) {
    super(`[${status}] ${path}: ${message}`);
    this.name = "ApiError";
  }
}

async function fetchJson<T>(path: string): Promise<T> {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    // `next build` in static-export mode caches these fetches in the build.
    // Tagging them lets an ISR or on-demand revalidation pick them up later
    // if we ever move off pure static.
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    throw new ApiError(res.status, path, await res.text().catch(() => ""));
  }
  const json = (await res.json()) as unknown;
  return camelize<T>(json);
}

// The four route shapes the MVP pages need. Missing routes (search, leaderboard,
// scoreboard, etc.) can be added as page scope grows — no point typing them
// ahead of need.

// Format date as YYYY-MM-DD in NBA's ET timezone — matches the iOS app and
// the scoreboard scraper so the same date key resolves the same games across
// all three surfaces.
function etDateString(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export const api = {
  // Single-entity fetches (consumed by dynamic pages).
  player: (id: string) => fetchJson<Player>(`/players/${id}`),
  playerStats: (id: string, season: string) =>
    fetchJson<PlayerStats>(`/players/${id}/stats?season=${encodeURIComponent(season)}`),
  playerMetrics: (id: string) =>
    fetchJson<ProprietaryMetrics>(`/players/${id}/metrics`),
  team: (id: string) => fetchJson<Team>(`/teams/${id}`),
  game: (id: string) => fetchJson<GameDetail>(`/games/${id}`),

  // List fetches (consumed by generateStaticParams at build time).
  players: () => fetchJson<Player[]>(`/players`),
  teams: () => fetchJson<Team[]>(`/teams`),
  gamesOnDate: (date: Date) =>
    fetchJson<Game[]>(`/games?date=${etDateString(date)}`),

  // Graceful-degrade wrappers: if the backend is unreachable at build time,
  // don't fail the entire build — return an empty set and let generateStaticParams
  // pre-render zero pages. A subsequent deploy with live data will populate them.
  async safePlayers(): Promise<Player[]> {
    try { return await this.players(); } catch { return []; }
  },
  async safeTeams(): Promise<Team[]> {
    try { return await this.teams(); } catch { return []; }
  },
  async safeGamesOnDate(date: Date): Promise<Game[]> {
    try { return await this.gamesOnDate(date); } catch { return []; }
  },
};
