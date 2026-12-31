import { z } from 'zod';

/**
 * Validation constants synced verbatim with firebase-blueprint.json
 * and firestore.rules.
 */
export const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const idSchema = z.string().min(1).max(128).regex(ID_PATTERN, 'Invalid identifier format');
export const slugSchema = z.string().min(2).max(120).regex(SLUG_PATTERN, 'Use lowercase kebab-case');
export const latitudeSchema = z.number().min(-90).max(90);
export const longitudeSchema = z.number().min(-180).max(180);

export const safeMediaUrlSchema = z
  .string()
  .max(500)
  .refine(
    (val) => val === '' || val.startsWith('https://') || val.startsWith('http://') || val.startsWith('/'),
    'URL must begin with https://, http://, or /',
  );

export const savedTripInputSchema = z.object({
  name: z.string().trim().min(1, 'Trip name is required').max(120, 'Trip name is too long'),
  destinationIds: z.array(idSchema).max(30, 'Maximum 30 destinations per saved trip'),
});

export const userProfileUpdateSchema = z.object({
  displayName: z.string().trim().min(1, 'Display name is required').max(100),
  photoURL: z
    .string()
    .max(500)
    .refine(
      (val) => val === '' || val.startsWith('https://') || val.startsWith('http://'),
      'Photo URL must begin with https:// or http://',
    )
    .optional(),
});
