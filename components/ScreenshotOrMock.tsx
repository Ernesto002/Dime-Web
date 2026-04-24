import { ReactNode } from "react";

// Renders a real screenshot if `src` is provided, otherwise falls back to
// whatever `fallback` markup you pass in (animated SVG mock, widget mock, etc).
// Using <img> directly because next.config.ts has images.unoptimized=true for
// static export — next/image doesn't buy us anything here.
export function ScreenshotOrMock({
  src,
  alt,
  fallback,
  className = "",
  imgClassName = "",
}: {
  src?: string;
  alt: string;
  fallback: ReactNode;
  className?: string;
  imgClassName?: string;
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={imgClassName || className}
      />
    );
  }
  return <div className={className}>{fallback}</div>;
}
