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
      },
    },
  },
  plugins: [],
};

export default config;
