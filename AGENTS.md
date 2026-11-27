# cue

Standalone, MIT-licensed JavaScript library for composing, playing, and rendering video on the web.

## Architecture & Dependency DAG
- `packages/core` (`@cuegraphics/core`): Framework-agnostic clock, timeline, and rendering engine. **Never** imports React, Vue, or any UI framework.
- `packages/react` (`@cuegraphics/react`): Thin React adapter over `@cuegraphics/core`.
- `packages/site` (`@cuegraphics/site`): `cue.graphics` static site + Cloudflare Worker (`wrangler.jsonc`).

## Standards
- **Zero React primitive hooks** (`useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`, `useReducer`) in `packages/site/src/**` and `packages/react/src/**`, enforced by `.oxlintrc.json`. Use external stores (`useSyncExternalStore`), React 19 callback ref cleanups, or CSS `data-*`.
- **Keep modules small & DRY.**
- **Verify before committing:** Run `bun run check` (`lint`, `format:check`, `typecheck`, `test`, `build:site`).
