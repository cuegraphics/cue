# cue

A standalone JavaScript library for composing, playing, and rendering video on the web — built so React, Vue, HTMX, or any UI plugs into video, instead of trapping video inside a UI framework.

**Site:** https://cue.graphics

## Packages

| Package | Purpose | Status |
| --- | --- | --- |
| [`@cuegraphics/core`](packages/core) | Framework-agnostic clock, timeline, and rendering engine | Scaffolded (no implementation yet) |
| [`@cuegraphics/react`](packages/react) | Thin React bindings over `@cuegraphics/core` | Scaffolded (no implementation yet) |
| [`@cuegraphics/site`](packages/site) | Landing site for `cue.graphics` (Cloudflare Workers Assets) | Live |

## Commands

```bash
bun install
bun run dev          # Local site dev server
bun run build:site   # Build static assets into packages/site/dist-site
bun run check        # Lint, format check, typecheck, tests, and site build
bun run deploy:site  # Deploy cue.graphics Worker to Cloudflare
```

## License

MIT
