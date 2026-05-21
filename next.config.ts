import type { NextConfig } from "next";

const config: NextConfig = {
  // Static export — `next build` produces flat HTML in `out/` that Caddy's
  // file_server serves directly. No Node runtime on the VM.
  output: "export",

  // Image optimization requires a runtime loader; we're static, so disable
  // optimization and use <img> semantics. Swap to a custom loader + CDN
  // later if image weight becomes a real issue.
  images: {
    unoptimized: true,
  },

  // Trailing slashes keep Caddy's `try_files` matching consistent —
  // `/player/lebron-james/` resolves to `/player/lebron-james/index.html`.
  trailingSlash: true,
};

export default config;
