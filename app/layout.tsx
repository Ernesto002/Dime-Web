import type { Metadata, Viewport } from "next";
import { AnimatedBackground } from "@/components/AnimatedBackground";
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
      "Free NBA analytics iOS app. Seven proprietary metrics, pregame previews, Lock Screen live scores.",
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
    card: "summary_large_image",
    title: "Dime · NBA analytics for serious fans",
    description:
      "Free NBA analytics iOS app. Seven proprietary metrics, pregame previews, Lock Screen live scores.",
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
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
      <body className="relative min-h-screen">
        <AnimatedBackground />
        {children}
      </body>
    </html>
  );
}
