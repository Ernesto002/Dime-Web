import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { api } from "@/lib/api";
import { PROPRIETARY_METRICS } from "@/lib/content";

// Static export: enumerate every known player at build time. Unknown slugs 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  const players = await api.safePlayers();
  return players.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const player = await api.player(slug);
    const description = `Advanced stats, proprietary metrics, and shot chart for ${player.fullName}, ${player.position} for the ${player.teamName}.`;
    // Override the layout-level OG + Twitter cards so paste-into-Twitter
    // / iMessage / Slack shows the player name + description, not the
    // generic landing card.
    //
    // Title strategy: page `title` is bare ("Aaron Gordon") because the
    // layout's `title.template: "%s · Dime"` wraps it; specifying
    // "Aaron Gordon — Dime" here would double-stamp to "Aaron Gordon —
    // Dime · Dime". OG/Twitter titles are absolute strings since their
    // metadata blocks are NOT inherited from the layout (Next.js
    // replaces, not merges, when a child specifies openGraph/twitter).
    // Same goes for `images` — must be explicit here or it drops.
    return {
      title: player.fullName,
      description,
      openGraph: {
        title: `${player.fullName} · Dime`,
        description,
        url: `/player/${player.id}`,
        type: "profile",
        siteName: "Dime",
        images: [
          { url: "/og.png", width: 1200, height: 630, alt: `${player.fullName} · Dime` },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${player.fullName} · Dime`,
        description,
        images: ["/og.png"],
      },
    };
  } catch {
    return { title: "Player — Dime" };
  }
}

export default async function PlayerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let player, stats, metrics;
  try {
    // Current season is anchored by the backend's own scraper cadence; pull
    // the live response's season field implicitly by asking for "current".
    player = await api.player(slug);
    [stats, metrics] = await Promise.all([
      api.playerStats(slug, "2025-26").catch(() => null),
      api.playerMetrics(slug).catch(() => null),
    ]);
  } catch {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-6 pb-24 pt-12">
      <Breadcrumb href="/" label="← Dime home" />

      <header className="mt-6">
        <p className="text-xs font-mono uppercase tracking-widest text-dime-orange">
          {player.position} · #{player.jerseyNumber || "—"} · {player.teamName}
        </p>
        <h1 className="mt-2 text-5xl font-bold tracking-tight sm:text-6xl">
          {player.fullName}
        </h1>
        <p className="mt-3 text-sm text-film-cream/60">
          {player.age} yrs · {formatHeight(player.heightInches)} ·{" "}
          {player.weightLbs} lb · {player.yearsExperience} yr exp
        </p>
      </header>

      {stats && (
        <Section title="2025-26 Season">
          <StatsGrid stats={stats} />
        </Section>
      )}

      {metrics && (
        <Section title="Proprietary metrics">
          <MetricsGrid metrics={metrics} />
        </Section>
      )}

      <OpenInAppCTA path={`dime://player/${player.id}`} label="Open in Dime" />
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-16">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-film-cream/50">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function StatsGrid({
  stats,
}: {
  stats: NonNullable<Awaited<ReturnType<typeof api.playerStats>>>;
}) {
  const rows: [string, string | number][] = [
    ["GP", stats.gamesPlayed],
    ["MPG", stats.minutesPerGame.toFixed(1)],
    ["PTS", stats.points.toFixed(1)],
    ["REB", stats.rebounds.toFixed(1)],
    ["AST", stats.assists.toFixed(1)],
    ["STL", stats.steals.toFixed(1)],
    ["BLK", stats.blocks.toFixed(1)],
    ["TO", stats.turnovers.toFixed(1)],
    ["FG%", (stats.fieldGoalPct * 100).toFixed(1)],
    ["3P%", (stats.threePointPct * 100).toFixed(1)],
    ["FT%", (stats.freeThrowPct * 100).toFixed(1)],
    ["TS%", (stats.trueShootingPct * 100).toFixed(1)],
    ["PER", stats.playerEfficiencyRating.toFixed(1)],
    ["BPM", stats.boxPlusMinus.toFixed(1)],
  ];
  return (
    <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-7">
      {rows.map(([label, value]) => (
        <li
          key={label}
          className="rounded-lg border border-film-hairline bg-film-graphite/40 p-3"
        >
          <p className="text-[10px] font-mono uppercase tracking-wider text-film-cream/50">
            {label}
          </p>
          <p className="mt-1 text-xl font-semibold tabular-nums">{value}</p>
        </li>
      ))}
    </ul>
  );
}

function MetricsGrid({
  metrics,
}: {
  metrics: NonNullable<Awaited<ReturnType<typeof api.playerMetrics>>>;
}) {
  const rows = [
    { key: "gravity_score", label: "Gravity", value: metrics.gravityScore },
    { key: "clutch_delta", label: "Clutch Δ", value: metrics.clutchDelta },
    { key: "load_index", label: "Load", value: metrics.loadIndex },
    {
      key: "shot_quality",
      label: "Shot Quality",
      value: metrics.shotQualityIndex,
    },
    {
      key: "creation_burden",
      label: "Creation",
      value: metrics.creationBurden,
    },
    {
      key: "defense_disruption",
      label: "Def. Disruption",
      value: metrics.defenseDisruption,
    },
    { key: "aging_curve", label: "Aging", value: metrics.agingCurveFit },
  ];
  const explanations: Record<string, string> = Object.fromEntries(
    PROPRIETARY_METRICS.map((m) => [m.key, m.description]),
  );
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map(({ key, label, value }) => (
        <li
          key={key}
          className="rounded-lg border border-film-hairline bg-film-graphite/40 p-4"
        >
          <div className="flex items-baseline justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-dime-orange">
              {label}
            </p>
            <p className="text-2xl font-bold tabular-nums">
              {formatMetric(key, value)}
            </p>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-film-cream/60">
            {explanations[key] ?? ""}
          </p>
        </li>
      ))}
    </ul>
  );
}

function Breadcrumb({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="text-sm text-film-cream/50 hover:text-film-cream/80">
      {label}
    </a>
  );
}

function OpenInAppCTA({ path, label }: { path: string; label: string }) {
  return (
    <div className="mt-16 rounded-xl border border-dime-orange/30 bg-dime-orange/5 p-6 text-center">
      <p className="text-sm text-film-cream/70">
        Prefer the full experience? Shot charts, radar plots, and Live
        Activities are in the iOS app.
      </p>
      <a
        href={path}
        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-dime-orange px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-dime-orange/90"
      >
        {label} →
      </a>
    </div>
  );
}

function formatHeight(inches: number): string {
  if (!inches) return "—";
  const ft = Math.floor(inches / 12);
  const rem = inches % 12;
  return `${ft}' ${rem}"`;
}

function formatMetric(key: string, value: number): string {
  if (Number.isNaN(value)) return "—";
  // Scales per CLAUDE.md product vision: gravity 0-100, clutch -10..+10, load 0-100,
  // shot quality -5..+5, creation 0-100, defense -5..+5, aging -2..+2.
  const sign = (n: number) => (n >= 0 ? `+${n.toFixed(1)}` : n.toFixed(1));
  switch (key) {
    case "gravity_score":
    case "load_index":
    case "creation_burden":
      return Math.round(value).toString();
    case "clutch_delta":
    case "shot_quality":
    case "defense_disruption":
    case "aging_curve":
      return sign(value);
    default:
      return value.toFixed(1);
  }
}
