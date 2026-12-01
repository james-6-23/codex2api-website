# Codex2API Website

Official product website & documentation hub for [Codex2API](https://github.com/james-6-23/codex2api).

## Features

- **Editorial Landing Page**: Hero with scaled live interactive Admin Console preview, 6-channel ecosystem showcase, feature highlights, dual-mode interactive playground + real production screenshots, client integration spotlight, FAQ, and CTA.
- **Deploy Hub (`/deploy`)**: One-click `deploy.sh` wizard guide, PostgreSQL + Redis / single-container SQLite / local source build switcher, first-run endpoints, and Live Demo card.
- **Client Integration (`/integrate`)**: Copy-ready config snippets for Codex CLI, Claude Code, OpenAI Python SDK, Images/Videos API, full public endpoint matrix, and standalone user portals.
- **Documentation Center (`/docs`)**: 3-column reader with `⌘K` instant search, Prism syntax highlighting, copyable code blocks, and sticky table of contents backed by real `codex2api/docs/*.md`.
- **Changelog Viewer (`/changelog`)**: Automatically splits `CHANGELOG.md` into individual release pages (`scripts/split-changelog.mjs`) with version sidebar and TOC.
- **Bilingual & Theme-Aware**: Full Chinese (`zh`) / English (`en`) routing and smooth Light / Dark mode support.

## Development

```bash
npm install
npm run dev
```

## Build & Verify

```bash
npm run typecheck
npm run build
```
