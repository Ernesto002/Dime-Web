import {
  PROPRIETARY_METRICS,
  IOS_NATIVE_FEATURES,
  APP_TEASERS,
  SAMPLE_PREVIEW,
} from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { Rule } from "@/components/Rule";
import { HeroHex } from "@/components/HeroHex";
import { RotatingReadout } from "@/components/RotatingReadout";
import { LiveTicker } from "@/components/LiveTicker";

export default function LandingPage() {
  return (
    <>
      <Nav />
      <main className="relative">
        <Hero />
        <PreviewVoice />
        <Metrics />
        <NativeFeatures />
        <AppTeasers />
      </main>
      <CtaSection />
      <SiteFoot />
    </>
  );
}

/* ============================================================ Nav */
function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-film-hairline bg-film-ink/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1400px] items-center justify-center gap-10 px-8 py-5 sm:px-12">
        <NavLink href="#metrics">Metrics</NavLink>
        <NavLink href="#ios">Why iOS</NavLink>
        <NavLink href="#inside">Inside the app</NavLink>
        <a
          href="#download"
          className="label-mono text-dime-orange transition-opacity hover:opacity-75"
        >
          ↓ Get Dime
        </a>
      </nav>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="label-mono text-film-cream/60 transition-colors hover:text-film-cream"
    >
      {children}
    </a>
  );
}

/* ============================================================ Hero */
function Hero() {
  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden border-b border-film-hairline px-8 sm:px-12">
      {/* Hex chart — full-bleed texture */}
      <div className="pointer-events-none absolute inset-0 opacity-55">
        <HeroHex />
      </div>

      {/* Dark gradient pull for headline legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-film-ink via-film-ink/60 to-transparent"
      />

      {/* The symbol — outline-only, bleeds top-right, structural not decorative */}
      <img
        src="/brand/dime-symbol.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[760px] w-[760px] max-w-none select-none opacity-[0.07]"
        decoding="async"
      />

      {/* Top meta strip */}
      <div className="relative z-10 flex items-center justify-between pt-10">
        <span className="label-mono inline-flex items-center gap-3 text-film-cream/70">
          <span className="live-dot" />
          Season 2025–26
        </span>
        <span className="label-mono hidden text-film-cream/45 md:inline">
          dimestats.app
        </span>
      </div>

      {/* Headline — bottom-left anchor */}
      <div className="relative z-10 flex min-h-[72vh] flex-col justify-end pb-16 pt-28 sm:pb-20">
        <h1 className="font-display text-[clamp(4rem,12vw,11rem)] font-black uppercase leading-[0.88] tracking-[-0.01em] text-film-cream">
          The app<br />
          that watches<br />
          <span className="text-dime-orange">with you</span>
        </h1>

        <p className="mt-8 max-w-xl text-balance font-sans text-base leading-relaxed text-film-cream/70">
          Seven proprietary metrics nobody else computes. Pregame previews on
          every game. Live scores on the Lock Screen. Built for the fan who
          watches every closeout possession.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href="#download"
            className="label-mono inline-flex items-center gap-3 text-dime-orange transition-opacity hover:opacity-75"
          >
            Get Dime <span aria-hidden="true">→</span>
          </a>
          <span className="label-mono text-film-cream/55">
            Free on iOS · TestFlight now
          </span>
        </div>
      </div>

      {/* Bottom-right rotating readout */}
      <div className="absolute bottom-10 right-8 z-10 hidden md:block sm:right-12">
        <RotatingReadout />
      </div>
    </section>
  );
}

