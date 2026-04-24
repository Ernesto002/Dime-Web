"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  text: string;
  speed?: number;
  className?: string;
  startOnInView?: boolean;
};

// Types `text` character-by-character once visible. A blinking caret sits
// at the end until the string is fully typed, then fades out.
export function Typewriter({
  text,
  speed = 22,
  className = "",
  startOnInView = true,
}: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [i, setI] = useState(0);
  const [active, setActive] = useState(!startOnInView);

  useEffect(() => {
    if (!startOnInView) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActive(true);
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [startOnInView]);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setI(text.length);
      return;
    }
    if (i >= text.length) return;
    const id = window.setTimeout(() => setI(i + 1), speed);
    return () => window.clearTimeout(id);
  }, [active, i, text.length, speed]);

  const done = i >= text.length;
  return (
    <span ref={ref} className={className}>
      {text.slice(0, i)}
      <span
        aria-hidden="true"
        className={`ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[2px] bg-dime-orange transition-opacity ${
          done ? "opacity-0" : "animate-pulse opacity-100"
        }`}
      />
    </span>
  );
}
