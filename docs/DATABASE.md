# Database Design — Cloud Firestore

Source of truth for data modeling: `firebase-blueprint.json`
Deployed security rules: `firestore.rules`
Composite indexes: `firestore.indexes.json`

## Collections (9)

1. **`/admins/{adminUid}`** — Out-of-band administrator UID allowlist (console-managed only; client writes denied).
2. **`/userProfiles/{uid}`** — Private user account profiles (`uid`, `displayName`, `email`, `photoURL`, timestamps). Strictly isolated to owner or admin.
3. **`/districts/{districtId}`** — Districts of Jharkhand (pilot scope: Ranchi, Deoghar, East Singhbhum; expandable to all 24). Public reads allowed only when `publicationStatus == 'published'`.
4. **`/destinations/{destinationId}`** — Tourist destinations with coordinates, category, visiting guidance, `modelStatus`, provenance `sourceReferences`, `verificationStatus`, and `publicationStatus`. Publishing requires `verificationStatus == 'verified'`.
5. **`/facilities/{facilityId}`** — Nearby visitor infrastructure (`hospital`, `hotel`, `railway_station`, `airport`, `bus_station`, `atm`, `petrol_pump`, `restaurant`, `parking`, `police_station`). Public reads allowed only when `isActive == true && verificationStatus == 'verified'`.
6. **`/dataSources/{sourceId}`** — Source provenance URLs, license terms, and required attributions.
7. **`/destinationMedia/{mediaId}`** — Attributed photos/media linked to destinations (parent existence verified on write).
8. **`/destinationModels/{modelId}`** — Registry for verified GLB/glTF 3D landmark assets.
9. **`/savedTrips/{tripId}`** — User-owned trip itineraries (bounded to max 30 destination IDs).

## Geospatial Querying (Spark-Friendly)

- Retrieve bounded district-scoped records (`where('districtId', '==', ...)` with `limit(...)`).
- Compute straight-line (great-circle) distances client-side with `calculateHaversineDistanceKm()` in `src/lib/geo/haversine.ts`.
- Always label straight-line distances explicitly as approximate straight-line distances (never driving distances).
- Provide external navigation via OpenStreetMap directions URLs (`buildOpenStreetMapDirectionsUrl`).
