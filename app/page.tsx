import {
  PROPRIETARY_METRICS,
  IOS_NATIVE_FEATURES,
  APP_TEASERS,
  SAMPLE_PREVIEW,
} from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { MagneticButton } from "@/components/MagneticButton";
import { LiveTicker } from "@/components/LiveTicker";
import { Typewriter } from "@/components/Typewriter";
import { PhoneDemo } from "@/components/PhoneDemo";
import { RelativeTime } from "@/components/RelativeTime";

// Drop these files into public/screenshots/ to swap mocks for real ones.
const NATIVE_SCREENSHOTS: Record<string, string | undefined> = {
  "Lock Screen live scores": undefined,
  "Home Screen widgets": undefined,
  "Hey Siri, ask Dime": undefined,
  "Shareable charts": undefined,
};

export default function LandingPage() {
  return (
    <>
      <Nav />
      <main className="relative mx-auto max-w-7xl px-6 pb-32">
        <Hero />
        <SocialProof />
        <PreviewVoice />
        <Metrics />
        <NativeFeatures />
        <AppTeasers />
      </main>
      <FooterCTA />
      <SiteFoot />
    </>
  );
}

/* ============================================================ Nav */
function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.04] bg-black/40 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3">
        <a
          href="/"
          aria-label="Dime home"
          className="group inline-flex items-center gap-2.5 transition-opacity hover:opacity-90"
        >
          <img
            src="/brand/dime-symbol-180.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9"
            decoding="async"
          />
          <img
            src="/brand/dime-wordmark-dark.png"
            alt="Dime"
            width={88}
            height={30}
            className="h-6 w-auto"
            decoding="async"
          />
        </a>
        <div className="flex items-center gap-7">
          <div className="hidden items-center gap-7 text-sm text-white/60 md:flex">
            <a className="transition-colors hover:text-white" href="#metrics">
              Metrics
            </a>
            <a className="transition-colors hover:text-white" href="#native">
              Why iOS
            </a>
            <a className="transition-colors hover:text-white" href="#app">
              Inside the app
            </a>
          </div>
          <a
            href="#cta"
            className="inline-flex items-center rounded-full bg-dime-orange px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(232,89,60,0.45)] transition-all hover:brightness-110"
          >
            Get Dime
          </a>
        </div>
      </nav>
    </header>
  );
}

