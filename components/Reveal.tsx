"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  as?: "div" | "section" | "li" | "figure" | "article";
  className?: string;
};

// IntersectionObserver-based scroll reveal. Sibling children can stagger via
// the `delay` prop (ms). The underlying `.reveal → .reveal.in-view` CSS
// transition lives in globals.css so the heavy lifting stays on the GPU.
export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            io.unobserve(entry.target);
          }
        }
      },
      // Reveal as content scrolls in, not when it's near-fully visible. The old
      // -80px bottom margin delayed the trigger, leaving big black gaps between
      // a section label and its content on short (≈697px) viewports. A small
      // threshold + a +120px bottom margin fires the reveal just before the
      // element reaches the fold (~40% in on a typical viewport).
      { threshold: 0.1, rootMargin: "0px 0px 120px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style = delay ? { transitionDelay: `${delay}ms` } : undefined;
  const Element = Tag as "div";
  return (
    <Element
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`reveal ${inView ? "in-view" : ""} ${className}`}
      style={style}
    >
      {children}
    </Element>
  );
}
