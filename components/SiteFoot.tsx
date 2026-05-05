/**
 * Shared site footer. Used by the landing page and every standalone page
 * (privacy, support). Keeping it in one place means new legal/contact
 * links land everywhere on a single edit.
 *
 * The `variant` prop controls which navigation links render:
 *   - "landing" (default): section anchors that only resolve on the landing
 *     page (#metrics / #ios / #inside) plus Privacy + Support.
 *   - "legal": Privacy + Support + Home only — section anchors omitted
 *     because they don't resolve from /privacy or /support routes.
 */

type FootVariant = "landing" | "legal";

export function SiteFoot({ variant = "landing" }: { variant?: FootVariant } = {}) {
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
        <nav className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {variant === "landing" && (
            <>
              <FootLink href="#metrics">Metrics</FootLink>
              <FootLink href="#ios">Why iOS</FootLink>
              <FootLink href="#inside">Inside</FootLink>
            </>
          )}
          {variant === "legal" && <FootLink href="/">Home</FootLink>}
          <FootLink href="/privacy">Privacy</FootLink>
          <FootLink href="/support">Support</FootLink>
        </nav>
      </div>
    </footer>
  );
}

function FootLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="label-mono text-film-cream/45 transition-colors hover:text-film-cream"
    >
      {children}
    </a>
  );
}
