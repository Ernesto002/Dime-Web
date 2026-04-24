"use client";

import { useEffect, useRef, useState } from "react";

// iPhone-shaped frame cycling through four app scenes. Scenes auto-advance
// on a timer and pause when hovered. If a real screenshot path exists in
// /public/screenshots/<scene>.png, it's shown instead of the animated mock.

const SCENES = ["today", "hex", "radar", "river"] as const;
type Scene = (typeof SCENES)[number];

// Drop files at these paths to swap mocks for real screenshots:
//   public/screenshots/today.png
//   public/screenshots/hex.png
//   public/screenshots/radar.png
//   public/screenshots/river.png
// Leave as undefined to keep the animated mock.
const SCREENSHOTS: Partial<Record<Scene, string>> = {
  // today: "/screenshots/today.png",
  // hex: "/screenshots/hex.png",
  // radar: "/screenshots/radar.png",
  // river: "/screenshots/river.png",
};

export function PhoneDemo() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIdx((n) => (n + 1) % SCENES.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [paused]);

  const scene: Scene = SCENES[idx];

  return (
    <div
      className="relative mx-auto w-full max-w-[320px] sm:max-w-[360px]"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-10 -z-10 rounded-[60px] opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 50%, rgba(232,89,60,0.55), transparent 70%)",
        }}
      />

      {/* Phone frame */}
      <div className="relative aspect-[9/19.5] rounded-[52px] bg-gradient-to-b from-neutral-900 to-neutral-950 p-[3px] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
        <div className="absolute inset-0 rounded-[52px] bg-[linear-gradient(145deg,rgba(255,255,255,0.18)_0%,transparent_30%,transparent_70%,rgba(255,255,255,0.08)_100%)] opacity-60" />

        <div className="relative h-full w-full overflow-hidden rounded-[49px] bg-[#0a0a0c]">
          {/* Status bar */}
          <div className="flex items-center justify-between px-6 pt-2.5 text-[11px] font-semibold text-white/80">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <SignalDots />
              <WifiGlyph />
              <BatteryGlyph />
            </span>
          </div>

          {/* Dynamic Island — always visible, morphs into a Live Activity */}
          <DynamicIsland scene={scene} />

          {/* Scene stage */}
          <div
            key={scene}
            className="relative mt-10 h-[calc(100%-4rem)] animate-fade-in px-5"
          >
            {SCREENSHOTS[scene] ? (
              <img
                src={SCREENSHOTS[scene]}
                alt={`Dime ${scene} screen`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            ) : (
              <>
                {scene === "today" && <TodayScene />}
                {scene === "hex" && <HexScene />}
                {scene === "radar" && <RadarScene />}
                {scene === "river" && <RiverScene />}
                <TabBar scene={scene} />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Scene pager dots */}
      <div className="mt-5 flex items-center justify-center gap-2">
        {SCENES.map((s, i) => (
          <button
            key={s}
            aria-label={`Show ${s}`}
            onClick={() => setIdx(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === idx ? "w-8 bg-dime-orange" : "w-1.5 bg-white/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Island
function DynamicIsland({ scene }: { scene: Scene }) {
  const expanded = scene === "today";
  return (
    <div className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2">
      <div
        className={`flex items-center gap-3 rounded-full bg-black text-[10px] text-white transition-all duration-500 ${
          expanded ? "h-8 min-w-[220px] px-3" : "h-7 w-28 px-0"
        }`}
        style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.04)" }}
      >
        {expanded && (
          <>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-dime-orange/20 text-[9px] font-bold text-dime-orange">
              NYK
            </span>
            <span className="font-semibold">NYK 98</span>
            <span className="text-white/40">·</span>
            <span className="font-semibold">ATL 102</span>
            <span className="ml-auto flex items-center gap-1 font-mono text-[9px] text-white/60">
              <span className="live-dot !h-1.5 !w-1.5" /> Q4 · 2:14
            </span>
          </>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Today
function TodayScene() {
  return (
    <div className="space-y-3">
      <div className="mt-2">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-dime-orange">
          Tonight
        </p>
        <h3 className="mt-0.5 text-xl font-bold tracking-tight text-white">
          11 games
        </h3>
      </div>

      {/* Live card */}
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-3">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-wider text-red-400">
            <span className="live-dot" /> Live
          </span>
          <span className="font-mono text-[9px] text-white/50">Q4 · 2:14</span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <TeamRow abbr="NYK" score={98} color="#F58426" />
          <TeamRow abbr="ATL" score={102} color="#E03A3E" winning />
        </div>
        {/* Mini win-prob bar */}
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full origin-left bg-gradient-to-r from-dime-orange to-amber-400"
            style={{
              width: "62%",
              animation: "fade-in 900ms var(--ease-out-expo) both",
            }}
          />
        </div>
        <p className="mt-2 font-mono text-[9px] text-white/40">
          ATL win prob 62% · Shot Quality favoring NYK +0.8
        </p>
      </div>

      {/* Recap preview */}
      <div className="rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-3">
        <p className="text-[9px] font-semibold uppercase tracking-widest text-dime-orange">
          Tonight's recap · fresh
        </p>
        <p className="mt-2 text-[11px] leading-snug text-white/85">
          Atlanta steals home court back on a one point win and the Knicks now
          face a real series problem.
        </p>
        <div className="mt-2 flex gap-1">
          <span className="h-0.5 flex-1 animate-pulse rounded-full bg-dime-orange/40" />
          <span
            className="h-0.5 flex-1 animate-pulse rounded-full bg-dime-orange/40"
            style={{ animationDelay: "200ms" }}
          />
          <span
            className="h-0.5 flex-1 animate-pulse rounded-full bg-dime-orange/40"
            style={{ animationDelay: "400ms" }}
          />
        </div>
      </div>

      {/* Favorites strip */}
      <div className="flex items-center gap-2">
        {["LBJ", "SGA", "JOK", "LUK", "TAT"].map((n, i) => (
          <div
            key={n}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[9px] font-bold text-white/80"
            style={{
              animation: `ticker-in 500ms var(--ease-out-expo) ${i * 60}ms both`,
            }}
          >
            {n}
          </div>
        ))}
      </div>
    </div>
  );
}

function TeamRow({
  abbr,
  score,
  color,
  winning = false,
}: {
  abbr: string;
  score: number;
  color: string;
  winning?: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white"
        style={{ background: color }}
      >
        {abbr[0]}
      </div>
      <span
        className={`text-lg font-bold tabular-nums ${
          winning ? "text-white" : "text-white/60"
        }`}
      >
        {score}
      </span>
    </div>
  );
}

// ---------------------------------------------------------------- Hex
function HexScene() {
  // Pre-computed hex positions. Volume drives size, efficiency vs league
  // drives fill color. Staggered entrance keyed off --i.
  const hexes: { x: number; y: number; r: number; fill: string }[] = [
    // rim
    { x: 120, y: 240, r: 16, fill: "#1D9E75" },
    { x: 105, y: 265, r: 14, fill: "#1D9E75" },
    { x: 135, y: 265, r: 14, fill: "#1D9E75" },
    { x: 120, y: 290, r: 12, fill: "#E24B4A" },
    // short mid
    { x: 70, y: 210, r: 8, fill: "#E8593C" },
    { x: 170, y: 210, r: 10, fill: "#1D9E75" },
    { x: 90, y: 175, r: 6, fill: "#888780" },
    { x: 150, y: 175, r: 7, fill: "#E8593C" },
    // long mid / corner threes
    { x: 35, y: 240, r: 10, fill: "#1D9E75" },
    { x: 205, y: 240, r: 9, fill: "#E24B4A" },
    // wing threes
    { x: 35, y: 160, r: 12, fill: "#1D9E75" },
    { x: 205, y: 160, r: 11, fill: "#1D9E75" },
    // top of key
    { x: 120, y: 95, r: 14, fill: "#E8593C" },
    { x: 85, y: 115, r: 9, fill: "#888780" },
    { x: 155, y: 115, r: 10, fill: "#1D9E75" },
  ];

  return (
    <div className="space-y-3">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-dime-orange">
          Shai Gilgeous-Alexander · OKC
        </p>
        <h3 className="mt-0.5 text-lg font-bold tracking-tight text-white">
          Hex shot chart · 23-zone
        </h3>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black/40 p-2">
        <svg viewBox="0 0 240 320" className="w-full">
          {/* Half-court lines */}
          <g
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
            fill="none"
          >
            <rect x="0.5" y="0.5" width="239" height="319" rx="2" />
            <rect x="75" y="230" width="90" height="90" />
            <circle cx="120" cy="230" r="35" />
            <path d="M 20 320 L 20 230 A 100 100 0 0 1 220 230 L 220 320" />
            <circle cx="120" cy="268" r="4" fill="rgba(255,255,255,0.3)" />
          </g>

          {/* Hexes — stroke-only then fill fades in */}
          {hexes.map((h, i) => (
            <polygon
              key={i}
              points={hexPoints(h.x, h.y, h.r)}
              fill={h.fill}
              fillOpacity={0}
              stroke={h.fill}
              strokeOpacity={0.8}
              strokeWidth={1.2}
              style={{
                animation: `fade-in 500ms var(--ease-out-expo) ${
                  i * 60
                }ms forwards`,
                transformOrigin: `${h.x}px ${h.y}px`,
              }}
            >
              <animate
                attributeName="fill-opacity"
                from="0"
                to="0.8"
                dur="600ms"
                begin={`${i * 60 + 200}ms`}
                fill="freeze"
              />
            </polygon>
          ))}
        </svg>

        {/* Legend */}
        <div className="mt-1 flex items-center justify-between px-2 pb-1 text-[8px] font-mono text-white/50">
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-stat-positive" />
            Above league
          </span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-stat-neutral" />
            League avg
          </span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-stat-negative" />
            Below
          </span>
        </div>
      </div>
    </div>
  );
}

function hexPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    pts.push(`${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`);
  }
  return pts.join(" ");
}

// ---------------------------------------------------------------- Radar
function RadarScene() {
  const axes = [
    { label: "Scoring", v: 0.92 },
    { label: "Passing", v: 0.68 },
    { label: "Rebounding", v: 0.41 },
    { label: "Defense", v: 0.74 },
    { label: "Athletic", v: 0.88 },
    { label: "Efficiency", v: 0.81 },
  ];
  const cx = 120;
  const cy = 120;
  const R = 90;

  const pointAt = (i: number, v: number) => {
    const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
    return [cx + R * v * Math.cos(a), cy + R * v * Math.sin(a)] as const;
  };

  const polyPoints = axes
    .map((ax, i) => {
      const [x, y] = pointAt(i, ax.v);
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");

  return (
    <div className="space-y-3">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-dime-orange">
          Radar profile · 6-axis
        </p>
        <h3 className="mt-0.5 text-lg font-bold tracking-tight text-white">
          Luka Dončić
        </h3>
      </div>

      <div className="rounded-xl border border-white/10 bg-black/40 p-3">
        <svg viewBox="0 0 240 260" className="w-full">
          {/* Grid rings */}
          {[0.25, 0.5, 0.75, 1].map((t) => (
            <polygon
              key={t}
              points={axes
                .map((_, i) => pointAt(i, t).join(","))
                .join(" ")}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
          ))}
          {/* Axes */}
          {axes.map((_, i) => {
            const [x, y] = pointAt(i, 1);
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={x}
                y2={y}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
            );
          })}
          {/* Filled polygon */}
          <polygon
            points={polyPoints}
            fill="rgba(232,89,60,0.32)"
            stroke="#E8593C"
            strokeWidth="1.5"
            style={{
              transformOrigin: `${cx}px ${cy}px`,
              animation:
                "fade-in 900ms var(--ease-out-expo) 200ms both, float-slow 5s ease-in-out 1.2s infinite",
            }}
          />
          {/* Axis labels + dots */}
          {axes.map((ax, i) => {
            const [lx, ly] = pointAt(i, 1.18);
            const [dx, dy] = pointAt(i, ax.v);
            return (
              <g key={ax.label}>
                <circle
                  cx={dx}
                  cy={dy}
                  r={3}
                  fill="#E8593C"
                  style={{
                    animation: `fade-in 300ms var(--ease-out-expo) ${
                      400 + i * 80
                    }ms both`,
                  }}
                />
                <text
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="rgba(255,255,255,0.7)"
                  fontSize="9"
                  fontWeight="600"
                >
                  {ax.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- River
function RiverScene() {
  // Win probability path — full game; starts at 50, ends ~62 (ATL win).
  const path =
    "M 0 80 L 20 72 L 40 84 L 60 68 L 80 58 L 100 74 L 120 54 L 140 42 L 160 56 L 180 36 L 200 48 L 220 28 L 240 40";
  // Pathlength ~320 (rough); dash trick for draw-in.
  return (
    <div className="space-y-3">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-dime-orange">
          Win probability · live
        </p>
        <h3 className="mt-0.5 text-lg font-bold tracking-tight text-white">
          NYK at ATL · Game 3
        </h3>
      </div>

      <div className="rounded-xl border border-white/10 bg-black/40 p-3">
        <svg viewBox="0 0 240 160" className="w-full">
          {/* 50% reference */}
          <line
            x1="0"
            y1="80"
            x2="240"
            y2="80"
            stroke="rgba(255,255,255,0.14)"
            strokeDasharray="2 4"
          />

          {/* Area under curve */}
          <defs>
            <linearGradient id="river-grad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#E8593C" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#E8593C" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d={`${path} L 240 160 L 0 160 Z`}
            fill="url(#river-grad)"
            style={{ animation: "fade-in 1200ms var(--ease-out-expo) 400ms both" }}
          />

          {/* Line itself */}
          <path
            d={path}
            fill="none"
            stroke="#E8593C"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="600"
            strokeDashoffset="600"
            style={{
              animation: "draw 1800ms var(--ease-out-expo) 100ms forwards",
            }}
          />

          {/* Live dot */}
          <circle cx="240" cy="40" r="4" fill="#E8593C">
            <animate
              attributeName="r"
              values="4;7;4"
              dur="1400ms"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="1;0.5;1"
              dur="1400ms"
              repeatCount="indefinite"
            />
          </circle>

          {/* Quarter markers */}
          {[0, 60, 120, 180, 240].map((x, i) => (
            <g key={x}>
              <line
                x1={x}
                y1={145}
                x2={x}
                y2={155}
                stroke="rgba(255,255,255,0.25)"
              />
              <text
                x={x}
                y={150}
                dy="8"
                fontSize="8"
                fill="rgba(255,255,255,0.4)"
                textAnchor="middle"
              >
                {i === 4 ? "END" : `Q${i + 1}`}
              </text>
            </g>
          ))}
        </svg>

        <div className="mt-1 flex items-baseline justify-between">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-wider text-white/50">
              ATL
            </p>
            <p className="text-xl font-bold tabular-nums text-dime-orange">
              62%
            </p>
          </div>
          <p className="font-mono text-[9px] text-white/40">
            swing +14 this quarter
          </p>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Chrome
function TabBar({ scene }: { scene: Scene }) {
  const tabs: { key: Scene | "explore"; label: string; icon: string }[] = [
    { key: "today", label: "Today", icon: "●" },
    { key: "hex", label: "Players", icon: "◆" },
    { key: "radar", label: "Teams", icon: "▲" },
    { key: "river", label: "Games", icon: "■" },
    { key: "explore", label: "Explore", icon: "✦" },
  ];
  return (
    <div className="absolute inset-x-0 bottom-0 flex items-center justify-around border-t border-white/5 bg-black/70 px-2 py-2 backdrop-blur">
      {tabs.map((t) => {
        const active = t.key === scene;
        return (
          <div
            key={t.label}
            className={`flex flex-col items-center gap-0.5 transition-colors ${
              active ? "text-dime-orange" : "text-white/40"
            }`}
          >
            <span className="text-[10px]">{t.icon}</span>
            <span className="text-[8px] font-medium">{t.label}</span>
          </div>
        );
      })}
    </div>
  );
}

function SignalDots() {
  return (
    <svg width="14" height="8" viewBox="0 0 14 8" fill="currentColor">
      <rect x="0" y="5" width="2" height="3" rx="0.5" />
      <rect x="3.5" y="3" width="2" height="5" rx="0.5" />
      <rect x="7" y="1.5" width="2" height="6.5" rx="0.5" />
      <rect x="10.5" y="0" width="2" height="8" rx="0.5" />
    </svg>
  );
}
function WifiGlyph() {
  return (
    <svg width="12" height="9" viewBox="0 0 12 9" fill="currentColor">
      <path d="M6 9 L7.5 7.5 A2 2 0 0 0 4.5 7.5 Z" />
      <path
        d="M2 5 A5.5 5.5 0 0 1 10 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M3.8 6.8 A3 3 0 0 1 8.2 6.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}
function BatteryGlyph() {
  return (
    <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
      <rect
        x="0.5"
        y="0.5"
        width="16"
        height="9"
        rx="2"
        stroke="currentColor"
        strokeOpacity="0.6"
      />
      <rect x="17" y="3" width="2" height="4" rx="0.5" fill="currentColor" />
      <rect x="2" y="2" width="11" height="6" rx="1" fill="currentColor" />
    </svg>
  );
}
