import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

// Display — condensed sans for broadcast / scoreboard energy.
const display = Barlow_Condensed({
  weight: ["700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

// Mono — stat values, labels, anything computed.
const mono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

// Body — readable prose only.
const body = Inter({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dimestats.app"),
  title: {
    default: "Dime · NBA analytics for serious fans",
    template: "%s · Dime",
  },
  description:
    "Free NBA analytics iOS app. Seven proprietary metrics nobody else computes, AI pregame previews, Lock Screen live scores. No paywall, no betting focus.",
  openGraph: {
    type: "website",
    siteName: "Dime",
    title: "Dime · NBA analytics for serious fans",
    description:
      "Free NBA analytics iOS app. Seven proprietary metrics, pregame previews, Lock Screen live scores.",
    images: [
      {
        url: "/brand/dime-appicon-1024.png",
        width: 1024,
        height: 1024,
        alt: "Dime · NBA analytics for serious fans",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Dime · NBA analytics for serious fans",
    description:
      "Free NBA analytics iOS app. Seven proprietary metrics, pregame previews, Lock Screen live scores.",
    images: ["/brand/dime-appicon-1024.png"],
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
    <html
      lang="en"
      className={`${display.variable} ${mono.variable} ${body.variable} font-sans antialiased`}
    >
      <body className="relative min-h-screen bg-film-ink text-film-cream">
        {children}
        <div className="grain-fixed" aria-hidden="true" />
      </body>
    </html>
  );
}
