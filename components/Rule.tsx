"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  className?: string;
  strong?: boolean;
};

// A 1px hairline that draws from left to right when it enters the viewport.
// Class-driven so the animation lives in globals.css.
export function Rule({ className = "", strong = false }: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`rule ${strong ? "rule-strong" : ""} ${inView ? "in-view" : ""} ${className}`}
    />
  );
}
