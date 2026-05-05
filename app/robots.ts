import type { MetadataRoute } from "next";

/**
 * `/robots.txt` generator. Allows all user-agents to crawl everything
 * (this is a content site with no auth and no admin paths to hide) and
 * points search engines at `/sitemap.xml` so they discover the ~600+
 * SSG entity pages without relying on link-following from the landing.
 *
 * Generated at build time by Next.js — works under `output: "export"`,
 * emits a static `out/robots.txt` alongside the page tree.
 */

const SITE = "https://dimestats.app";

// Required for `output: "export"` — Next.js needs the route marked
// static-only so it can prerender to a flat file rather than expecting
// a Node runtime. Without this, the build fails with "force-static not
// configured on route /robots.txt".
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
