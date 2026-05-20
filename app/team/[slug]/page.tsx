import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { api } from "@/lib/api";

export const dynamicParams = false;

export async function generateStaticParams() {
  const teams = await api.safeTeams();
  return teams.map((t) => ({ slug: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const team = await api.team(slug);
    const fullName = `${team.city} ${team.name}`;
    const description = `Live record, net rating, and conference rank for the ${fullName}.`;
    // Title strategy mirrors the player route — bare page title to let
    // the layout template add " · Dime", explicit OG/Twitter titles +
    // images because those blocks don't merge from the layout.
    return {
      title: fullName,
      description,
      openGraph: {
        title: `${fullName} · Dime`,
        description,
        url: `/team/${team.id}`,
        type: "website",
        siteName: "Dime",
        images: [
          { url: "/og.png", width: 1200, height: 630, alt: `${fullName} · Dime` },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${fullName} · Dime`,
        description,
        images: ["/og.png"],
      },
    };
  } catch {
    return { title: "Team — Dime" };
  }
}

export default async function TeamPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let team;
  try {
    team = await api.team(slug);
  } catch {
    notFound();
  }

  const teamColorStyle = { backgroundColor: team.primaryColorHex };

  return (
    <main className="mx-auto max-w-4xl px-6 pb-24 pt-12">
      <a href="/" className="text-sm text-film-cream/50 hover:text-film-cream/80">
        ← Dime home
      </a>

      <header className="mt-6 flex items-center gap-6">
        <div
          className="flex h-20 w-20 items-center justify-center rounded-2xl text-3xl font-bold text-white shadow-lg"
          style={teamColorStyle}
        >
          {team.abbreviation}
        </div>
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-dime-orange">
            {team.conference} · {team.division}
          </p>
          <h1 className="mt-1 text-4xl font-bold tracking-tight sm:text-5xl">
            {team.city} {team.name}
          </h1>
          <p className="mt-2 text-sm text-film-cream/60">{team.arenaName}</p>
        </div>
      </header>

      <section className="mt-12 grid gap-4 sm:grid-cols-4">
        <StatCard
          label="Record"
          value={`${team.wins}-${team.losses}`}
        />
        <StatCard
          label="Conf. Rank"
          value={`#${team.conferenceRank}`}
        />
        <StatCard
          label="Net Rating"
          value={formatSigned(team.netRating)}
        />
        <StatCard label="Founded" value={team.foundedYear.toString()} />
      </section>

      <section className="mt-16 rounded-xl border border-dime-orange/30 bg-dime-orange/5 p-6 text-center">
        <p className="text-sm text-film-cream/70">
          Lineup efficiency, net-rating timeline, and assist-network graphs are
          in the iOS app.
        </p>
        <a
          href={`dime://team/${team.id}`}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-dime-orange px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-dime-orange/90"
        >
          Open in Dime →
        </a>
      </section>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-film-hairline bg-film-graphite/40 p-4">
      <p className="text-[10px] font-mono uppercase tracking-wider text-film-cream/50">
        {label}
      </p>
      <p className="mt-1 text-3xl font-bold tabular-nums">{value}</p>
    </div>
  );
}

function formatSigned(n: number): string {
  if (Number.isNaN(n)) return "—";
  return n >= 0 ? `+${n.toFixed(1)}` : n.toFixed(1);
}
