# Codex2API Website

Official product website & documentation hub for [Codex2API](https://github.com/james-6-23/codex2api), built with **Astro 7 SSG**, a custom **Swiss Precision Signal & Carbon Telemetry** design system, zero-dependency Vanilla TS motion choreography, self-hosted Fontsource fonts, and a targeted React Island for the embedded Admin Console preview.

## Architecture

- **Static Site Generation (Astro 7)**: Pre-renders 415 static pages across Chinese (`/zh/`) and English (`/en/`) routes — including 29 guides and 104 versioned release notes — with build-time Shiki dual-theme syntax highlighting and `sitemap-index.xml`.
- **Original Titanium & Carbon Telemetry UI**: Cool titanium alabaster (`#f3f5f8`) & deep carbon (`#07090d`) dual themes with FOUC-free system-preference sync, `Space Grotesk Variable` + `Inter Variable` + `JetBrains Mono` self-hosted fonts, floating glass pill topbar, pointer-tracked spotlight cards, and native CSS scroll-driven progress hairline.
- **Zero-Dependency Motion & Live Gateway Topology**:
  - Interactive SVG multi-channel routing visualizer (`GatewayTopology.astro`) with real-time curved Bezier packet flow, clickable upstream channels, and live HTTP 429 failover simulation.
  - Pure Vanilla TS choreography engine (`src/scripts/choreography.ts`): CSS Custom Highlight API typewriter (`::highlight(c2a-untyped)`), telemetry lock-on corner reticles, clip-path signal sweeps, quintic numeric counters, and magnetic CTAs.
- **Documentation & Changelog**: Build-time Markdown compilation with automatic `.md` link rewriting, native `<dialog>` `⌘K` search, sticky scroll-spy TOC, and lazy-loaded Mermaid diagrams.
- **Cloudflare Workers Static Assets**: Configured via `wrangler.jsonc` (`not_found_handling: "404-page"`) and immutable `/_astro/*` caching headers.

## Development

```bash
npm install
npm run dev
```

## Build & Verify

```bash
npm run typecheck
npm run build
npm run preview
```
