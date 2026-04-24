"use client";

import { ReactNode, useRef } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  ariaLabel?: string;
  className?: string;
};

// Button/anchor that pulls toward the pointer within a proximity radius.
// Transform is on an inner wrapper so the hit area stays stable.
export function MagneticButton({
  children,
  href,
  ariaLabel,
  className = "",
}: Props) {
  const outer = useRef<HTMLAnchorElement | null>(null);
  const inner = useRef<HTMLSpanElement | null>(null);

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const rect = o.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    i.style.transform = `translate3d(${dx * 0.25}px, ${dy * 0.35}px, 0)`;
  };

  const onLeave = () => {
    const i = inner.current;
    if (!i) return;
    i.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <a
      ref={outer}
      href={href ?? "#"}
      aria-label={ariaLabel}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`btn-shine group inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-3.5 text-base font-semibold text-black transition-shadow duration-300 hover:shadow-[0_20px_60px_-20px_rgba(232,89,60,0.6)] ${className}`}
    >
      <span
        ref={inner}
        className="relative z-10 inline-flex items-center gap-3 transition-transform duration-300"
        style={{ willChange: "transform" }}
      >
        {children}
      </span>
    </a>
  );
}