/* ============================================================ Preview voice */
function PreviewVoice() {
  return (
    <section className="cv-auto relative border-b border-film-hairline px-8 pb-28 pt-28 sm:px-12">
      <Reveal>
        <div className="label-mono text-dime-orange">01 · Voice</div>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,7vw,5.5rem)] font-black uppercase leading-[0.95] tracking-[-0.01em] text-film-cream">
          Context the<br />
          box score misses.
        </h2>
      </Reveal>
      <Reveal delay={140}>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-film-cream/65">
          Every game on the slate gets a pregame read, a live update, and a
          recap. Written fresh before tipoff with the matchup context that
          actually matters.
        </p>
      </Reveal>

      <Reveal delay={220}>
        <div className="mt-16 max-w-4xl pr-8">
          <div className="label-mono flex items-center gap-3 text-dime-orange">
            <span className="live-dot" />
            {SAMPLE_PREVIEW.matchup}
          </div>
          <blockquote className="mt-6 font-display text-[clamp(1.75rem,3.8vw,3rem)] font-bold uppercase leading-[1.05] tracking-[-0.005em] text-film-cream">
            &ldquo;{SAMPLE_PREVIEW.body}&rdquo;
          </blockquote>
          <div className="mt-8 flex items-center justify-between border-t border-film-hairline pt-4">
            <span className="label-mono text-film-cream/45">
              Sample · Generated pregame · Hourly refresh
            </span>
            <span className="label-mono text-film-cream/45">Apr 23, 2026</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ============================================================ Metrics */
