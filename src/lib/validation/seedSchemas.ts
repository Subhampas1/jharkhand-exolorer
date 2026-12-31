import { z } from 'zod';
import {
  idSchema,
  latitudeSchema,
  longitudeSchema,
  safeMediaUrlSchema,
  slugSchema,
} from './schemas';

export const publicationStatusSchema = z.enum(['draft', 'published', 'archived']);
export const verificationStatusSchema = z.enum([
  'unverified',
  'pending_review',
  'verified',
  'deprecated',
]);

export const districtSeedSchema = z
  .object({
    id: idSchema,
    name: z.string().trim().min(2).max(80),
    slug: slugSchema.max(80),
    division: z.string().trim().min(2).max(80),
    shortDescription: z.string().trim().max(300),
    description: z.string().trim().max(4000),
    centerLatitude: latitudeSchema.optional(),
    centerLongitude: longitudeSchema.optional(),
    boundaryGeoJSON: z.string().max(500000).optional(),
    coverImage: safeMediaUrlSchema.optional(),
    destinationCount: z.number().int().min(0).max(10000),
    publicationStatus: publicationStatusSchema,
    verificationStatus: verificationStatusSchema,
    sourceReferences: z.array(idSchema).max(20),
  })
  .refine(
    (d) => d.publicationStatus !== 'published' || d.verificationStatus === 'verified',
    'Published districts must have verificationStatus set to "verified"',
  );

export const destinationSeedSchema = z
  .object({
    id: idSchema,
    name: z.string().trim().min(2).max(120),
    slug: slugSchema,
    districtId: idSchema,
    city: z.string().trim().max(100).optional(),
    category: z.enum([
      'waterfall',
      'temple',
      'heritage',
      'monument',
      'lake',
      'park',
      'wildlife',
      'hill_station',
      'viewpoint',
      'other',
    ]),
    shortDescription: z.string().trim().max(300),
    description: z.string().trim().max(8000),
    latitude: latitudeSchema,
    longitude: longitudeSchema,
    address: z.string().trim().max(300).optional(),
    coverImage: safeMediaUrlSchema.optional(),
    gallery: z.array(safeMediaUrlSchema).max(20).optional(),
    bestVisitingSeason: z.string().trim().max(200).optional(),
    openingHours: z.string().trim().max(300).optional(),
    entryFee: z.string().trim().max(200).optional(),
    estimatedVisitDuration: z.string().trim().max(100).optional(),
    accessibilityInformation: z.string().trim().max(500).optional(),
    visitorGuidelines: z.string().trim().max(1000).optional(),
    modelUrl: z.string().max(500).url().optional(),
    modelStatus: z.enum(['none', 'coming_soon', 'draft', 'available']),
    publicationStatus: publicationStatusSchema,
    verificationStatus: verificationStatusSchema,
    sourceReferences: z.array(idSchema).max(20),
  })
  .refine(
    (d) => d.publicationStatus !== 'published' || d.verificationStatus === 'verified',
    'Published destinations must have verificationStatus set to "verified"',
  );

export const facilitySeedSchema = z.object({
  id: idSchema,
  name: z.string().trim().min(2).max(150),
  category: z.enum([
    'hospital',
    'hotel',
    'railway_station',
    'airport',
    'bus_station',
    'atm',
    'petrol_pump',
    'restaurant',
    'parking',
    'police_station',
  ]),
  districtId: idSchema,
  latitude: latitudeSchema,
  longitude: longitudeSchema,
  address: z.string().trim().max(300).optional(),
  phone: z.string().trim().max(40).optional(),
  website: z.string().max(500).url().optional(),
  openingHours: z.string().trim().max(300).optional(),
  verificationStatus: verificationStatusSchema,
  sourceReferences: z.array(idSchema).max(20),
  isActive: z.boolean(),
});

export const seedBundleSchema = z.object({
  districts: z.array(districtSeedSchema).max(24).default([]),
  destinations: z.array(destinationSeedSchema).max(500).default([]),
  facilities: z.array(facilitySeedSchema).max(2000).default([]),
});

export type SeedBundle = z.infer<typeof seedBundleSchema>;
