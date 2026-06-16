// @ts-check
import { defineConfig } from "astro/config";
import preact from "@astrojs/preact";
import cloudflare from "@astrojs/cloudflare";
import tailwind from "@tailwindcss/vite";

// The performance core of the template.
// Docs: https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Update this to your production URL — used for canonical links, sitemaps, OG tags.
  site: "https://example.com",

  // Static output by default: every page is prerendered to plain HTML at build time
  // and served from the CDN edge cache (lowest possible TTFB). Opt a single route into
  // server rendering with `export const prerender = false` — the Cloudflare adapter then
  // runs that route at the edge with HTML streaming.
  output: "static",
  adapter: cloudflare({
    imageService: "compile", // optimize images at build time, not per-request
  }),

  // Preload linked pages before the click. `viewport` strategy = prefetch links as they
  // scroll into view, so navigation feels instant without wasting bandwidth on every link.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },

  build: {
    // Inline ALL CSS into the HTML <head> so the first paint is never blocked on a
    // separate CSS request. With View Transitions the styles persist across navigations,
    // so there's no repeat-download cost — eliminating the round-trip is a pure win for
    // first paint. (Switch to "auto" if your CSS grows large and most visits are deep links.)
    inlineStylesheets: "always",
  },

  // Strip whitespace/comments from emitted HTML.
  compressHTML: true,

  integrations: [preact()],

  image: {
    // AVIF/WebP with responsive srcset, generated at build time via Sharp.
    responsiveStyles: true,
  },

  vite: {
    plugins: [tailwind()],
    build: {
      // Modern output only — no legacy transpilation weight.
      target: "es2022",
      cssCodeSplit: true,
    },
  },
});
