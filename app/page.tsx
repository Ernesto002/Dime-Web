import { PROPRIETARY_METRICS } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { SiteFoot } from "@/components/SiteFoot";

// Cache-bust token for brand image URLs. The 2026-05-21 deploy perm bug briefly
// served these paths as a 404 HTML page with `Cache-Control: immutable, 1yr`,
// so any browser that hit the site during that window has the broken response
// pinned for a year. Bumping this query string gives the assets fresh URLs that
// can't collide with the poisoned cache entries. Bump again if it ever recurs.
const ASSET_V = "?v=20260521b";

export default function LandingPage() {
  return (
    <>
      <Nav />
      <main className="relative">
        <Hero />
        <ExplainsTheWhy />
        <PredictsTonight />
        <TwoTakes />
        <SecondScreen />
        <EveryGame />
        <Inside />
        <Faq />
        <FreeForever />
      </main>
      <SiteFoot />
    </>
  );
}

/* ============================================================ Nav */
function Nav() {
  return (
    <header
      className="sticky top-0 z-50 bg-film-ink/70"
      style={{ backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }}
    >
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 sm:gap-10 sm:px-12">
        <a href="/" aria-label="Dime" className="inline-flex shrink-0">
          <img
            src={`/brand/dime-lockup-dark-transparent.png${ASSET_V}`}
            alt="Dime"
            width={120}
            height={32}
            className="h-8 w-auto"
            decoding="async"
          />
        </a>
        <div className="hidden items-center gap-7 md:flex">
          <NavLink href="#metrics">Metrics</NavLink>
          <NavLink href="#ios">Why iOS</NavLink>
          <NavLink href="#inside">Inside</NavLink>
        </div>
      </nav>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="label-mono text-film-cream/65 transition-colors hover:text-film-cream"
    >
      {children}
    </a>
  );
}

/* ============================================================ 1. Hero */
function Hero() {
  return (
    <section className="relative min-h-[88vh] w-full overflow-hidden px-5 sm:px-12">
      {/* Outline symbol bleeds top-right — structural */}
      <img
        src={`/brand/dime-symbol.png${ASSET_V}`}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-[420px] w-[420px] max-w-none select-none opacity-[0.05] sm:-right-24 sm:-top-24 sm:h-[760px] sm:w-[760px]"
        decoding="async"
      />

      <div className="relative z-10 mx-auto grid min-h-[88vh] max-w-[1440px] gap-12 pt-20 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16">
        {/* Left: copy */}
        <div className="flex flex-col justify-center pb-16 pt-4 sm:pb-20">
          {/* "Film room" line demoted to an eyebrow tagline above the H1 */}
          <Reveal>
            <p className="font-display text-2xl font-black uppercase leading-none tracking-[-0.01em] text-film-cream/45 sm:text-3xl">
              Dime is the film room.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-black uppercase leading-[0.95] tracking-[-0.01em] text-film-cream">
              The stats your group chat keeps arguing about, finally in one
              place.{" "}
              <span className="text-dime-orange">Free, no ads, forever.</span>
            </h1>
          </Reveal>
        </div>

        {/* Right: iPhone frame with the CSS in-app mock */}
        <div className="relative hidden h-full items-center justify-center lg:flex">
          <PhoneFrame>
            <PlayerDetailMock />
          </PhoneFrame>
        </div>
      </div>
    </section>
  );
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative aspect-[9/19.5] w-[300px] overflow-hidden rounded-[44px] border border-film-cream/15 bg-film-ink shadow-2xl">
      <div className="absolute left-1/2 top-2 z-20 h-6 w-28 -translate-x-1/2 rounded-full bg-black" />
      <div className="absolute inset-[6px] overflow-hidden rounded-[38px] bg-film-ink">
        {children}
      </div>
    </div>
  );
}