/* ============================================================ Hero */
function Hero() {
  return (
    <section className="relative grid items-center gap-14 pt-16 sm:pt-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pt-28">
      <div className="relative z-10">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-dime-orange/30 bg-dime-orange/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-dime-orange">
            <span className="live-dot" />
            Free · iOS 17+ · No ads, no paywall
          </span>
        </Reveal>

        <Reveal delay={140}>
          <h1 className="mt-8 text-balance text-[clamp(2.25rem,5.8vw,4.5rem)] font-bold leading-[1.02] tracking-tight">
            NBA analytics that actually{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-br from-dime-orange via-amber-400 to-dime-orange bg-[length:200%_100%] bg-clip-text text-transparent [animation:shimmer_4s_linear_infinite]">
                says
              </span>
              <span className="absolute inset-x-0 bottom-1 -z-0 h-[0.3em] bg-dime-orange/25 blur-md" />
            </span>{" "}
            something.
          </h1>
        </Reveal>

        <Reveal delay={220}>
          <p className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-white/70">
            Seven proprietary metrics nobody else computes. Pregame previews on
            every game. Live scores on the Lock Screen. Built for fans who
            watch every closeout possession.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <MagneticButton
              href="#cta"
              ariaLabel="Download Dime on the App Store"
            >
              <AppStoreIcon />
              <span className="flex flex-col items-start leading-tight">
                <span className="text-[10px] font-normal text-black/60">
                  Download on the
                </span>
                <span className="text-lg font-semibold">App Store</span>
              </span>
            </MagneticButton>
            <div className="flex items-center gap-2 text-sm text-white/50">
              <span className="live-dot" />
              <span>TestFlight open · public release soon</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={380}>
          <div className="mt-12 grid max-w-md grid-cols-3 gap-6">
            <Stat label="Proprietary metrics" value={7} />
            <Stat label="Teams tracked" value={30} />
            <Stat label="Live-poll cadence" value={30} suffix="s" />
          </div>
        </Reveal>
      </div>

      <Reveal delay={200} className="relative z-10">
        <PhoneDemo />
      </Reveal>
    </section>
  );
}

function Stat({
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
      <p className="text-3xl font-bold tabular-nums text-white">
        <LiveTicker value={value} suffix={suffix} />
      </p>
      <p className="mt-1 text-[11px] uppercase tracking-wider text-white/40">
        {label}
      </p>
    </div>
  );
}

/* ============================================================ Social proof */
function SocialProof() {
  const lines = [
    "Hex shot charts · 23 zones",
    "Monte Carlo · 10,000 paths",
    "Live Activities · 30s push",
    "Previews · every game",
    "Radar profiles · 6 axes",
    "Win probability · live",
  ];
  return (
    <section className="mt-24 sm:mt-28">
      <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="marquee-track">
          {[...lines, ...lines].map((l, i) => (
            <span
              key={i}
              className="mx-10 inline-flex items-center gap-3 whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-white/45"
            >
              <BrandMark size={16} />
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================ Preview voice */
function PreviewVoice() {
  return (
    <section className="cv-auto relative mt-32">
      <Reveal>
        <SectionHeader
          eyebrow="Every game, every night"
          title="Context the box score misses."
          subtitle="Every game on the slate gets a pregame read, a live update, and a recap. Written fresh before tipoff with the matchup context that actually matters."
        />
      </Reveal>

      <Reveal delay={120}>
        <figure className="relative mx-auto mt-14 max-w-3xl">
          <CornerAccent className="left-0 top-0" />
          <CornerAccent className="right-0 top-0 rotate-90" />
          <CornerAccent className="bottom-0 left-0 -rotate-90" />
          <CornerAccent className="bottom-0 right-0 rotate-180" />

          <div className="glass-strong relative overflow-hidden rounded-3xl p-10 sm:p-14">
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-dime-orange">
                <span className="inline-flex items-center gap-2">
                  <span className="live-dot" />
                  {SAMPLE_PREVIEW.matchup}
                </span>
              </p>
              <blockquote className="mt-6 text-balance text-2xl leading-snug text-white sm:text-3xl">
                <Typewriter text={SAMPLE_PREVIEW.body} speed={18} />
              </blockquote>
              <figcaption className="mt-8 flex items-center justify-between border-t border-white/5 pt-6">
                <span className="inline-flex items-center gap-2 text-xs text-white/50">
                  <BrandMark size={14} />
                  Sample from inside the app
                </span>
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-white/35">
                  <span className="live-dot" />
                  Generated <RelativeTime prefix="" />
                </span>
              </figcaption>
            </div>
          </div>
        </figure>
      </Reveal>
    </section>
  );
}

function CornerAccent({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 18 18"
      className={`absolute ${className}`}
    >
      <path d="M0 0 L18 0 M0 0 L0 18" stroke="#E8593C" strokeWidth="1.5" />
    </svg>
  );
}

/* ============================================================ Metrics */
function Metrics() {
  const demos: Record<string, { fill: number; color: string; readout: string }> =
    {
      gravity: { fill: 0.78, color: "#E8593C", readout: "78 · elite" },
      clutch: { fill: 0.72, color: "#1D9E75", readout: "+6.2 · pressure up" },
      load: { fill: 0.61, color: "#E8593C", readout: "61 · warning" },
      shot_quality: {
        fill: 0.66,
        color: "#1D9E75",
        readout: "+1.6 · overperforming",
      },
      creation: { fill: 0.82, color: "#C68642", readout: "82 · primary" },
      defense: { fill: 0.7, color: "#1D9E75", readout: "+2.1 · rim shrinks" },
      aging: { fill: 0.55, color: "#888780", readout: "+0.3 · holding up" },
    };

  return (
    <section id="metrics" className="cv-auto mt-32 scroll-mt-24">
      <Reveal>
        <SectionHeader
          eyebrow="The moat"
          title="Seven metrics nobody else computes."
          subtitle="Every metric has a plain-English explanation built in. Tap any badge in the app to see exactly how the number is derived from the raw data."
        />
      </Reveal>

      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PROPRIETARY_METRICS.map((m, i) => {
          const d = demos[m.key];
          return (
            <Reveal as="li" key={m.key} delay={i * 40}>
              <TiltCard className="group h-full rounded-2xl">
                <div className="glass relative h-full overflow-hidden rounded-2xl p-6 transition-colors duration-300 group-hover:border-dime-orange/30">
                  <div className="relative">
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-dime-orange">
                        {m.range}
                      </span>
                      <span className="font-mono text-[10px] text-white/25">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-semibold tracking-tight">
                      {m.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">
                      {m.description}
                    </p>

                    <div className="mt-6">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                        <div
                          className="h-full rounded-full transition-all duration-[900ms] ease-out group-hover:brightness-125"
                          style={{
                            width: `${Math.round(d.fill * 100)}%`,
                            background: `linear-gradient(90deg, ${d.color}, ${d.color}aa)`,
                            boxShadow: `0 0 12px ${d.color}55`,
                          }}
                        />
                      </div>
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-white/40">
                        Sample · {d.readout}
                      </p>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          );
        })}

        <Reveal as="li" delay={PROPRIETARY_METRICS.length * 40}>
          <div className="relative flex h-full min-h-[260px] flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-white/10 bg-white/[0.01] p-6 text-center">
            <img
              src="/brand/dime-symbol-180.png"
              alt=""
              width={72}
              height={72}
              className="h-16 w-16 drop-shadow-[0_0_32px_rgba(232,89,60,0.4)]"
              decoding="async"
              loading="lazy"
            />
            <p className="text-sm text-white/60">
              Plus the composites built on top of these: projection cones,
              archetype clusters, matchup edge.
            </p>
          </div>
        </Reveal>
      </ul>
    </section>
  );
}

/* ============================================================ Native */
function NativeFeatures() {
  const mocks = [
    <LockScreenVisual key="lock" />,
    <WidgetVisual key="widget" />,
    <SiriVisual key="siri" />,
    <ShareVisual key="share" />,
  ];

  return (
    <section id="native" className="cv-auto mt-32 scroll-mt-24">
      <Reveal>
        <SectionHeader
          eyebrow="Why iOS"
          title="Things a web app physically can't do."
          subtitle="Dime uses the surfaces the OS gives you. That is why it is a native iOS app, not a website wearing a shell."
        />
      </Reveal>

      <ul className="mt-14 grid gap-5 sm:grid-cols-2">
        {IOS_NATIVE_FEATURES.map((f, i) => {
          const shot = NATIVE_SCREENSHOTS[f.title];
          return (
            <Reveal as="li" key={f.title} delay={i * 60}>
              <TiltCard className="group h-full rounded-2xl" max={5}>
                <div className="glass relative h-full overflow-hidden rounded-2xl p-6">
                  <div className="mb-6 flex h-44 items-center justify-center overflow-hidden">
                    {shot ? (
                      <img
                        src={shot}
                        alt={f.title}
                        loading="lazy"
                        decoding="async"
                        className="max-h-full object-contain"
                      />
                    ) : (
                      mocks[i]
                    )}
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {f.description}
                  </p>
                </div>
              </TiltCard>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

function LockScreenVisual() {
  return (
    <div className="relative h-full w-48 rounded-2xl bg-gradient-to-br from-neutral-800 to-neutral-950 p-2 ring-1 ring-white/10">
      <div className="mt-1 text-center text-[10px] text-white/50">
        9:41 · Tue 23
      </div>
      <div className="mt-2 flex items-center gap-2 rounded-lg bg-black/60 p-2">
        <div className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-md bg-black ring-1 ring-dime-orange/40">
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
        <div className="flex-1">
          <div className="flex items-center justify-between text-[10px] font-semibold text-white">
            <span>NYK 98 · ATL 102</span>
            <span className="text-red-400">LIVE</span>
          </div>
          <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-dime-orange"
              style={{
                width: "62%",
                animation: "fade-in 1s var(--ease-out-expo) both",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function WidgetVisual() {
  return (
    <div className="relative grid w-44 grid-cols-2 gap-2">
      <div className="aspect-square rounded-xl bg-gradient-to-br from-neutral-800 to-neutral-950 p-2 ring-1 ring-white/10">
        <div className="flex items-center gap-1">
          <img
            src="/brand/dime-symbol-64.png"
            alt=""
            width={10}
            height={10}
            className="h-2.5 w-2.5"
            decoding="async"
          />
          <p className="text-[8px] uppercase tracking-widest text-dime-orange">
            Stat
          </p>
        </div>
        <p className="mt-1 text-2xl font-bold leading-none text-white">63</p>
        <p className="mt-1 text-[8px] text-white/60">SGA PPG · L5</p>
      </div>
      <div className="aspect-square rounded-xl bg-gradient-to-br from-neutral-800 to-neutral-950 p-2 ring-1 ring-white/10">
        <div className="flex items-center gap-1">
          <img
            src="/brand/dime-symbol-64.png"
            alt=""
            width={10}
            height={10}
            className="h-2.5 w-2.5"
            decoding="async"
          />
          <p className="text-[8px] uppercase tracking-widest text-dime-orange">
            Top 3
          </p>
        </div>
        <ul className="mt-1 space-y-0.5 text-[9px] text-white">
          <li className="flex justify-between">
            <span>1 JOK</span>
            <span className="tabular-nums">31.2</span>
          </li>
          <li className="flex justify-between">
            <span>2 SGA</span>
            <span className="tabular-nums">30.8</span>
          </li>
          <li className="flex justify-between">
            <span>3 LUK</span>
            <span className="tabular-nums">29.4</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function SiriVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div
        className="relative h-20 w-20 rounded-full bg-gradient-to-br from-dime-orange via-fuchsia-500 to-purple-600"
        style={{ animation: "float-slow 4s ease-in-out infinite" }}
      />
      <div className="absolute flex flex-col items-center text-center">
        <p className="font-mono text-[9px] uppercase tracking-widest text-white/60">
          Hey Siri
        </p>
        <p className="mt-1 text-xs font-semibold text-white">"Curry stats"</p>
      </div>
    </div>
  );
}

function ShareVisual() {
  return (
    <div className="relative flex h-full w-48 items-end justify-center">
      <div className="relative w-full rounded-2xl bg-gradient-to-br from-neutral-800 to-neutral-950 p-2 ring-1 ring-white/10">
        <div className="flex gap-2">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-dime-orange/20 ring-1 ring-dime-orange/40">
            <img
              src="/brand/dime-symbol-64.png"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7"
              decoding="async"
            />
          </div>
          <div className="flex-1 space-y-1">
            <div className="h-1.5 w-full rounded-full bg-white/10" />
            <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
            <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
          </div>
        </div>
        <div className="mt-2 flex gap-1.5">
          {["iMessage", "X", "IG", "Save"].map((l, i) => (
            <div
              key={l}
              className="flex-1 rounded-md bg-white/5 py-1 text-center text-[8px] text-white/60"
              style={{
                animation: `ticker-in 400ms var(--ease-out-expo) ${
                  i * 120
                }ms both`,
              }}
            >
              {l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================ Teasers */
function AppTeasers() {
  const rowA = APP_TEASERS.slice(0, 3);
  const rowB = APP_TEASERS.slice(3);

  return (
    <section id="app" className="cv-auto mt-32 scroll-mt-24">
      <Reveal>
        <SectionHeader
          eyebrow="What the app does that this page does not"
          title="The full picture lives on your phone."
          subtitle="This site surfaces the premise. Everything below runs inside the app against live NBA data."
        />
      </Reveal>

      <div className="mt-14 space-y-5 [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
        <TeaserMarquee items={[...rowA, ...rowA, ...rowA]} direction="left" />
        <TeaserMarquee items={[...rowB, ...rowB, ...rowB]} direction="right" />
      </div>

      <p className="mt-10 flex items-center justify-center gap-2 text-sm text-white/45">
        Download
        <img
          src="/brand/dime-wordmark-dark.png"
          alt="Dime"
          width={60}
          height={22}
          className="inline-block h-5 w-auto opacity-80"
          decoding="async"
          loading="lazy"
        />
        to use all of it.
      </p>
    </section>
  );
}

function TeaserMarquee({
  items,
  direction,
}: {
  items: { title: string; description: string }[];
  direction: "left" | "right";
}) {
  return (
    <div className="marquee overflow-hidden">
      <div
        className="marquee-track gap-5"
        style={
          direction === "right" ? { animationDirection: "reverse" } : undefined
        }
      >
        {items.map((t, i) => (
          <div
            key={`${t.title}-${i}`}
            className="glass group relative w-[340px] flex-shrink-0 rounded-2xl p-5 transition-colors duration-300 hover:border-dime-orange/30"
          >
            <div className="flex items-start justify-between">
              <h4 className="text-base font-semibold text-white">{t.title}</h4>
              <span className="text-dime-orange opacity-0 transition-opacity group-hover:opacity-100">
                →
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              {t.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================ Footer CTA */
function FooterCTA() {
  return (
    <footer
      id="cta"
      className="relative mx-auto mt-32 max-w-7xl overflow-hidden px-6"
    >
      <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent px-8 py-24 text-center sm:px-16 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-dime-orange/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 bottom-0 h-96 w-96 rounded-full bg-purple-600/15 blur-3xl"
        />


        <div className="relative z-10">
          <Reveal>
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-dime-orange">
              <span className="live-dot" />
              For the fan who watches every closeout possession
            </p>
          </Reveal>
          <Reveal delay={160}>
            <h2 className="mx-auto mt-6 max-w-3xl text-balance text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.05] tracking-tight">
              Download the app every serious NBA fan wishes already existed.
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <MagneticButton
                href="#"
                ariaLabel="Download Dime on the App Store"
              >
                <AppStoreIcon />
                <span className="flex flex-col items-start leading-tight">
                  <span className="text-[10px] font-normal text-black/60">
                    Download on the
                  </span>
                  <span className="text-lg font-semibold">App Store</span>
                </span>
              </MagneticButton>
              <p className="flex items-center gap-2 text-sm text-white/50">
                <span className="live-dot" />
                Coming soon · TestFlight now
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================ Site foot */
function SiteFoot() {
  return (
    <section className="relative mt-24 pb-20 pt-14">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-3">
          <img
            src="/brand/dime-symbol-180.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8"
            decoding="async"
            loading="lazy"
          />
          <img
            src="/brand/dime-wordmark-dark.png"
            alt="Dime"
            width={72}
            height={24}
            className="h-5 w-auto opacity-80"
            decoding="async"
            loading="lazy"
          />
          <span className="ml-4 text-xs text-white/35">
            Built on No Sleep · © {new Date().getFullYear()}
          </span>
        </div>
        <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.2em] text-white/35">
          <a href="#metrics" className="transition-colors hover:text-white/70">
            Metrics
          </a>
          <a href="#native" className="transition-colors hover:text-white/70">
            Why iOS
          </a>
          <a href="#app" className="transition-colors hover:text-white/70">
            Inside
          </a>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ Bits */
function BrandMark({
  size = 14,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <img
      src="/brand/dime-symbol-64.png"
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`inline-block align-[-0.15em] ${className}`}
      decoding="async"
      loading="lazy"
    />
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="relative text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-dime-orange">
        <span className="h-1 w-1 rounded-full bg-dime-orange" />
        {eyebrow}
      </span>
      <h2 className="mt-5 text-balance text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.05] tracking-tight">
        {title}
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-balance text-base leading-relaxed text-white/60">
        {subtitle}
      </p>
    </div>
  );
}

function AppStoreIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.05 20.28c-.98.95-2.05.88-3.08.41-1.09-.47-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.41C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.50-3.74 4.25z" />
    </svg>
  );
}
