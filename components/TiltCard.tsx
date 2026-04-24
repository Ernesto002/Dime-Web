"use client";

import { ReactNode, useRef } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  max?: number; // max tilt in degrees
};

// Pointer-based 3D tilt with a moving light-sheen. Pure CSS variables, no
// per-frame React state. Disabled by reduced-motion via the CSS layer.
export function TiltCard({ children, className = "", max = 8 }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (px - 0.5) * max * 2;
    const ry = (0.5 - py) * max * 2;
    el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    el.style.setProperty("--lx", `${(px * 100).toFixed(2)}%`);
    el.style.setProperty("--ly", `${(py * 100).toFixed(2)}%`);
    el.style.setProperty("--lo", "1");
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--lo", "0");
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`tilt relative ${className}`}
    >
      {children}
      <div className="tilt-sheen" />
    </div>
  );
}
