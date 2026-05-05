import type { Metadata } from "next";
import { SiteFoot } from "@/components/SiteFoot";

/**
 * Privacy policy. Linked from App Store Connect's required Privacy
 * Policy URL field (Phase 8 readiness item 1.1) and from the site
 * footer. Source content lives at
 * `~/Desktop/Dime/marketing-drafts/privacy-policy.md` — keep wording
 * in sync with that doc; if the policy changes substantively the
 * dates here AND in the iOS app's onboarding disclaimer card AND
 * the App Store description need to update together.
 */

export const metadata: Metadata = {
  // Bare title — layout's `title.template: "%s · Dime"` adds " · Dime"
  // automatically. Specifying "Privacy · Dime" here double-stamps to
  // "Privacy · Dime · Dime" (regression caught post-deploy 2026-05-05).
  title: "Privacy",
  description:
    "Dime collects nothing. Read the full privacy policy for the iOS app.",
  alternates: { canonical: "https://dimestats.app/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <LegalNav />
      <main className="relative bg-film-ink px-8 pb-24 pt-16 sm:px-12">
        <article className="mx-auto max-w-3xl text-film-cream">
          <div className="label-mono mb-6 text-dime-orange">Legal · Privacy</div>
          <h1 className="font-display text-[clamp(3rem,8vw,6rem)] font-black uppercase leading-[0.9] tracking-[-0.01em]">
            Privacy<br />Policy
          </h1>
          <p className="label-mono mt-6 text-film-cream/55">
            Last updated 2026-05-05
          </p>

          <Section heading="What Dime collects">
            <p>
              <strong className="text-dime-orange">Nothing.</strong> Dime does
              not collect, transmit, store, or sell any personal information
              about you.
            </p>
            <p>
              The app does not have user accounts, login flows, or
              authentication of any kind. There is no analytics SDK, no
              tracking pixels, no advertising identifiers, no third-party
              analytics provider. The first-launch onboarding does not
              request any personal data.
            </p>
          </Section>

          <Section heading="What Dime stores on your device">
            <p>
              The app stores a small amount of state locally on your iPhone
              using Apple&rsquo;s SwiftData framework:
            </p>
            <ul>
              <li>
                <strong>Favorited players and teams</strong> &mdash; a list
                of players and teams you&rsquo;ve tapped the star icon on.
                Stored only on your device. Cleared when you uninstall the
                app.
              </li>
              <li>
                <strong>Recent searches</strong> &mdash; the last 10 player
                or team names you searched for. Same scope: device-local,
                uninstall-cleared.
              </li>
              <li>
                <strong>Onboarding flag</strong> &mdash; a single boolean
                flag remembering that you&rsquo;ve seen the welcome cards on
                first launch, so we don&rsquo;t show them again. Stored in
                iOS UserDefaults.
              </li>
            </ul>
            <p>
              None of this leaves your device. None of it is sent to
              Dime&rsquo;s servers, third parties, or anywhere else.
            </p>
          </Section>

          <Section heading="What Dime fetches from servers">
            <p>
              When you open the app, Dime requests publicly-available
              basketball statistics from{" "}
              <code className="font-mono text-dime-orange">dimestats.app</code>{" "}
              (the app&rsquo;s backend). These requests do not include any
              identifier for you &mdash; they ask only for the data
              you&rsquo;re viewing (e.g. &ldquo;fetch player Stephen
              Curry&rsquo;s stats&rdquo;, &ldquo;fetch tonight&rsquo;s
              games&rdquo;). Standard HTTP request metadata applies (your
              IP address is visible to the server during the request, the
              same as any web browser); we do not log or persist that
              information.
            </p>
            <p>
              The backend caches and serves data derived from
              publicly-available basketball box scores. Source attribution
              is shown in the Explore tab footer.
            </p>
          </Section>

          <Section heading="Third-party services">
            <ul>
              <li>
                <strong>Apple Push Notification service (APNs)</strong>: if
                you enable push notifications, your device registers a push
                token with Apple. Dime&rsquo;s server uses that token to
                deliver Live Activity score updates during games. No
                personal data is included in those payloads &mdash; only
                the score, clock, and probability of the game you&rsquo;re
                tracking.
              </li>
              <li>
                <strong>Apple&rsquo;s CloudKit, iCloud, AppleID</strong>:
                Dime does not integrate with any of these.
              </li>
            </ul>
          </Section>

          <Section heading="What Dime is not">
            <ul>
              <li>
                Dime is <strong>not</strong> affiliated with, endorsed by,
                or connected to the NBA, any of its teams, or any player.
              </li>
              <li>
                Dime is <strong>not</strong> a betting app and does not
                provide betting advice or wagering features.
              </li>
              <li>
                Dime is <strong>not</strong> a social platform &mdash;
                there are no friends, follows, or messaging features.
              </li>
            </ul>
          </Section>

          <Section heading="Children's privacy">
            <p>
              Dime does not knowingly collect data from anyone, including
              children. The app is rated 4+ on the App Store.
            </p>
          </Section>

          <Section heading="Changes to this policy">
            <p>
              If this policy ever changes, the updated version will appear
              at the same URL with a revised &ldquo;last updated&rdquo;
              date. The app will not silently begin collecting data
              &mdash; that would require a substantive update visible in
              the App Store changelog.
            </p>
          </Section>

          <Section heading="Contact">
            <p>
              Questions about this policy:{" "}
              <a
                href="mailto:ernesto002@icloud.com"
                className="text-dime-orange underline-offset-4 hover:underline"
              >
                ernesto002@icloud.com
              </a>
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
      <div className="mt-4 space-y-4 text-base leading-relaxed text-film-cream/75 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_strong]:text-film-cream">
        {children}
      </div>
    </section>
  );
}

/**
 * Minimal nav for legal pages — just the lockup linking back to home.
 * Section anchors (#metrics / #ios / #inside) are omitted because they
 * don't resolve from /privacy or /support; the home link is enough.
 */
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
