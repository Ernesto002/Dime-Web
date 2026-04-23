import { PROPRIETARY_METRICS, IOS_NATIVE_FEATURES } from "@/lib/content";

export default function LandingPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 pb-24 pt-16 sm:pt-24">
      <Hero />
      <Metrics />
      <NativeFeatures />
      <FooterCTA />
    </main>
  );
}

function Hero() {
  return (
    <section className="text-center">
      <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-dime-orange">
        iOS · Free · No ads
      </p>
      <h1 className="mx-auto max-w-3xl text-balance text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
        NBA analytics for fans who actually watch the games.
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-white/70">
        Seven proprietary metrics you won&apos;t find in any other free app. Lock
        Screen live scores. Shareable charts for Twitter. Built in SwiftUI for
        iOS 17+, because the NBA app deserves to be native.
      </p>

      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <a
          href="#"
          aria-label="Download Dime on the App Store"
          className="inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3 text-base font-semibold text-black transition hover:bg-white/90"
        >
          <AppStoreIcon />
          <span className="flex flex-col items-start leading-tight">
            <span className="text-xs font-normal text-black/60">
              Download on the
            </span>
            <span className="text-lg font-semibold">App Store</span>
          </span>
        </a>
        <p className="text-sm text-white/50">Coming soon · TestFlight now</p>
      </div>
    </section>
  );
}

function Metrics() {
  return (
    <section className="mt-32">
      <SectionHeader
        eyebrow="The moat"
        title="Seven metrics nobody else has"
        subtitle="Every stat has a plain-English explanation. Tap any badge in the app to see exactly how it's computed."
      />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROPRIETARY_METRICS.map((m) => (
          <li
            key={m.key}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-dime-orange/40 hover:bg-white/[0.04]"
          >
            <p className="text-xs font-mono uppercase tracking-wider text-dime-orange">
              {m.range}
            </p>
            <h3 className="mt-1 text-xl font-semibold">{m.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              {m.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function NativeFeatures() {
  return (
    <section className="mt-32">
      <SectionHeader
        eyebrow="Why native matters"
        title="Things a web app physically can't do"
        subtitle="Dime uses every iOS surface the OS gives you. That's why it's an iOS app — not a website wearing a shell."
      />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2">
        {IOS_NATIVE_FEATURES.map((f) => (
          <li
            key={f.title}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-6"
          >
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              {f.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function FooterCTA() {
  return (
    <footer className="mt-32 border-t border-white/10 pt-12 text-center">
      <p className="mx-auto max-w-xl text-balance text-2xl font-semibold">
        Built for the fan who watches every game and reads every Zach Lowe column.
      </p>
      <p className="mt-6 text-sm text-white/50">
        Dime · Built by Ernesto Ramirez · © {new Date().getFullYear()}
      </p>
    </footer>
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
    <div className="text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-dime-orange">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-balance text-base text-white/60">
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
