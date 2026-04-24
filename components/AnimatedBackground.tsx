"use client";

import { useEffect, useRef } from "react";

// Global ambient background. One instance, mounted in layout.tsx.
// Layers (z-order back → front):
//   1. Ink base (body background)
//   2. Three drifting radial-gradient blobs (mesh) — promoted layers
//   3. Faint basketball half-court (SVG)
//   4. Grain overlay (.grain)
//   5. Cursor spotlight (.spotlight, tracks --pointer-x/y) — hero-only bias
//
// Perf notes: no continuous rAF. Pointer tracking is event-driven +
// rAF-throttled to one write per frame. Blobs use `blur-2xl` (not 3xl)
// and are transform-promoted so they live on their own compositor layer.
export function AnimatedBackground() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Touch devices: no pointer spotlight (saves a full-viewport repaint
    // on every scroll-touch)
    if (window.matchMedia("(hover: none)").matches) return;

    let queued = false;
    let nextX = 0;
    let nextY = 0;

    const flush = () => {
      queued = false;
      el.style.setProperty("--pointer-x", `${nextX}px`);
      el.style.setProperty("--pointer-y", `${nextY}px`);
    };

    const onMove = (e: PointerEvent) => {
      nextX = e.clientX;
      nextY = e.clientY;
      if (!queued) {
        queued = true;
        requestAnimationFrame(flush);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.55)_90%)]" />

      {/* Mesh — three animated blobs on their own compositor layers */}
      <div className="absolute inset-0">
        <div
          className="absolute -left-40 -top-40 h-[60vmin] w-[60vmin] rounded-full opacity-50 blur-2xl animate-mesh-a"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(232,89,60,0.55), transparent 60%)",
            willChange: "transform",
            transform: "translateZ(0)",
          }}
        />
        <div
          className="absolute -right-40 top-[20%] h-[55vmin] w-[55vmin] rounded-full opacity-40 blur-2xl animate-mesh-b"
          style={{
            background:
              "radial-gradient(circle at 60% 40%, rgba(198,134,66,0.45), transparent 60%)",
            willChange: "transform",
            transform: "translateZ(0)",
          }}
        />
        <div
          className="absolute bottom-[-30%] left-[15%] h-[70vmin] w-[70vmin] rounded-full opacity-30 blur-2xl animate-mesh-c"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(76,42,110,0.6), transparent 60%)",
            willChange: "transform",
            transform: "translateZ(0)",
          }}
        />
      </div>

      {/* Court lines */}
      <svg
        className="absolute left-1/2 top-[55%] h-[80vmin] w-[140vmin] -translate-x-1/2 -translate-y-1/2 opacity-[0.05]"
        viewBox="0 0 940 500"
        fill="none"
        stroke="#E8593C"
        strokeWidth="1.2"
      >
        <rect x="20" y="20" width="900" height="460" rx="4" />
        <line x1="470" y1="20" x2="470" y2="480" />
        <circle cx="470" cy="250" r="60" />
        <rect x="20" y="150" width="190" height="200" />
        <circle cx="210" cy="250" r="60" />
        <path d="M 210 70 A 240 240 0 0 1 210 430" />
        <rect x="730" y="150" width="190" height="200" />
        <circle cx="730" cy="250" r="60" />
        <path d="M 730 70 A 240 240 0 0 0 730 430" />
      </svg>

      {/* Hairline sweeps */}
      <div className="absolute left-0 right-0 top-[12%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute left-0 right-0 bottom-[18%] h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      {/* Grain */}
      <div className="grain absolute inset-0" />

      {/* Spotlight — desktop only */}
      <div className="spotlight absolute inset-0 hidden md:block" />
    </div>
  );
}
