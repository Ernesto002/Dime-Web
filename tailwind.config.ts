import type { Config } from "tailwindcss";

// Brand tokens mirror the Swift side (Dime/Core/Extensions/Color+Dime.swift).
// Hand-maintain: if the Swift palette shifts, update this file in the same
// session. Single source of truth would require a shared JSON + codegen on
// both sides — not worth it for five hex values.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dime: {
          orange: "#E8593C",      // primary brand — Color.dimeOrange on iOS
          court: "#C68642",       // warm wood
        },
        stat: {
          positive: "#1D9E75",    // green — Color.statPositive
          negative: "#E24B4A",    // red  — Color.statNegative
          neutral: "#888780",     // gray — Color.statNeutral
        },
      },
      fontFamily: {
        // System stack — matches iOS native feel without shipping webfonts
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Inter",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      animation: {
        "fade-up": "fade-up 700ms var(--ease-out-expo) both",
        "fade-in": "fade-in 600ms var(--ease-out-expo) both",
        "mesh-a": "mesh-drift-a 22s ease-in-out infinite",
        "mesh-b": "mesh-drift-b 28s ease-in-out infinite",
        "mesh-c": "mesh-drift-c 34s ease-in-out infinite",
        "float-slow": "float-slow 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2.4s ease-out infinite",
        "ticker-in": "ticker-in 500ms var(--ease-out-expo) both",
        "scan": "scan 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