function Metrics() {
  const demos: Record<string, { value: string; tag: string; positive: boolean }> = {
    gravity: { value: "78", tag: "ELITE", positive: true },
    clutch: { value: "+6.2", tag: "PRESSURE UP", positive: true },
    load: { value: "61", tag: "WARNING", positive: false },
    shot_quality: { value: "+1.6", tag: "OVERPERFORMING", positive: true },
    creation: { value: "82", tag: "PRIMARY", positive: true },
    defense: { value: "+2.1", tag: "RIM SHRINKS", positive: true },
    aging: { value: "+0.3", tag: "HOLDING UP", positive: true },
  };

  return (
    <section
      id="metrics"
      className="cv-auto relative scroll-mt-24 border-b border-film-hairline px-8 pb-28 pt-28 sm:px-12"
    >
      {/* Vertical chapter marker */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-28 hidden select-none font-display text-[120px] font-black uppercase leading-none tracking-tight text-film-hairline md:block"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        Metrics
      </div>

      <Reveal>
        <div className="label-mono text-dime-orange">02 · The moat</div>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-6 max-w-5xl font-display text-[clamp(2.5rem,7vw,5.5rem)] font-black uppercase leading-[0.95] tracking-[-0.01em] text-film-cream">
          Seven metrics<br />
          nobody else computes.
        </h2>
      </Reveal>
      <Reveal delay={140}>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-film-cream/65">
          Every metric has a plain-English explanation built in. Tap any badge
          in the app to see exactly how the number is derived from raw data.
        </p>
      </Reveal>

      <div className="mt-16">
        <Rule strong />
        <ul>
          {PROPRIETARY_METRICS.map((m, i) => {
            const d = demos[m.key];
            const tone = d.positive ? "text-stat-positive" : "text-stat-negative";
            return (
              <li key={m.key}>
                <Reveal delay={i * 30}>
                  <div className="grid grid-cols-[56px_1fr] items-baseline gap-x-6 py-8 md:grid-cols-[80px_1.2fr_1fr_180px]">
                    <span className="font-mono text-3xl font-medium text-dime-orange md:text-4xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold uppercase leading-[1] tracking-tight text-film-cream">
                        {m.name}
                      </h3>
                      <p className="label-mono mt-3 text-film-cream/45">
                        Range · {m.range}
                      </p>
                    </div>
                    <p className="col-span-2 mt-4 max-w-xl text-sm leading-relaxed text-film-cream/65 md:col-span-1 md:col-start-3 md:mt-0">
                      {m.description}
                    </p>
                    <div className="col-span-2 mt-5 flex items-baseline gap-3 md:col-span-1 md:col-start-4 md:mt-0 md:justify-end">
                      <span
                        className={`font-mono text-3xl font-medium tabular-nums ${tone}`}
                      >
                        {d.value}
                      </span>
                      <span className={`label-mono ${tone}`}>{d.tag}</span>
                    </div>
                  </div>
                </Reveal>
                <Rule />
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-16 max-w-3xl">
        <p className="text-sm leading-relaxed text-film-cream/55">
          Plus the composites built on top of these: projection cones, archetype
          clusters, matchup edge. Computed nightly against every possession in
          the 2025–26 season.
        </p>
      </div>
    </section>
  );
}

/* ============================================================ Why iOS */
function NativeFeatures() {
  return (
    <section
      id="ios"
      className="cv-auto relative scroll-mt-24 border-b border-film-hairline px-8 pb-28 pt-28 sm:px-12"
    >
      <Reveal>
        <div className="label-mono text-dime-orange">03 · Why iOS</div>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-6 max-w-5xl font-display text-[clamp(2.5rem,7vw,5.5rem)] font-black uppercase leading-[0.95] tracking-[-0.01em] text-film-cream">
          Things a web app<br />
          physically can&apos;t do.
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-12">
        {/* Left — Dynamic Island mock */}
        <Reveal delay={120}>
          <div className="relative">
            <div className="label-mono text-film-cream/45">
              LOCK SCREEN · LIVE ACTIVITY
            </div>
            <div className="mt-8 flex justify-center pt-8">
              <DynamicIslandMock />
            </div>
            <p className="mx-auto mt-12 max-w-sm text-center text-sm leading-relaxed text-film-cream/65">
              Score, quarter, clock, and win probability on the Lock Screen and
              Dynamic Island the entire game. Updates every 30 seconds via push.
            </p>
          </div>
        </Reveal>

        {/* Right — numbered capabilities */}
        <div className="mt-16 md:mt-24">
          {IOS_NATIVE_FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <div className="py-6">
                <div className="flex items-baseline gap-5">
                  <span className="font-mono text-xl text-dime-orange">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-film-cream md:text-3xl">
                    {f.title}
                  </h3>
                </div>
                <p className="mt-3 pl-10 text-sm leading-relaxed text-film-cream/65">
                  {f.description}
                </p>
              </div>
              <Rule />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function DynamicIslandMock() {
  return (
    <div
      className="relative flex items-center gap-4 rounded-full bg-black px-6 py-3 ring-1 ring-film-hairline"
      style={{ minWidth: 300 }}
    >
      <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-black ring-1 ring-dime-orange/40">
        <img
          src="/brand/dime-symbol-64.png"
          alt=""
          width={22}
          height={22}
          className="h-[22px] w-[22px]"
          decoding="async"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[13px] font-semibold tabular-nums text-film-cream">
            NYK 98 &middot; ATL 102
          </span>
          <span className="label-mono text-dime-orange">
            <span className="live-dot mr-1.5 inline-block align-middle" />
            LIVE
          </span>
        </div>
        <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-film-hairline">
          <div
            className="absolute inset-y-0 left-0 bg-dime-orange"
            style={{ width: "62%" }}
          />
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-film-cream/55">
          <span>Q4 · 2:48</span>
          <span>WIN % 62</span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================ Inside the app */
function AppTeasers() {
  // 2x2 asymmetric editorial grid — alternating wide/narrow.
  const cells = [
    { ...APP_TEASERS[0], span: "wide" },
    { ...APP_TEASERS[1], span: "narrow" },
    { ...APP_TEASERS[2], span: "narrow" },
    { ...APP_TEASERS[3], span: "wide" },
    { ...APP_TEASERS[4], span: "wide" },
    { ...APP_TEASERS[5], span: "narrow" },
  ];

  return (
    <section
      id="inside"
      className="cv-auto relative scroll-mt-24 border-b border-film-hairline px-8 pb-28 pt-28 sm:px-12"
    >
      <Reveal>
        <div className="label-mono text-dime-orange">04 · Inside</div>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-6 max-w-5xl font-display text-[clamp(2.5rem,7vw,5.5rem)] font-black uppercase leading-[0.95] tracking-[-0.01em] text-film-cream">
          The full picture<br />
          lives on your phone.
        </h2>
      </Reveal>
      <Reveal delay={140}>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-film-cream/65">
          This site surfaces the premise. Everything below runs inside the app
          against live NBA data.
        </p>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-5">
        {cells.map((c, i) => (
          <Reveal
            key={c.title}
            delay={i * 50}
            className={
              c.span === "wide" ? "md:col-span-3" : "md:col-span-2"
            }
          >
            <div className="h-full">
              <div className="label-mono text-dime-orange">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-4 font-display text-3xl font-bold uppercase leading-[1] tracking-tight text-film-cream md:text-4xl">
                {c.title}
              </h3>
              <Rule className="mt-6" />
              <p className="mt-5 text-sm leading-relaxed text-film-cream/65">
                {c.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-20 flex items-center gap-4">
        <p className="label-mono text-film-cream/50">Every pixel</p>
        <Rule className="max-w-[120px]" />
        <p className="label-mono text-film-cream/50">runs on real data</p>
      </div>

      <div className="mt-12 grid grid-cols-3 gap-10 md:max-w-lg">
        <StatBig label="Proprietary metrics" value={7} />
        <StatBig label="Teams tracked" value={30} />
        <StatBig label="Live-poll cadence" value={30} suffix="s" />
      </div>
    </section>
  );
}

function StatBig({
  label,
  value,
  suffix = "",
}: {
  label: string;
  value: number;
  suffix?: string;
}) {
  return (
    <div>
      <p className="font-mono text-4xl font-medium tabular-nums text-film-cream">
        <LiveTicker value={value} suffix={suffix} />
      </p>
      <p className="label-mono mt-2 text-film-cream/45">{label}</p>
    </div>
  );
}

/* ============================================================ CTA */
function CtaSection() {
  return (
    <section
      id="download"
      className="relative flex min-h-[100vh] w-full items-center overflow-hidden bg-dime-orange px-8 py-24 sm:px-16"
    >
      {/* Wordmark top-left — black text on orange, transparent bg */}
      <img
        src="/brand/dime-wordmark-light.png"
        alt="Dime"
        height={28}
        className="absolute left-8 top-10 h-7 w-auto sm:left-16"
        decoding="async"
      />

      <div className="relative z-10 w-full">
        <h2 className="font-display text-[clamp(6rem,18vw,16rem)] font-black uppercase leading-[0.85] tracking-[-0.02em] text-black">
          Dime<br />
          is<br />
          free.
        </h2>
        <p className="mt-10 max-w-lg font-sans text-lg leading-relaxed text-black/80">
          No ads. No paywall. No subscription. NBA analytics for people who
          actually watch the game.
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-6">
          <a
            href="#"
            aria-label="Download Dime on the App Store"
            className="inline-flex items-center gap-3 rounded-md bg-black px-6 py-4 text-white transition-transform hover:-translate-y-0.5"
          >
            <AppStoreIcon />
            <span className="flex flex-col items-start leading-tight">
              <span className="text-[10px] font-normal opacity-70">
                Download on the
              </span>
              <span className="text-lg font-semibold">App Store</span>
            </span>
          </a>
          <span className="label-mono text-black/70">
            Coming soon · TestFlight open
          </span>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ Footer */
function SiteFoot() {
  return (
    <footer className="relative border-t border-film-hairline bg-film-ink px-8 py-10 sm:px-12">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <img
            src="/brand/dime-symbol.png"
            alt=""
            aria-hidden="true"
            width={48}
            height={48}
            className="h-12 w-12 opacity-45"
            decoding="async"
            loading="lazy"
          />
          <span className="label-mono text-film-cream/45">
            Built on No Sleep &nbsp;·&nbsp; © {new Date().getFullYear()}
          </span>
        </div>
        <nav className="flex items-center gap-8">
          <a href="#metrics" className="label-mono text-film-cream/45 transition-colors hover:text-film-cream">
            Metrics
          </a>
          <a href="#ios" className="label-mono text-film-cream/45 transition-colors hover:text-film-cream">
            Why iOS
          </a>
          <a href="#inside" className="label-mono text-film-cream/45 transition-colors hover:text-film-cream">
            Inside
          </a>
        </nav>
      </div>
    </footer>
  );
}

/* ============================================================ Bits */
function AppStoreIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.05 20.28c-.98.95-2.05.88-3.08.41-1.09-.47-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.41C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}
