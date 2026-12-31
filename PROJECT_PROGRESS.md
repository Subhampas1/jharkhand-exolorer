# Jharkhand 3D Explorer — Project Progress

## Current Status: Phase D — 3D Globe & Terrain Exploration with CesiumJS (Completed)

### Completed (Phase 1)
- [x] Provisioned Firebase project (`gen-lang-client-0495475682`) and Firestore database (`ai-studio-jharkhand3dexplo-daa53655-224f-4eb2-b045-5a01ea5e22a2`) compatible with the free Spark plan.
- [x] Configured Firebase Hosting static SPA export (`firebase.json` -> `dist/`).
- [x] Authored `firebase-blueprint.json`, `security_spec.md`, `firestore.rules.test.ts`, `firestore.indexes.json`, and deployed hardened `firestore.rules`.
- [x] Built cinematic geographical exploration design system (`#101B19`, `#D7C9A5`, `#263C45`, `#E9E7DF`), responsive header/footer, homepage, pilot preview modal, and SPA routes.

### Completed (Phase 2)
- [x] Upgraded `FirebaseProvider` with Google sign-in (`signInWithPopup`), email/password registration, sign-in, password reset, email verification resend, and safe human-readable error mapping (`auth/operation-not-allowed` guidance included).
- [x] Built `AuthFormView` (`/login`, `/register`) supporting Sign In, Register, and Reset Password modes without SMS phone auth.
- [x] Built `userProfiles` Firestore repository (`src/lib/firebase/repositories/userProfiles.ts`) and editable `ProfilePanel` (`/profile`) with Zod validation synced to `firestore.rules`.
- [x] Built bounded Firestore catalog repository (`src/lib/firebase/repositories/catalog.ts`) with `getCountFromServer` aggregate counts and explicit one-time `initializePilotDistrictDrafts()` (strictly `draft` + `unverified`, zero fabricated coordinates or stats).
- [x] Built strict seed validation schemas (`src/lib/validation/seedSchemas.ts`), CLI validator (`scripts/validation/validate-seed.ts`), and unverified draft template (`scripts/seed/pilot-districts.draft.json`).
- [x] Upgraded `/admin` into `DatabaseBootstrapPanel` showing live Firestore counts, draft bootstrap action, and Firestore collection posture overview.

### Completed (Phase A)
- [x] Applied cinematic editorial design system (`Manrope` + `Fraunces`, earth/forest palette, zero static pill clutter).
- [x] Built reusable UI primitives (`Button`, `EditorialImage`, `StatusNotice`, `EmptyState`, `Skeleton`).
- [x] Built transparent-over-hero `SiteHeader` with mobile drawer, `SiteFooter`, and `SearchModal`.
- [x] Built homepage editorial sections with generated Jharkhand plateau and pilot district landscape photography.

### Completed (Phase B)
- [x] Extended Firestore catalog repository with bounded `getPublishedDistrictBySlug` and `getPublishedDestinationBySlug` queries.
- [x] Expanded research target index (`ALL_RESEARCH_DESTINATIONS`) covering all 13 pilot destination targets with strict category enums and human-readable `categoryLabel`.
- [x] Built `/districts` (`DistrictsDirectoryPage`) with live Firestore fetch + unverified pilot fallback, search, division filters, loading skeletons, and empty/error states.
- [x] Built `/districts/[slug]` (`DistrictDetailPage`) with editorial hero, categories overview, Phase C map slot, and published/target destination cards.
- [x] Built `/destinations` (`DestinationsDirectoryPage`) with district filter, category filter, debounced search, sorting (`A–Z`, `District`, `Category`), and `Load more` pagination.
- [x] Built `/destinations/[slug]` (`DestinationDetailPage`) with editorial hero, disabled `3D model coming soon` button until verified GLB is available, verified info table (`Not yet verified` for missing fields), Phase C map slot, Phase F nearby facilities notice, and related destinations.
- [x] Upgraded `SearchModal` to search all 13 research targets and cache live published Firestore records once on open (zero reads per keystroke).
- [x] Routed `/destinations/[slug]/3d` to a clean Phase E planned notice.

### Completed (Phase C)
- [x] Installed `maplibre-gl` (v6) with Vite-bundled worker (`setWorkerUrl`) and dark editorial control styling.
- [x] Added safe GeoJSON boundary parsing/validation (`src/lib/geo/validation.ts`) and free, keyless basemap presets (`src/lib/geo/mapStyles.ts`: OpenFreeMap Fiord, Dark, Liberty + OpenTopoMap contours with full attribution).
- [x] Built lazy-loaded `ExploreMapCanvas` (`src/features/explore/ExploreMapCanvas.tsx`) with GeoJSON district boundaries, category-colored destination markers, toggleable verified facilities, safe `setText()` hover tooltips, WebGL error fallback, and smooth camera transitions.
- [x] Built full-viewport `/explore` (`ExplorePage`) with collapsible floating control panel, basemap switcher, layer toggles, category filter, optional user geolocation (`Locate me`), `2D Map` / `3D Globe` mode switch, and right-side contextual selection drawer.
- [x] Built lazy-loaded `EmbeddedLocationMap` (`src/components/map/EmbeddedLocationMap.tsx`) integrated into `DistrictDetailPage` and `DestinationDetailPage` for verified Firestore records.
- [x] Fixed `usePathname` query parameter handling so `/explore?district=<slug>` and `/explore?destination=<slug>` deep-link cleanly.

### Completed (Phase D)
- [x] Installed `cesium` (v1.148) with a native Vite plugin serving `/cesiumStatic/` (`Assets`, `Workers`, `Widgets`, `ThirdParty`) in dev with path-traversal protection and copying them into `dist/cesiumStatic/` on build.
- [x] Added keyless imagery presets and camera presets (`src/lib/geo/globeConfig.ts`: Satellite via Esri World Imagery, Topographic via OpenTopoMap, OpenStreetMap; `Earth`, `India`, `Jharkhand`, `Plateau Tilt`).
- [x] Built lazy-loaded `CesiumGlobeCanvas` (`src/features/explore/CesiumGlobeCanvas.tsx`) with Earth-to-Jharkhand orbital flight (respects `prefers-reduced-motion`), toggleable keyless ArcGIS 3D elevation terrain with `EllipsoidTerrainProvider` fallback, draped GeoJSON district boundaries, clickable Firestore destination/facility entities, WebGL error fallback, and clean viewer teardown.
- [x] Integrated real **3D Globe** mode toggle (plus `?mode=3d` support) into `/explore` alongside shared layers, category filters, and the contextual selection drawer.

### Pending Phases
- **Phase E** — Lazy-loaded Three.js GLB/glTF landmark viewer on `/destinations/[slug]/3d`.
- **Phase F** — Nearby facilities discovery, Haversine distance sorting, external OpenStreetMap directions, and trip planner (`/plan`).
- **Phase G** — Full Admin CMS (`/admin`) for districts, destinations, facilities, verification, publishing, security audit, and deploy readiness.

### Manual Action Note
- To test Email/Password sign-in live, enable **Authentication → Sign-in method → Email/Password** in the Firebase Console (Google Sign-In is already active).
