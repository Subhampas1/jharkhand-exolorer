# Security Model — Jharkhand 3D Explorer

See `security_spec.md` for the full Phase 0 Dirty Dozen attack catalog and Red Team audit matrix.

## Key Safeguards

- **Default Deny**: `firestore.rules` starts with `match /{document=**} { allow read, write: if false; }`.
- **No Client-Trusted Roles**: Admin authorization never trusts `localStorage` or editable profile fields. It checks the out-of-band `/admins/{uid}` allowlist (and the verified owner email `request.auth.token.email_verified == true`).
- **Publishing Gate**: Districts and destinations cannot be saved with `publicationStatus == 'published'` unless `verificationStatus == 'verified'`.
- **PII Isolation**: `/userProfiles/{uid}` is readable only by the owning user or an admin; `/savedTrips/{tripId}` enforces `resource.data.userId == request.auth.uid` on both `get` and `list`.
- **Input & URL Hardening**: Every write enforces `keys().hasAll(...) && keys().hasOnly(...)` (on create) or `affectedKeys().hasOnly(...)` (on update), WGS84 coordinate bounds, string/array size limits, server timestamps (`request.time`), and safe URL prefixes (`https://`, `http://`, or `/`).
- **Zero Secrets in Bundles**: Only public Firebase Web SDK configuration lives in `firebase-applet-config.json`. Never commit service-account JSON files or Firebase Admin credentials.
- **Rules Linting**: Run `npm run lint:rules` after every rule change before deploying.

*Users should always review and test generated rules in the Firebase Emulator Suite (`firestore.rules.test.ts`) before broad public rollout.*
