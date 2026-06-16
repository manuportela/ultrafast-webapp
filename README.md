# ⚡ Ultrafast Webapp Template

A template for building webapps with the **fastest load times in the world**.

**Stack:** [Astro 5](https://astro.build) · [Preact](https://preactjs.com) islands · [Tailwind v4](https://tailwindcss.com) · [Cloudflare](https://workers.cloudflare.com) edge · [Bun](https://bun.sh) toolchain.

## Why this is fast

The core idea: **ship zero JavaScript by default.** A normal SPA sends a framework runtime + your whole app to every visitor and blocks interactivity on hydration. This template inverts that.

| Technique | What it does |
| --- | --- |
| **Zero-JS baseline** | Pages render to plain HTML/CSS. No framework runtime on the wire. |
| **Islands architecture** | Interactivity is opt-in per component. Only islands ship JS, as isolated lazy chunks. |
| **Selective hydration** | `client:visible` / `client:idle` / `client:load` control _when_ each island wakes up. |
| **Inlined critical CSS** | First paint never waits on a CSS round-trip (`build.inlineStylesheets`). |
| **Edge rendering** | Static prerender served from Cloudflare's CDN → lowest global TTFB, HTML streaming. |
| **Instant navigation** | Viewport `prefetch` + the **Speculation Rules API** prerender the next page before the click. |
| **View Transitions** | `<ClientRouter />` gives soft, no-reload page changes. |
| **System font stack** | Default ships zero font bytes — fastest text paint, no FOUT, no CLS. Brand fonts are an opt-in (self-hosted woff2). |
| **Build-time images** | `astro:assets` emits AVIF/WebP with responsive `srcset` — no per-request work. |
| **Immutable caching** | Hashed assets get `max-age=31536000, immutable` at the edge (`public/_headers`). |
| **Perf budget gate** | `lighthouserc.json` fails CI if Performance < 100 or LCP > 1.2s. |

## Commands

```sh
bun install          # install deps
bun run dev          # local dev server
bun run build        # production build → dist/
bun run preview      # serve the built dist/ on the local Cloudflare runtime (run build first)
bun run lighthouse   # run the Lighthouse perf budget against dist/
bun run deploy       # build + publish to Cloudflare
```

## Project layout

```
src/
  layouts/Base.astro     # <head> discipline: preload font, OG/meta, ClientRouter, speculation rules
  pages/index.astro      # add a page = add a file here (file-based routing)
  components/Counter.tsx  # a Preact island — the demo page's only JS
  styles/global.css       # Tailwind entry + minimal base
public/
  _headers                # Cloudflare edge cache/security headers
astro.config.mjs          # the performance core (prefetch, inline CSS, adapter)
lighthouserc.json         # performance budget
wrangler.toml             # Cloudflare deploy config
```

## How to extend

- **Add a page** → create `src/pages/about.astro`. It's static and zero-JS automatically.
- **Add interactivity** → write a Preact component and place it with a `client:*` directive. Prefer `client:visible` (hydrate when scrolled into view) or `client:idle` over `client:load`.
- **Add a dynamic/SSR route** → put `export const prerender = false` at the top of the page; the Cloudflare adapter runs it at the edge with streaming.
- **Need a heavily interactive app surface?** Keep the Astro shell for fast content and add a Qwik/SolidStart sub-route — the content pages stay zero-JS.

## Notes

- **Fonts:** the template uses a **system font stack** by default (zero font download — the fastest option). To use a brand font, follow the self-hosting steps documented in `src/layouts/Base.astro`.
- **Social image:** drop an `og.png` in `public/` for link previews, and set `site` in `astro.config.mjs` to your production URL.
- **Verified:** `bun run build` + `bun run lighthouse` against the built output scores **Performance 100 / Best-Practices 100 / SEO 100 / Accessibility 100**, with LCP ≈ 0.3s, CLS 0, TBT 0ms (desktop preset).
