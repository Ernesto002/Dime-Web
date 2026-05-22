import type { Metadata, Viewport } from "next";
import "./globals.css";

// Fonts load at RUNTIME via the <link> tags in <head> below, NOT through
// next/font/google's build-time fetch. That build-time fetch has no timeout
// and intermittently hung `next build` FOREVER under concurrency (9 weights
// across 3 families fetched in a worker) — diagnosed 2026-05-21 after a string
// of 0%-CPU build wedges traced via `sample` to the font loader. Runtime
// loading keeps the exact families (Barlow Condensed / IBM Plex Mono / Inter)
// with zero build-time network dependency, so the build can never hang on
// fonts again. The browser fetches them on first paint instead. The
// --font-display / --font-mono / --font-body CSS variables that Tailwind's
// fontFamily config maps to are defined in globals.css :root.
const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900" +
  "&family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600&display=swap";

export const metadata: Metadata = {
  metadataBase: new URL("https://dimestats.app"),
  title: {
    default: "Dime · NBA analytics for serious fans",
    template: "%s · Dime",
  },
  // NOTE: "pregame previews" intentionally omitted — that feature isn't on the
  // marketing page yet (removed 2026-05-22). Re-add here + add a page section
  // when it ships.
  description:
    "Free NBA analytics iOS app. Seven proprietary metrics nobody else computes, Lock Screen live scores. No paywall, no betting focus.",
  openGraph: {
    type: "website",
    siteName: "Dime",
    title: "Dime · NBA analytics for serious fans",
    description:
      "Free NBA analytics iOS app. Seven proprietary metrics, Lock Screen live scores.",
    // /og.png is 1200x630 — the standard OG card aspect ratio. Pairs with
    // `twitter.card = "summary_large_image"` below for wide social previews
    // everywhere. Per-entity routes (player / team / game) override this
    // image AND the title/description in their own `generateMetadata`.
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Dime · NBA analytics for serious fans",
      },
    ],
  },
  twitter: {
    // summary_large_image renders the 1200x630 card prominently in tweets,
    // iMessage previews, Slack unfurls. The previous "summary" variant
    // showed only a small square thumbnail — visually weaker for a content
    // site whose pages are meant to be shared.
    card: "summary_large_image",
    title: "Dime · NBA analytics for serious fans",
    description:
      "Free NBA analytics iOS app. Seven proprietary metrics, Lock Screen live scores.",
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/dime-appicon-1024.png", sizes: "1024x1024", type: "image/png" },
    ],
    apple: "/brand/dime-appicon-1024.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F0F12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="font-sans antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={GOOGLE_FONTS_HREF} />
      </head>
      <body className="relative min-h-screen bg-film-ink text-film-cream">
        {children}
      </body>
    </html>
  );
}
