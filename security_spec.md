# Security Specification — Jharkhand 3D Explorer (Phase 0 TDD)

## 1. Data Invariants

1. **Global Default Deny**: Any unmatched path or operation returns `PERMISSION_DENIED`.
2. **Administrator Authority**: Only verified administrators listed in `/admins/{uid}` (or the bootstrapped project-owner email when `request.auth.token.email_verified == true`) may create, update, delete, verify, or publish official content (`districts`, `destinations`, `facilities`, `dataSources`, `destinationMedia`, `destinationModels`).
3. **Public Read Isolation**: Unauthenticated and ordinary authenticated users may read only `publicationStatus == 'published'` districts/destinations, `status == 'published'` 3D models, and `isActive == true && verificationStatus == 'verified'` facilities. Drafts and unverified items are denied.
4. **PII Isolation**: `/userProfiles/{uid}` is readable and writable exclusively by the owning verified user (`request.auth.uid == uid`) or an administrator. No blanket `isSignedIn()` reads exist.
5. **Trip Ownership**: `/savedTrips/{tripId}` is readable, listable, updatable, and deletable exclusively by the user whose `uid` equals `resource.data.userId` (or an admin). `userId` and `createdAt` are immutable after creation.
6. **Parent Reference Integrity**: Creating a destination, facility, media item, or 3D model requires the referenced parent (`districtId` or `destinationId`) to exist via `exists()`.
7. **Strict Keys & Types**: Every write checks `keys().hasAll(...) && keys().hasOnly(...)` (on create) or `affectedKeys().hasOnly(...)` (on update), validates string lengths, array sizes, coordinate bounds (`-90..90`, `-180..180`), and server timestamps (`request.time`).
8. **Out-of-Band Admin Allowlist**: Client SDKs can never write to `/admins/{adminUid}`.

## 2. The "Dirty Dozen" Adversarial Payloads

| # | Target Path | Attack Payload / Scenario | Expected Result |
| --- | --- | --- | --- |
| 1 | `/admins/attacker` | Self-grant admin entry `{ uid: "attacker", createdAt: serverTimestamp }` | `PERMISSION_DENIED` |
| 2 | `/userProfiles/alice` | Bob tries `get` / `update` on Alice's profile | `PERMISSION_DENIED` |
| 3 | `/userProfiles/bob` | Bob injects shadow field `{ isAdmin: true, role: "admin" }` on create | `PERMISSION_DENIED` |
| 4 | `/userProfiles/bob` | Bob spoofs `uid: "alice"` during profile creation | `PERMISSION_DENIED` |
| 5 | `/destinations/fake-1` | Non-admin creates destination with valid schema | `PERMISSION_DENIED` |
| 6 | `/destinations/draft-1` | Public user reads/lists draft destination (`publicationStatus: "draft"`) | `PERMISSION_DENIED` |
| 7 | `/destinations/bad-coords` | Admin attempts destination with `latitude: 120` (out of WGS84 range) | `PERMISSION_DENIED` |
| 8 | `/destinations/orphan-1` | Admin creates destination pointing to non-existent `districtId` | `PERMISSION_DENIED` |
| 9 | `/destinations/unverified-pub` | Admin sets `publicationStatus: "published"` while `verificationStatus: "unverified"` | `PERMISSION_DENIED` |
| 10 | `/savedTrips/trip-1` | Bob reads Alice's trip or lists `/savedTrips` without `where('userId','==',bob)` | `PERMISSION_DENIED` |
| 11 | `/savedTrips/trip-1` | Alice updates `userId` or `createdAt` on her existing trip | `PERMISSION_DENIED` |
| 12 | `/savedTrips/poison-id` | Alice sends 200-char ID or 100-item `destinationIds` array or `isVerified: true` ghost field | `PERMISSION_DENIED` |

## 3. Red Team Audit Matrix

- **Identity Spoofing**: Closed via `request.auth.uid == uid` / `incoming().userId == request.auth.uid` and immutable owner fields.
- **Email Spoofing**: Closed via `request.auth.token.email_verified == true` alongside exact email match.
- **Shadow Update Test**: Closed via `keys().hasOnly(...)` on create and `diff(existing()).affectedKeys().hasOnly(...)` on update, wrapped in `isValid[Entity](incoming())`.
- **PII Blanket Test**: Closed — `/userProfiles/{uid}` forbids non-owner reads.
- **Query Trust Test**: Closed — every `allow list` validates `resource.data` directly against ownership or published status.
- **Value Poisoning Test**: Closed — every string has `.size()` bounds, arrays have `.size() <= MAX` plus type check on element 0, numbers check min/max ranges, timestamps require `request.time`.
