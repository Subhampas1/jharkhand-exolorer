# Architecture — Jharkhand 3D Explorer

## Stack & Free-Tier Discipline

- **Frontend**: React 19, TypeScript (strict mode), Tailwind CSS v4, Lucide React
- **Runtime / Hosting**: Vite static export (`dist/`) compatible with **Firebase Hosting (Spark plan)**; local dev server runs via Express + Vite (`server.ts`) on port `3000`.
- **Backend Services**: Firebase Authentication (Google sign-in) and Cloud Firestore (`ai-studio-jharkhand3dexplo-daa53655-224f-4eb2-b045-5a01ea5e22a2`).
- **Strictly Free**: No Blaze plan, no Cloud Functions, no paid Google Maps / geocoding / routing APIs, no separate SQL backend.

> **Runtime Note**: The hosted preview environment uses Vite + React 19 + Express rather than Next.js. All routes (`/`, `/explore`, `/districts`, `/destinations`, `/plan`, `/about`, `/login`, `/register`, `/profile`, `/admin`) use client-side SPA routing with Firebase Hosting `** -> /index.html` rewrites so no SSR server is required.

## Directory Layout

- `src/app/` — Root page router (`page.tsx`).
- `src/components/` — Reusable UI primitives (`Button`, `EditorialImage`, `ErrorBoundary`) and shared layout (`SiteHeader`, `SiteFooter`).
- `src/features/` — Feature modules (`authentication/`, `home/`, `pages/`). Future phases add `geography/`, `districts/`, `destinations/`, `facilities/`, `trip-planner/`, and `administration/`.
- `src/lib/firebase/` — Firebase SDK initialization and structured Firestore error handling.
- `src/lib/geo/` — Pure Haversine straight-line distance calculation and OpenStreetMap directions URL builder.
- `src/lib/validation/` — Zod schemas synchronized with `firebase-blueprint.json` and `firestore.rules`.
- `src/hooks/` — Client-side navigation hook (`usePathname`).
- `src/types/` — Shared strict TypeScript domain types.
- `firebase-blueprint.json`, `firestore.rules`, `firestore.indexes.json`, `firebase.json` — Database blueprint, hardened rules, composite indexes, and Spark Hosting config.

## Lazy-Loaded Geospatial & 3D Strategy

No heavy mapping or 3D packages are imported on the homepage:
- **MapLibre GL JS** & **CesiumJS** will be dynamically imported solely inside `/explore` (Phase 4).
- **Three.js** will be dynamically imported solely inside `/destinations/[slug]/3d` when a verified `.glb`/`.gltf` model exists (Phase 6).
