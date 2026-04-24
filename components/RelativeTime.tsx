"use client";

import { useEffect, useState } from "react";

// Live relative timestamp anchored at mount. Starts at "just now" and
// ticks up forever while the page is open — so the label never lies.
export function RelativeTime({
  prefix = "",
  className = "",
}: {
  prefix?: string;
  className?: string;
}) {
  const [secondsAgo, setSecondsAgo] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const id = window.setInterval(() => {
      setSecondsAgo(Math.floor((Date.now() - start) / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={className}>
      {prefix}
      {format(secondsAgo)}
    </span>
  );
}

function format(s: number): string {
  if (s < 5) return "just now";
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  return `${h}h ago`;
}
