# Development Guide

## Commands

| Command | Purpose |
| --- | --- |
| `npm install` | Install project dependencies |
| `npm run dev` | Run local Express + Vite dev server on port `3000` |
| `npm run lint` | Run strict TypeScript checking (`tsc --noEmit`) |
| `npm run lint:rules` | Lint `firestore.rules` with `@firebase/eslint-plugin-security-rules` |
| `npm run build` | Build production static SPA bundle into `dist/` |

## Workflow Notes

- Read `PROJECT_PROGRESS.md` to track completed phases and pending items.
- Keep `firebase-blueprint.json`, `src/lib/validation/schemas.ts`, and `firestore.rules` synchronized whenever a Firestore entity changes.
- Re-run `npm run lint:rules` after every edit to `firestore.rules`.
- Keep CesiumJS, MapLibre GL JS, and Three.js out of the homepage bundle.
