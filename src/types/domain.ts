export type PublicationStatus = 'draft' | 'published' | 'archived';

export type VerificationStatus =
  | 'unverified'
  | 'pending_review'
  | 'verified'
  | 'deprecated';

export type DestinationCategory =
  | 'waterfall'
  | 'temple'
  | 'heritage'
  | 'monument'
  | 'lake'
  | 'park'
  | 'wildlife'
  | 'hill_station'
  | 'viewpoint'
  | 'other';

export type FacilityCategory =
  | 'hospital'
  | 'hotel'
  | 'railway_station'
  | 'airport'
  | 'bus_station'
  | 'atm'
  | 'petrol_pump'
  | 'restaurant'
  | 'parking'
  | 'police_station';

export interface District {
  id: string;
  name: string;
  slug: string;
  division: string;
  shortDescription: string;
  description: string;
  centerLatitude?: number;
  centerLongitude?: number;
  boundaryGeoJSON?: string;
  coverImage?: string;
  destinationCount: number;
  publicationStatus: PublicationStatus;
  verificationStatus: VerificationStatus;
  sourceReferences: string[];
  createdAt: unknown;
  updatedAt: unknown;
}

export interface Destination {
  id: string;
  name: string;
  slug: string;
  districtId: string;
  city?: string;
  category: DestinationCategory;
  shortDescription: string;
  description: string;
  latitude: number;
  longitude: number;
  address?: string;
  coverImage?: string;
  gallery?: string[];
  bestVisitingSeason?: string;
  openingHours?: string;
  entryFee?: string;
  estimatedVisitDuration?: string;
  accessibilityInformation?: string;
  visitorGuidelines?: string;
  modelUrl?: string;
  modelStatus: 'none' | 'coming_soon' | 'draft' | 'available';
  publicationStatus: PublicationStatus;
  verificationStatus: VerificationStatus;
  sourceReferences: string[];
  lastVerifiedAt?: unknown;
  createdAt: unknown;
  updatedAt: unknown;
}

export interface Facility {
  id: string;
  name: string;
  category: FacilityCategory;
  districtId: string;
  latitude: number;
  longitude: number;
  address?: string;
  phone?: string;
  website?: string;
  openingHours?: string;
  verificationStatus: VerificationStatus;
  sourceReferences: string[];
  lastVerifiedAt?: unknown;
  isActive: boolean;
}

export interface SavedTrip {
  id: string;
  userId: string;
  name: string;
  destinationIds: string[];
  createdAt: unknown;
  updatedAt: unknown;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  createdAt: unknown;
  updatedAt: unknown;
}
