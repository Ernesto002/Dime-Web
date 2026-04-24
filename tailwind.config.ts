import type { Config } from "tailwindcss";

// Brand tokens mirror the Swift side (Dime/Core/Extensions/Color+Dime.swift).
// Hand-maintain: if the Swift palette shifts, update this file in the same
// session. Single source of truth would require a shared JSON + codegen on
// both sides — not worth it for five hex values.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        dime: {
          orange: "#E8540A", // primary brand — Color.dimeOrange on iOS
          court: "#C68642",  // warm wood
        },
        stat: {
          positive: "#3DAA7A",
          negative: "#CC4444",
          neutral: "#8A8478",
        },
        film: {
          ink: "#0F0F12",         // late-night arena base
          graphite: "#1C1C22",    // surface
          scoreboard: "#252530",  // surface elevated
          cream: "#F2EEE6",       // off-white print text
          muted: "#8A8478",       // warm muted
          hairline: "#2E2E38",    // rule lines
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        sans: [
          "var(--font-body)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Inter",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      animation: {
        "fade-up": "fade-up 700ms var(--ease-out-expo) both",
        "fade-in": "fade-in 600ms var(--ease-out-expo) both",
        "tick-up": "tick-up 22s linear infinite",
        "rule-draw": "rule-draw 700ms var(--ease-out-expo) both",
      },
    },
  },
  plugins: [],
};

export default config;
