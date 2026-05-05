import type { Metadata } from "next";
import { SiteFoot } from "@/components/SiteFoot";

/**
 * Support contact page. Linked from App Store Connect's required Support
 * URL field (Phase 8 readiness item 1.1) and from the site footer.
 *
 * Single-page contact + minimal FAQ. Apple's review process expects this
 * URL to load to a page where users can get help — for a no-account,
 * zero-data app, "email me directly + here are the answers to common
 * questions" satisfies that bar.
 */

export const metadata: Metadata = {
  // Bare title — layout's `title.template: "%s · Dime"` adds " · Dime"
  // automatically. Specifying "Support · Dime" here double-stamps to
  // "Support · Dime · Dime" (regression caught post-deploy 2026-05-05).
  title: "Support",
  description:
    "Get help with Dime — contact, common questions, and how to report issues.",
  alternates: { canonical: "https://dimestats.app/support" },
};

export default function SupportPage() {
  return (
    <>
      <LegalNav />
      <main className="relative bg-film-ink px-8 pb-24 pt-16 sm:px-12">
        <article className="mx-auto max-w-3xl text-film-cream">
          <div className="label-mono mb-6 text-dime-orange">Help · Support</div>
          <h1 className="font-display text-[clamp(3rem,8vw,6rem)] font-black uppercase leading-[0.9] tracking-[-0.01em]">
            Need a hand?
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-film-cream/70">
            Dime is built and supported by one person. Email gets a real
            human reply, usually within a day or two.
          </p>

          <div className="mt-12">
            <a
              href="mailto:ernesto002@icloud.com?subject=Dime%20support"
              className="label-mono inline-flex items-center gap-3 text-dime-orange transition-opacity hover:opacity-75"
            >
              ernesto002@icloud.com <span aria-hidden="true">→</span>
            </a>
          </div>

          <Section heading="Common questions">
            <FAQ q="The app shows a stat I think is wrong — how do I report it?">
              Email the player or game name, the stat that looks off, and a
              screenshot if you have one. Dime&rsquo;s metrics compute from
              public box scores nightly, so an off-looking value is usually
              either a scraper hiccup or a metric definition that&rsquo;s
              tighter than expected.
            </FAQ>

            <FAQ q="Can I get my favorites / recent searches off the app?">
              They live only on your device — uninstalling the app clears
              them. Dime doesn&rsquo;t have an export feature today; if
              that would help you, email and let me know.
            </FAQ>

            <FAQ q="Live Activities aren't updating — what can I do?">
              First check that you&rsquo;ve allowed Notifications and Live
              Activities in iOS Settings → Dime. Live Activities also
              expire after 8 hours by default; if a game runs into a long
              overtime + post-game window, the activity may have ended on
              its own. Re-tap &ldquo;Track on Lock Screen&rdquo; from the
              game detail to start a new one.
            </FAQ>

            <FAQ q="The app is missing a player I want to compare against.">
              Dime&rsquo;s active-roster list pulls from the NBA&rsquo;s
              official `commonallplayers` endpoint. If a player just got
              signed today, give it 24 hours for the nightly scrapers to
              pick them up. If they&rsquo;ve been signed for over a week
              and still aren&rsquo;t showing up, email and I&rsquo;ll look
              into the slug resolution.
            </FAQ>

            <FAQ q="Will Dime ever cost money?">
              No. The app is free, with no in-app purchases, no
              subscriptions, no ads, no &ldquo;pro tier.&rdquo; If
              hosting costs become unsustainable I&rsquo;ll find another
              way before the paywall conversation.
            </FAQ>
          </Section>

          <Section heading="Bug reports">
            <p>
              If something&rsquo;s broken, the most useful report includes:
              your iOS version, your iPhone model, what you did before the
              issue happened, and (if a section of the app misbehaved)
              which tab + sub-screen. Screenshots and screen recordings
              are gold.
            </p>
          </Section>

          <Section heading="Privacy questions">
            <p>
              For anything privacy-related, see the{" "}
              <a
                href="/privacy"
                className="text-dime-orange underline-offset-4 hover:underline"
              >
                privacy policy
              </a>
              . The short version: Dime collects nothing, stores favorites
              only on your device, and only fetches publicly-available
              statistics from its own backend.
            </p>
          </Section>
        </article>
      </main>
      <SiteFoot variant="legal" />
    </>
  );
}

function Section({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl font-black uppercase tracking-[-0.01em] text-film-cream">
        {heading}
      </h2>
      <div className="mt-4 space-y-6 text-base leading-relaxed text-film-cream/75 [&_strong]:text-film-cream">
        {children}
      </div>
    </section>
  );
}

function FAQ({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="font-display text-base font-bold uppercase tracking-[0.02em] text-film-cream">
        {q}
      </p>
      <p className="mt-2 text-base leading-relaxed text-film-cream/70">
        {children}
      </p>
    </div>
  );
}

function LegalNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-film-hairline bg-film-ink/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1400px] items-center justify-center px-8 py-5 sm:px-12">
        <a href="/" aria-label="Dime — home" className="inline-flex">
          <img
            src="/brand/dime-lockup-dark-transparent.png"
            alt="Dime"
            className="h-10 w-auto sm:h-12"
            decoding="async"
          />
        </a>
      </nav>
    </header>
  );
}
