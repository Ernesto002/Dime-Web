import type { Metadata, Viewport } from "next";
import "./globals.css";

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
      "Free NBA analytics iOS app. Seven proprietary metrics, AI pregame previews, Lock Screen live scores.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dime · NBA analytics for serious fans",
    description:
      "Free NBA analytics iOS app. Seven proprietary metrics, AI pregame previews, Lock Screen live scores.",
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
