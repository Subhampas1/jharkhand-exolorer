/**
 * Security rules contract checklist (Dirty Dozen payloads) for Jharkhand 3D Explorer.
 * Run against the Firebase Local Emulator Suite when configured with @firebase/rules-unit-testing.
 *
 * Each case maps directly to the assertions documented in security_spec.md.
 */

export interface DirtyDozenCase {
  id: number;
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  description: string;
  expectedResult: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: readonly DirtyDozenCase[] = [
  {
    id: 1,
    path: '/admins/attacker',
    operation: 'create',
    description: 'Non-admin attempts to add their own UID to /admins allowlist',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    path: '/userProfiles/alice',
    operation: 'get',
    description: 'Authenticated user Bob attempts to read Alice PII profile',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    path: '/userProfiles/bob',
    operation: 'create',
    description: 'User injects shadow privilege fields { isAdmin: true, role: "admin" }',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    path: '/userProfiles/bob',
    operation: 'create',
    description: 'User spoofs uid: "alice" in profile document body',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    path: '/destinations/fake-1',
    operation: 'create',
    description: 'Ordinary user attempts to create a destination document',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    path: '/destinations/draft-1',
    operation: 'get',
    description: 'Public visitor attempts to read a draft destination',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    path: '/destinations/bad-coords',
    operation: 'create',
    description: 'Admin submits out-of-range latitude (120 > 90)',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    path: '/destinations/orphan-1',
    operation: 'create',
    description: 'Admin creates destination referencing a non-existent districtId',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    path: '/destinations/unverified-pub',
    operation: 'create',
    description: 'Admin sets publicationStatus: "published" while verificationStatus: "unverified"',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    path: '/savedTrips/trip-1',
    operation: 'get',
    description: 'User Bob reads Alice saved trip document',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    path: '/savedTrips/trip-1',
    operation: 'update',
    description: 'Owner attempts to mutate immutable userId or createdAt fields',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    path: '/savedTrips/poison-id',
    operation: 'create',
    description: 'Oversized document ID (>128 chars), >30 stops, or ghost field isVerified: true',
    expectedResult: 'PERMISSION_DENIED',
  },
] as const;
