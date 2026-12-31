import {
  collection,
  doc,
  getCountFromServer,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
  getDoc,
} from 'firebase/firestore';
import { db } from '../config';
import { handleFirestoreError, OperationType } from '../errors';
import type { Destination, District, Facility } from '../../../types/domain';

const DEFAULT_PAGE_LIMIT = 24;

export interface CatalogCounts {
  districtsTotal: number;
  districtsPublished: number;
  destinationsTotal: number;
  destinationsPublished: number;
  destinationsUnverified: number;
  facilitiesTotal: number;
}

export async function listPublishedDistricts(pageLimit = DEFAULT_PAGE_LIMIT): Promise<District[]> {
  const path = 'districts';
  try {
    const q = query(
      collection(db, path),
      where('publicationStatus', '==', 'published'),
      orderBy('name', 'asc'),
      limit(Math.min(pageLimit, 50)),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as District);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listAllDistrictsForAdmin(pageLimit = 50): Promise<District[]> {
  const path = 'districts';
  try {
    const q = query(collection(db, path), orderBy('name', 'asc'), limit(Math.min(pageLimit, 50)));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as District);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listPublishedDestinations(
  options: { districtId?: string; pageLimit?: number } = {},
): Promise<Destination[]> {
  const path = 'destinations';
  const maxItems = Math.min(options.pageLimit ?? DEFAULT_PAGE_LIMIT, 50);

  try {
    const constraints = [where('publicationStatus', '==', 'published')];
    if (options.districtId) {
      constraints.push(where('districtId', '==', options.districtId));
    }
    const q = query(collection(db, path), ...constraints, orderBy('name', 'asc'), limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as Destination);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function getPublishedDistrictBySlug(slug: string): Promise<District | null> {
  const path = 'districts';
  try {
    const q = query(
      collection(db, path),
      where('publicationStatus', '==', 'published'),
      where('slug', '==', slug),
      limit(1),
    );
    const snap = await getDocs(q);
    if (snap.empty) return null;
    return snap.docs[0].data() as District;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function getPublishedDestinationBySlug(slug: string): Promise<Destination | null> {
  const path = 'destinations';
  try {
    const q = query(
      collection(db, path),
      where('publicationStatus', '==', 'published'),
      where('slug', '==', slug),
      limit(1),
    );
    const snap = await getDocs(q);
    if (snap.empty) return null;
    return snap.docs[0].data() as Destination;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listVerifiedFacilitiesForDistrict(
  districtId: string,
  pageLimit = 50,
): Promise<Facility[]> {
  const path = 'facilities';
  try {
    const q = query(
      collection(db, path),
      where('isActive', '==', true),
      where('verificationStatus', '==', 'verified'),
      where('districtId', '==', districtId),
      limit(Math.min(pageLimit, 50)),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as Facility);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function getAdminCatalogCounts(): Promise<CatalogCounts> {
  try {
    const [
      districtsTotal,
      districtsPublished,
      destinationsTotal,
      destinationsPublished,
      destinationsUnverified,
      facilitiesTotal,
    ] = await Promise.all([
      getCountFromServer(collection(db, 'districts')),
      getCountFromServer(query(collection(db, 'districts'), where('publicationStatus', '==', 'published'))),
      getCountFromServer(collection(db, 'destinations')),
      getCountFromServer(query(collection(db, 'destinations'), where('publicationStatus', '==', 'published'))),
      getCountFromServer(query(collection(db, 'destinations'), where('verificationStatus', '==', 'unverified'))),
      getCountFromServer(collection(db, 'facilities')),
    ]);

    return {
      districtsTotal: districtsTotal.data().count,
      districtsPublished: districtsPublished.data().count,
      destinationsTotal: destinationsTotal.data().count,
      destinationsPublished: destinationsPublished.data().count,
      destinationsUnverified: destinationsUnverified.data().count,
      facilitiesTotal: facilitiesTotal.data().count,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'catalog/counts');
  }
}

export interface PilotDistrictSeedDraft {
  id: string;
  name: string;
  slug: string;
  division: string;
  shortDescription: string;
  description: string;
}

/**
 * Pilot district draft skeletons ONLY — intentionally contains zero fabricated
 * coordinates, zero invented destination counts, and marks every record as
 * draft + unverified until reviewed against authoritative sources.
 */
export const PILOT_DISTRICT_DRAFTS: readonly PilotDistrictSeedDraft[] = [
  {
    id: 'ranchi',
    name: 'Ranchi',
    slug: 'ranchi',
    division: 'South Chotanagpur',
    shortDescription: 'Pilot district draft awaiting verified boundary GeoJSON and source attribution.',
    description:
      'Draft record for Ranchi district created in Phase 2. Geographical boundaries, coordinates, and destination details must be verified against official sources before publishing.',
  },
  {
    id: 'deoghar',
    name: 'Deoghar',
    slug: 'deoghar',
    division: 'Santhal Pargana',
    shortDescription: 'Pilot district draft awaiting verified boundary GeoJSON and source attribution.',
    description:
      'Draft record for Deoghar district created in Phase 2. Geographical boundaries, coordinates, and destination details must be verified against official sources before publishing.',
  },
  {
    id: 'east-singhbhum',
    name: 'East Singhbhum',
    slug: 'east-singhbhum',
    division: 'Kolhan',
    shortDescription: 'Pilot district draft awaiting verified boundary GeoJSON and source attribution.',
    description:
      'Draft record for East Singhbhum district created in Phase 2. Geographical boundaries, coordinates, and destination details must be verified against official sources before publishing.',
  },
] as const;

export async function initializePilotDistrictDrafts(): Promise<{ created: number; skipped: number }> {
  const path = 'districts';
  let created = 0;
  let skipped = 0;

  try {
    const batch = writeBatch(db);

    for (const draft of PILOT_DISTRICT_DRAFTS) {
      const ref = doc(db, path, draft.id);
      const existing = await getDoc(ref);
      if (existing.exists()) {
        skipped += 1;
        continue;
      }

      batch.set(ref, {
        id: draft.id,
        name: draft.name,
        slug: draft.slug,
        division: draft.division,
        shortDescription: draft.shortDescription,
        description: draft.description,
        destinationCount: 0,
        publicationStatus: 'draft',
        verificationStatus: 'unverified',
        sourceReferences: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      created += 1;
    }

    if (created > 0) {
      await batch.commit();
    }

    return { created, skipped };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function upsertDistrictDraft(draft: PilotDistrictSeedDraft): Promise<void> {
  const path = `districts/${draft.id}`;
  try {
    const ref = doc(db, 'districts', draft.id);
    const existing = await getDoc(ref);
    if (existing.exists()) {
      return;
    }
    await setDoc(ref, {
      id: draft.id,
      name: draft.name,
      slug: draft.slug,
      division: draft.division,
      shortDescription: draft.shortDescription,
      description: draft.description,
      destinationCount: 0,
      publicationStatus: 'draft',
      verificationStatus: 'unverified',
      sourceReferences: [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