// Self-contained CSS mockup of the iOS player-detail screen shown in the hero
// phone. Mirrors the V2 detail surface: hero name, Dime Rating banner,
// proprietary-metric grid, a mini projection-cone row.
function PlayerDetailMock() {
  const metrics = [
    { k: "GRAVITY", v: "7.8", g: "A+" },
    { k: "CLUTCH", v: "+1.4", g: "B" },
    { k: "DEFENSE", v: "+2.7", g: "A+" },
    { k: "LOAD", v: "0.74", g: "B+" },
  ];
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-film-graphite to-film-ink">
      {/* hero band */}
      <div className="relative px-4 pb-3 pt-10">
        <div className="absolute inset-0 bg-gradient-to-br from-dime-orange/25 to-transparent" />
        <div className="relative">
          <div className="label-mono text-film-cream/55">SAS · #1 · F-C</div>
          <div className="mt-1 font-display text-3xl font-black uppercase leading-none text-film-cream">
            Victor<br />Wembanyama
          </div>
        </div>
      </div>
      {/* Dime rating banner */}
      <div className="mx-4 mt-1 flex items-center justify-between rounded-xl bg-film-graphite/70 px-4 py-3">
        <span className="label-mono text-film-cream/55">DIME RATING</span>
        <span className="font-display text-4xl font-black leading-none text-dime-orange">
          +8.4
        </span>
      </div>
      {/* metric grid */}
      <div className="mt-3 grid grid-cols-2 gap-2 px-4">
        {metrics.map((m) => (
          <div key={m.k} className="rounded-lg bg-film-graphite/60 p-2.5">
            <div className="flex items-baseline justify-between">
              <span className="label-mono text-[8px] text-film-cream/50">{m.k}</span>
              <span className="label-mono text-[8px] text-dime-orange">{m.g}</span>
            </div>
            <div className="mt-1 font-mono text-lg font-medium tabular-nums text-film-cream">
              {m.v}
            </div>
          </div>
        ))}
      </div>
      {/* projection cone mini */}
      <div className="mx-4 mt-3 rounded-xl bg-film-graphite/60 p-3">
        <div className="label-mono text-[8px] text-film-cream/50">TONIGHT · VS DEN</div>
        {[
          { l: "PTS", lo: 18, hi: 52, mid: 62, w: 36 },
          { l: "REB", lo: 30, hi: 50, mid: 48, w: 12 },
          { l: "BLK", lo: 10, hi: 40, mid: 28, w: 6 },
        ].map((r) => (
          <div key={r.l} className="mt-2 flex items-center gap-2">
            <span className="w-7 font-mono text-[9px] text-film-cream/65">{r.l}</span>
            <div className="relative h-1.5 flex-1">
              <div className="absolute inset-y-1/2 left-0 right-0 h-px bg-film-cream/10" />
              <div
                className="absolute inset-y-0 rounded-full bg-dime-orange/40"
                style={{ left: `${r.lo}%`, right: `${100 - r.hi}%` }}
              />
              <div
                className="absolute inset-y-0 w-px bg-film-cream"
                style={{ left: `${r.mid}%` }}
              />
            </div>
            <span className="w-5 text-right font-mono text-[9px] tabular-nums text-film-cream">
              {r.w}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================ 2. Explains the why */
function ExplainsTheWhy() {
  const heroMetric = PROPRIETARY_METRICS[0]; // Gravity
  const smallMetrics = PROPRIETARY_METRICS.slice(1, 7);

  return (
    <section
      id="metrics"
      className="cv-auto relative scroll-mt-20 px-5 pb-20 pt-20 sm:px-12 sm:pb-28 sm:pt-28"
    >
      <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-24">
        <div>
          <Reveal>
            <div className="label-mono text-dime-orange">01 · The moat</div>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-black uppercase leading-[0.96] tracking-[-0.01em] text-film-cream">
              It explains the{" "}
              <em className="not-italic text-dime-orange">why</em>,<br />
              not just the what.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-film-cream/70">
              Other apps tell you Wemby went for 27 and 12 last night. Dime
              tells you <strong className="text-film-cream">how</strong> —
              five blocks in 28 minutes, eleven more drives deterred than the
              average center, finishing every transition the Spurs got.{" "}
              Seven new ways to see the game, explained in plain English.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-3">
          <Reveal delay={120}>
            <MetricCardHero metric={heroMetric} />
          </Reveal>
          <div className="grid grid-cols-2 gap-3">
            {smallMetrics.map((m, i) => (
              <Reveal key={m.key} delay={180 + i * 40}>
                <MetricCardSmall metric={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricCardHero({ metric }: { metric: (typeof PROPRIETARY_METRICS)[number] }) {
  return (
    <div className="rounded-2xl border border-film-hairline bg-film-graphite/40 p-6">
      <div className="flex items-baseline justify-between">
        <span className="label-mono text-film-cream/55">
          {metric.name.toUpperCase()}
        </span>
        <span className="label-mono text-dime-orange">A+</span>
      </div>
      <div className="mt-3 flex items-baseline gap-3">
        <span className="font-display text-6xl font-black text-dime-orange">
          7.8
        </span>
        <span className="label-mono text-stat-positive">+0.4 vs L20</span>
      </div>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-film-cream/55">
        {metric.description}
      </p>
    </div>
  );
}

function MetricCardSmall({ metric }: { metric: (typeof PROPRIETARY_METRICS)[number] }) {
  const demoValue: Record<string, string> = {
    clutch: "+1.4",
    load: "0.74",
    shot_quality: "+0.4",
    creation: "0.42",
    defense: "+2.7",
    aging: "+1.4",
  };
  const grade: Record<string, string> = {
    clutch: "B",
    load: "B+",
    shot_quality: "A−",
    creation: "B",
    defense: "A+",
    aging: "A+",
  };

  return (
    <div className="rounded-xl border border-film-hairline bg-film-graphite/40 p-4">
      <div className="flex items-baseline justify-between">
        <span className="label-mono text-film-cream/55">
          {metric.name.toUpperCase()}
        </span>
        <span className="label-mono text-film-cream/70">
          {grade[metric.key] ?? "B"}
        </span>
      </div>
      <div className="mt-2 font-mono text-2xl font-medium tabular-nums text-film-cream">
        {demoValue[metric.key] ?? "—"}
      </div>
    </div>
  );
}

/* ============================================================ 3. Predicts tonight */
function PredictsTonight() {
  return (
    <section className="cv-auto relative px-5 pb-20 pt-20 sm:px-12 sm:pb-28 sm:pt-28">
      <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-24">
        {/* Left: viz */}
        <Reveal>
          <ProjectionCone />
        </Reveal>

        {/* Right: copy */}
        <div>
          <Reveal>
            <div className="label-mono text-dime-orange">02 · Tonight</div>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-black uppercase leading-[0.96] tracking-[-0.01em] text-film-cream">
              Predicts tonight.<br />
              <span className="text-dime-orange">Shows its work.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-film-cream/70">
              Every player gets a projection cone — a 10th to 90th percentile
              band for points, rebounds, assists, blocks, steals. Plus tonight's
              MVP odds when they're meaningful. Nightly Monte Carlo against
              every possession this season.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ProjectionCone() {
  // Static SVG mock of a projection cone — replicates the iOS p10/p50/p90 row.
  const rows = [
    { label: "PTS", lo: 20, mid: 27, hi: 34, max: 36, accent: true, chip: "MVP 6.4%" },
    { label: "REB", lo: 6, mid: 12, hi: 18, max: 20, accent: false },
    { label: "AST", lo: 1, mid: 4, hi: 8, max: 10, accent: false },
    { label: "BLK", lo: 0, mid: 3, hi: 8, max: 10, accent: false },
    { label: "STL", lo: 0, mid: 1, hi: 4, max: 6, accent: false },
  ];
  return (
    <div className="rounded-2xl border border-film-hairline bg-film-graphite/40 p-6">
      <div className="flex items-baseline justify-between">
        <div className="label-mono text-film-cream/55">TONIGHT · VS DEN</div>
        <div className="label-mono text-film-cream/40">p10 · p50 · p90</div>
      </div>
      <div className="mt-6 space-y-4">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center gap-4">
            <div
              className={`w-10 font-mono text-xs font-medium ${r.accent ? "text-dime-orange" : "text-film-cream/65"}`}
            >
              {r.label}
            </div>
            <div className="relative h-3 flex-1">
              <div className="absolute inset-y-1/2 left-0 right-0 h-px bg-film-hairline" />
              <div
                className={`absolute inset-y-0 rounded-full ${r.accent ? "bg-dime-orange/35" : "bg-film-cream/15"}`}
                style={{
                  left: `${(r.lo / r.max) * 100}%`,
                  width: `${((r.hi - r.lo) / r.max) * 100}%`,
                }}
              />
              <div
                className="absolute inset-y-0 w-[2px] bg-film-cream"
                style={{ left: `calc(${(r.mid / r.max) * 100}% - 1px)` }}
              />
            </div>
            <div
              className={`w-8 text-right font-mono text-sm font-medium tabular-nums ${r.accent ? "text-dime-orange" : "text-film-cream"}`}
            >
              {r.mid}
            </div>
            {r.chip && (
              <div className="label-mono rounded-full bg-dime-orange/20 px-2 py-0.5 text-dime-orange">
                {r.chip}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================ 4. Two takes */
function TwoTakes() {
  return (
    <section className="cv-auto relative px-5 pb-20 pt-20 sm:px-12 sm:pb-28 sm:pt-28">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <div className="label-mono text-dime-orange">03 · Calibration</div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-black uppercase leading-[0.96] tracking-[-0.01em] text-film-cream">
            Two takes on<br />
            <span className="text-dime-orange">every game.</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-film-cream/70">
            We show the NBA's win-probability curve alongside Dime's v3 model so
            you can see where they agree and where the model and the consensus
            disagree.
          </p>
        </Reveal>
      </div>

      <Reveal delay={220}>
        <div className="mx-auto mt-16 max-w-4xl">
          <WinProbabilityChart />
          <div className="mt-6 flex justify-center gap-8">
            <Legend swatchClass="border-t-2 border-dashed border-film-cream/55 w-6" label="NBA 78%" />
            <Legend swatchClass="border-t-2 border-dime-orange w-6" label="Dime 81%" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function WinProbabilityChart() {
  // Static SVG of two WP curves — NBA dashed gray + Dime solid orange.
  const w = 800;
  const h = 220;
  const points = (offset: number, jitter: number) =>
    Array.from({ length: 50 }, (_, i) => {
      const x = (i / 49) * w;
      const t = i / 49;
      const base = 0.5 + Math.sin(t * Math.PI * 1.8) * 0.18 + offset;
      const noise = Math.sin(t * Math.PI * 7) * jitter;
      const y = h - (base + noise) * (h * 0.8) - h * 0.1;
      return `${x},${y.toFixed(1)}`;
    }).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full">
      <line
        x1={0}
        x2={w}
        y1={h / 2}
        y2={h / 2}
        stroke="rgba(242,238,230,0.06)"
        strokeWidth="1"
      />
      <polyline
        points={points(0.16, 0.02)}
        fill="none"
        stroke="rgba(242,238,230,0.55)"
        strokeWidth="2"
        strokeDasharray="6 6"
      />
      <polyline
        points={points(0.22, 0.015)}
        fill="none"
        stroke="#E8540A"
        strokeWidth="2.5"
      />
    </svg>
  );
}

function Legend({ swatchClass, label }: { swatchClass: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className={swatchClass} />
      <span className="label-mono text-film-cream/70">{label}</span>
    </div>
  );
}

/* ============================================================ 5. Second screen */
function SecondScreen() {
  return (
    <section
      id="ios"
      className="cv-auto relative scroll-mt-20 px-5 pb-20 pt-20 sm:px-12 sm:pb-28 sm:pt-28"
    >
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <div className="label-mono text-dime-orange">04 · iOS native</div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-black uppercase leading-[0.96] tracking-[-0.01em] text-film-cream">
            Built for the<br />
            <span className="text-dime-orange">second screen.</span>
          </h2>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-3">
        <Reveal delay={120}>
          <SecondScreenCard
            mockup={<WidgetMock />}
            caption="Glance from your home screen."
          />
        </Reveal>
        <Reveal delay={180}>
          <SecondScreenCard
            mockup={<LiveActivityMock />}
            caption="Watch from the lock screen."
          />
        </Reveal>
        <Reveal delay={240}>
          <SecondScreenCard
            mockup={<DynamicIslandMock />}
            caption="Live in the Dynamic Island."
          />
        </Reveal>
      </div>
    </section>
  );
}

function SecondScreenCard({
  mockup,
  caption,
}: {
  mockup: React.ReactNode;
  caption: string;
}) {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex h-44 items-center justify-center">{mockup}</div>
      <p className="text-center text-sm leading-relaxed text-film-cream/70">
        {caption}
      </p>
    </div>
  );
}

function WidgetMock() {
  return (
    <div className="aspect-square w-36 rounded-2xl bg-film-graphite p-3">
      <div className="label-mono text-film-cream/55">LAL @ DEN</div>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="font-mono text-3xl font-medium tabular-nums text-film-cream">
          102
        </span>
        <span className="font-mono text-xl text-film-cream/55">–</span>
        <span className="font-mono text-3xl font-medium tabular-nums text-dime-orange">
          104
        </span>
      </div>
      <div className="mt-2 label-mono text-dime-orange">● Q3 8:42</div>
      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-film-hairline">
        <div className="h-full w-[62%] bg-dime-orange" />
      </div>
    </div>
  );
}

function LiveActivityMock() {
  return (
    <div className="w-56 rounded-2xl border border-film-hairline bg-black p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded bg-film-graphite" />
          <span className="font-mono text-xs font-semibold text-film-cream">
            LAL
          </span>
        </div>
        <span className="label-mono text-dime-orange">● Q3 8:42</span>
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-semibold text-film-cream">
            DEN
          </span>
          <div className="h-6 w-6 rounded bg-film-graphite" />
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span className="font-mono text-2xl font-medium tabular-nums text-film-cream">
          102
        </span>
        <span className="font-mono text-2xl font-medium tabular-nums text-dime-orange">
          104
        </span>
      </div>
      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-film-hairline">
        <div className="h-full w-[62%] bg-dime-orange" />
      </div>
    </div>
  );
}

function DynamicIslandMock() {
  return (
    <div className="flex items-center justify-center gap-3 rounded-full bg-black px-5 py-3 text-film-cream">
      <span className="font-mono text-xs font-semibold">LAL</span>
      <span className="font-mono text-sm tabular-nums">102–104</span>
      <span className="font-mono text-xs font-semibold">DEN</span>
      <span className="label-mono text-dime-orange">● Q3</span>
    </div>
  );
}

/* ============================================================ 6. Every game */
function EveryGame() {
  const cells = [
    { value: "50,012", label: "games" },
    { value: "5,797", label: "players" },
    { value: "45", label: "seasons" },
    { value: "8", label: "metrics" },
  ];
  return (
    <section className="cv-auto relative px-5 pb-20 pt-20 sm:px-12 sm:pb-28 sm:pt-28">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <div className="label-mono text-dime-orange">05 · Scale</div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-black uppercase leading-[0.96] tracking-[-0.01em] text-film-cream">
            Every game.<br />
            Every season.<br />
            <span className="text-dime-orange">Every era.</span>
          </h2>
        </Reveal>
      </div>

      <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 sm:mt-16 sm:gap-4">
        {cells.map((c, i) => (
          <Reveal key={c.label} delay={120 + i * 60}>
            <div className="rounded-2xl bg-film-graphite/40 p-8 text-center sm:p-10">
              <div className="font-mono text-4xl font-medium tabular-nums text-film-cream sm:text-6xl">
                {c.value}
              </div>
              <div className="label-mono mt-3 text-film-cream/55">
                {c.label}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============================================================ 7. Inside (provenance / trust) */
function Inside() {
  return (
    <section
      id="inside"
      className="cv-auto relative scroll-mt-20 px-5 pb-20 pt-20 sm:px-12 sm:pb-28 sm:pt-28"
    >
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <div className="label-mono text-dime-orange">06 · Inside</div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-black uppercase leading-[0.96] tracking-[-0.01em] text-film-cream">
            Built by one person.<br />
            <span className="text-dime-orange">On a single server.</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-film-cream/70">
            Dime is one developer, one server, and a nightly pipeline against
            every possession of the season. Always free, no ads, no upsell —
            because there&rsquo;s no investor clock to answer to.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================ FAQ */
function Faq() {
  // TODO(ernesto): tighten these scaffold answers. Native <details>/<summary>
  // accordion — no JS, no new component.
  const faqs = [
    {
      q: "Where does the data come from?",
      a: "Official NBA play-by-play and box scores, plus historical archives going back to 1981. It refreshes nightly, and live games update on a roughly 15-second cadence.",
    },
    {
      q: "How is this free if there are no ads?",
      a: "Dime runs on a single small server and is built by one person. There's no ad tech, no tracking SDKs, and no plan to add either.",
    },
    {
      q: "What about my privacy?",
      a: "No account is required and your favorites stay on your device. Dime doesn't sell or share your data — the full policy is on the privacy page.",
    },
  ];
  return (
    <section className="cv-auto relative px-5 pb-20 pt-20 sm:px-12 sm:pb-28 sm:pt-28">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="label-mono text-center text-dime-orange">FAQ</div>
        </Reveal>
        <div className="mt-10 divide-y divide-film-hairline border-y border-film-hairline">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={80 + i * 60}>
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium text-film-cream marker:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="label-mono text-dime-orange transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-5 text-base leading-relaxed text-film-cream/70">
                  {f.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================ 8. Free forever (closing CTA) */
function FreeForever() {
  return (
    <section
      id="download"
      className="cv-auto relative scroll-mt-20 px-5 pb-24 pt-24 sm:px-12 sm:pb-32 sm:pt-32"
    >
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(3rem,7vw,6rem)] font-black uppercase leading-[0.92] tracking-[-0.01em] text-film-cream">
            Free. Forever.<br />
            <span className="text-dime-orange">No ads.</span>
          </h2>
        </Reveal>
      </div>
    </section>
  );
}

