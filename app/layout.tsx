import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dimestats.app"),
  title: {
    default: "Dime — NBA analytics for serious fans",
    template: "%s · Dime",
  },
  description:
    "Free NBA analytics app with 7 proprietary metrics, live scores on the Lock Screen, and shareable charts. No paywall, no betting focus — the app every serious NBA fan wishes existed.",
  openGraph: {
    type: "website",
    siteName: "Dime",
    title: "Dime — NBA analytics for serious fans",
    description:
      "Free NBA analytics app with 7 proprietary metrics, live scores on the Lock Screen, and shareable charts.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dime — NBA analytics for serious fans",
    description:
      "Free NBA analytics app with 7 proprietary metrics, live scores on the Lock Screen, and shareable charts.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0d",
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
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
