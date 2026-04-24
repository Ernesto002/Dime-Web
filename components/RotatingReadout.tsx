"use client";

import { useEffect, useState } from "react";

const READOUTS = [
  { label: "GRAVITY SCORE", player: "SGA", value: "78" },
  { label: "CLUTCH Δ", player: "LUKA", value: "+6.2" },
  { label: "LOAD INDEX", player: "GIANNIS", value: "61" },
  { label: "SHOT QUALITY", player: "JOKIC", value: "+1.6" },
  { label: "CREATION BURDEN", player: "TATUM", value: "82" },
  { label: "DEFENSE DISRUPTION", player: "WEMBY", value: "+2.1" },
];

// A single-line stat readout that ticks through players on a timer. No
// animation beyond a crossfade — the data is the effect.
export function RotatingReadout() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % READOUTS.length), 2400);
    return () => clearInterval(id);
  }, []);

  const r = READOUTS[i];

  return (
    <div
      className="font-mono text-[11px] uppercase tracking-[0.18em] text-film-cream/80"
      aria-live="polite"
    >
      <span className="text-dime-orange">{r.label}</span>
      <span className="mx-2 text-film-cream/40">·</span>
      <span>{r.player}</span>
      <span className="mx-2 text-film-cream/40">·</span>
      <span className="text-film-cream">{r.value}</span>
    </div>
  );
}
