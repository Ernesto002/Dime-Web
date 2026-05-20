import { PROPRIETARY_METRICS } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { Rule } from "@/components/Rule";
import { SiteFoot } from "@/components/SiteFoot";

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
      className="sticky top-0 z-50 border-b border-film-hairline bg-film-ink/70"
      style={{ backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between gap-10 px-8 py-4 sm:px-12">
        <a href="/" aria-label="Dime" className="inline-flex">
          <img
            src="/brand/dime-lockup-dark-transparent.png"
            alt="Dime"
            className="h-8 w-auto"
            decoding="async"
          />
        </a>
        <AppStoreBadge size="sm" />
      </nav>
    </header>
  );
}

/* ============================================================ 1. Hero */
function Hero() {
  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden border-b border-film-hairline px-8 sm:px-12">
      {/* Outline symbol bleeds top-right — structural */}
      <img
        src="/brand/dime-symbol.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[760px] w-[760px] max-w-none select-none opacity-[0.06]"
        decoding="async"
      />

      <div className="relative z-10 grid min-h-[88vh] gap-12 pt-20 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16">
        {/* Left: copy + CTAs */}
        <div className="flex flex-col justify-center pb-16 pt-4 sm:pb-20">
          <Reveal>
            <div className="flex items-center gap-2">
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-dime-orange opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-dime-orange" />
              </span>
              <span className="label-mono text-film-cream/65">
                In TestFlight now · iOS 17+ · free, forever
              </span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-8 font-display text-[clamp(3.5rem,10vw,9rem)] font-black uppercase leading-[0.86] tracking-[-0.01em] text-film-cream">
              Dime is the<br />
              film room.<br />
              <span className="text-dime-orange">Free.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-8 max-w-xl text-balance font-sans text-lg leading-relaxed text-film-cream/70">
              The stats your group chat keeps arguing about, finally in one
              place. Free, no ads, forever.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <AppStoreBadge />
              <a
                href="#demo"
                className="label-mono inline-flex items-center gap-3 rounded-full border border-film-hairline px-5 py-3 text-film-cream/75 transition hover:border-film-cream/30 hover:text-film-cream"
              >
                Watch the 60-second demo
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right: iPhone frame with screenshot */}
        <div className="relative hidden h-full items-center justify-center lg:flex">
          <PhoneFrame>
            <img
              src="/screenshots/playerdetail-v2.png"
              alt="Player detail in the Dime app"
              className="h-full w-full object-cover object-top"
              decoding="async"
              loading="lazy"
            />
          </PhoneFrame>
        </div>
      </div>
    </section>
  );
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative aspect-[9/19.5] w-[320px] overflow-hidden rounded-[44px] border border-film-cream/20 bg-film-ink shadow-2xl"
      style={{ transform: "scale(0.96)" }}
    >
      <div className="absolute left-1/2 top-2 z-20 h-6 w-32 -translate-x-1/2 rounded-full bg-black" />
      <div className="absolute inset-[6px] overflow-hidden rounded-[38px] bg-film-ink">
        {children}
      </div>
    </div>
  );
}

/* ============================================================ 2. Explains the why */
function ExplainsTheWhy() {
  const heroMetric = PROPRIETARY_METRICS[0]; // Gravity
  const smallMetrics = PROPRIETARY_METRICS.slice(1, 7);

  return (
    <section className="cv-auto relative border-b border-film-hairline px-8 pb-28 pt-28 sm:px-12">
      <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-24">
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
    <section className="cv-auto relative border-b border-film-hairline px-8 pb-28 pt-28 sm:px-12">
      <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-24">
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
    <section className="cv-auto relative border-b border-film-hairline px-8 pb-28 pt-28 sm:px-12">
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
            you can see where they agree, where they disagree, and where the
            edge lives.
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
      className="cv-auto relative border-b border-film-hairline px-8 pb-28 pt-28 sm:px-12"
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
    <section className="cv-auto relative border-b border-film-hairline px-8 pb-28 pt-28 sm:px-12">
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

      <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-px bg-film-hairline">
        {cells.map((c, i) => (
          <Reveal key={c.label} delay={120 + i * 60}>
            <div className="bg-film-ink p-10 text-center">
              <div className="font-mono text-5xl font-medium tabular-nums text-film-cream sm:text-6xl">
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

/* ============================================================ 7. Free forever */
function FreeForever() {
  return (
    <section
      id="download"
      className="cv-auto relative border-b border-film-hairline px-8 pb-32 pt-32 sm:px-12"
    >
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(3rem,7vw,6rem)] font-black uppercase leading-[0.92] tracking-[-0.01em] text-film-cream">
            Free. Forever.<br />
            <span className="text-dime-orange">No ads.</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-film-cream/70">
            Built by one person on a single server. Always free, no ads, no
            upsell.
          </p>
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-10 flex justify-center">
            <AppStoreBadge />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================ Shared */
function AppStoreBadge({ size = "md" }: { size?: "sm" | "md" }) {
  const sm = size === "sm";
  return (
    <a
      href="https://testflight.apple.com/"
      className={`label-mono inline-flex items-center gap-3 rounded-full bg-film-cream text-film-ink transition hover:bg-film-cream/90 ${
        sm ? "px-4 py-2" : "px-6 py-3.5"
      }`}
    >
      <AppStoreGlyph size={sm ? 16 : 20} />
      <span className={sm ? "text-[10px]" : ""}>
        {sm ? "Get on TestFlight" : "Get Dime on iOS"}
      </span>
    </a>
  );
}

function AppStoreGlyph({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M17.05 12.04c-.03-3.13 2.55-4.63 2.67-4.71-1.45-2.12-3.71-2.41-4.51-2.44-1.92-.19-3.74 1.13-4.71 1.13-.98 0-2.47-1.11-4.07-1.08-2.09.03-4.03 1.22-5.11 3.1-2.18 3.78-.56 9.36 1.57 12.42 1.04 1.5 2.27 3.18 3.87 3.12 1.56-.06 2.15-1.01 4.04-1.01 1.88 0 2.42 1.01 4.05.98 1.67-.03 2.73-1.51 3.75-3.02 1.18-1.74 1.67-3.44 1.69-3.53-.04-.02-3.23-1.24-3.26-4.96zM13.96 3.51c.85-1.05 1.43-2.51 1.27-3.97-1.23.05-2.74.82-3.62 1.86-.79.93-1.49 2.41-1.3 3.84 1.38.1 2.78-.7 3.65-1.73z" />
    </svg>
  );
}
