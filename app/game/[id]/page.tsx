import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { api } from "@/lib/api";

export const dynamicParams = false;

export async function generateStaticParams() {
  // Enumerate games over the last 30 days — enough to catch anything likely
  // to be shared via Universal Link recently. Iterative daily fetches
  // amortize to ~100 games for the window and stay well inside NBA pacing.
  const today = new Date();
  const seen = new Set<string>();
  for (let days = 0; days < 30; days++) {
    const d = new Date(today);
    d.setDate(today.getDate() - days);
    const batch = await api.safeGamesOnDate(d);
    for (const g of batch) seen.add(g.id);
  }
  return Array.from(seen).map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const detail = await api.game(id);
    const g = detail.game;
    const matchup = `${g.awayTeam.abbreviation} @ ${g.homeTeam.abbreviation}`;
    const description = `${g.awayTeam.name} vs ${g.homeTeam.name} · ${
      g.status === "final"
        ? `Final: ${g.awayScore}-${g.homeScore}`
        : "Live scores, win probability, and quarter-by-quarter flow"
    }`;
    // Title strategy mirrors the player + team routes — bare page title
    // to let the layout template add " · Dime"; explicit OG/Twitter
    // titles + images because those blocks don't merge from the layout.
    return {
      title: matchup,
      description,
      openGraph: {
        title: `${matchup} · Dime`,
        description,
        url: `/game/${g.id}`,
        type: "article",
        siteName: "Dime",
        images: [
          { url: "/og.png", width: 1200, height: 630, alt: `${matchup} · Dime` },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${matchup} · Dime`,
        description,
        images: ["/og.png"],
      },
    };
  } catch {
    return { title: "Game — Dime" };
  }
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let detail;
  try {
    detail = await api.game(id);
  } catch {
    notFound();
  }

  const g = detail.game;
  const isFinal = g.status === "final";
  const isLive = g.status === "live";

  return (
    <main className="mx-auto max-w-4xl px-6 pb-24 pt-12">
      <a href="/" className="text-sm text-film-cream/50 hover:text-film-cream/80">
        ← Dime home
      </a>

      <header className="mt-6">
        <p className="text-xs font-mono uppercase tracking-widest text-dime-orange">
          {g.arena} · {new Date(g.gameDate).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </p>
        <div className="mt-4 flex items-center justify-between gap-6">
          <TeamBlock
            abbr={g.awayTeam.abbreviation}
            name={g.awayTeam.name}
            score={g.awayScore}
            showScore={!g.status.startsWith("scheduled")}
          />
          <StatusBadge status={g.status} quarter={g.quarter} timeRemaining={g.timeRemaining} />
          <TeamBlock
            abbr={g.homeTeam.abbreviation}
            name={g.homeTeam.name}
            score={g.homeScore}
            showScore={!g.status.startsWith("scheduled")}
            alignRight
          />
        </div>
      </header>

      {detail.quarterScores.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-film-cream/50">
            By quarter
          </h2>
          <table className="mt-4 w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-film-hairline text-xs uppercase text-film-cream/50">
                <th className="py-2 text-left"></th>
                {detail.quarterScores.map((q) => (
                  <th key={q.quarter} className="py-2 text-right tabular-nums">
                    Q{q.quarter}
                  </th>
                ))}
                <th className="py-2 text-right font-semibold">Total</th>
              </tr>
            </thead>
            <tbody>
              <QuarterRow
                label={g.awayTeam.abbreviation}
                scores={detail.quarterScores.map((q) => q.awayScore)}
                total={g.awayScore}
              />
              <QuarterRow
                label={g.homeTeam.abbreviation}
                scores={detail.quarterScores.map((q) => q.homeScore)}
                total={g.homeScore}
              />
            </tbody>
          </table>
        </section>
      )}

      {(detail.awayLeaders.length > 0 || detail.homeLeaders.length > 0) && (
        <section className="mt-12 grid gap-6 sm:grid-cols-2">
          <LeadersBlock
            team={g.awayTeam.name}
            leaders={detail.awayLeaders}
          />
          <LeadersBlock
            team={g.homeTeam.name}
            leaders={detail.homeLeaders}
          />
        </section>
      )}

      {(isLive || !isFinal) && (
        <section className="mt-16 rounded-xl border border-dime-orange/30 bg-dime-orange/5 p-6 text-center">
          <p className="text-sm text-film-cream/70">
            Win-probability chart, momentum tracker, and Lock Screen live
            scores are in the iOS app.
          </p>
          <a
            href={`dime://game/${g.id}`}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-dime-orange px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-dime-orange/90"
          >
            Open in Dime →
          </a>
        </section>
      )}
    </main>
  );
}

function TeamBlock({
  abbr,
  name,
  score,
  showScore,
  alignRight = false,
}: {
  abbr: string;
  name: string;
  score: number;
  showScore: boolean;
  alignRight?: boolean;
}) {
  return (
    <div className={`flex-1 ${alignRight ? "text-right" : ""}`}>
      <p className="text-4xl font-bold tracking-tight">{abbr}</p>
      <p className="mt-1 text-sm text-film-cream/60">{name}</p>
      {showScore && (
        <p className="mt-2 text-5xl font-bold tabular-nums">{score}</p>
      )}
    </div>
  );
}

function StatusBadge({
  status,
  quarter,
  timeRemaining,
}: {
  status: "scheduled" | "live" | "final";
  quarter: number | null;
  timeRemaining: string | null;
}) {
  if (status === "final") {
    return (
      <div className="text-center">
        <p className="text-xs font-semibold uppercase text-film-cream/50">Final</p>
      </div>
    );
  }
  if (status === "live") {
    return (
      <div className="text-center">
        <p className="text-xs font-semibold uppercase text-stat-negative">
          Q{quarter ?? 0} · LIVE
        </p>
        {timeRemaining && (
          <p className="mt-1 font-mono text-sm tabular-nums text-film-cream/70">
            {timeRemaining}
          </p>
        )}
      </div>
    );
  }
  return (
    <div className="text-center">
      <p className="text-xs font-semibold uppercase text-film-cream/50">Tipoff</p>
    </div>
  );
}

function QuarterRow({
  label,
  scores,
  total,
}: {
  label: string;
  scores: number[];
  total: number;
}) {
  return (
    <tr className="border-b border-film-hairline">
      <td className="py-3 font-mono font-semibold">{label}</td>
      {scores.map((s, i) => (
        <td key={i} className="py-3 text-right tabular-nums">
          {s}
        </td>
      ))}
      <td className="py-3 text-right text-lg font-bold tabular-nums">
        {total}
      </td>
    </tr>
  );
}

function LeadersBlock({
  team,
  leaders,
}: {
  team: string;
  leaders: {
    playerId: string;
    playerName: string;
    points: number;
    rebounds: number;
    assists: number;
  }[];
}) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-widest text-film-cream/50">
        {team} leaders
      </h3>
      <ul className="mt-3 space-y-2">
        {leaders.slice(0, 3).map((l) => (
          <li
            key={l.playerId}
            className="flex items-baseline justify-between rounded-md border border-film-hairline bg-film-graphite/40 px-4 py-3"
          >
            <a
              href={`/player/${l.playerId}/`}
              className="text-sm font-medium hover:text-dime-orange"
            >
              {l.playerName}
            </a>
            <p className="font-mono text-xs tabular-nums text-film-cream/70">
              {l.points} / {l.rebounds}r / {l.assists}a
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
