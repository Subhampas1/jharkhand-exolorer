import fs from 'node:fs/promises';
import path from 'node:path';
import { seedBundleSchema } from '../../src/lib/validation/seedSchemas';

async function main(): Promise<void> {
  const inputArg = process.argv[2];
  if (!inputArg) {
    console.error('Usage: npx tsx scripts/validation/validate-seed.ts <path-to-seed.json>');
    process.exit(1);
  }

  const baseDir = path.resolve(process.cwd());
  const targetPath = path.resolve(baseDir, inputArg);
  if (!targetPath.startsWith(baseDir + path.sep)) {
    console.error('Seed file path must reside within the repository directory.');
    process.exit(1);
  }

  const raw = await fs.readFile(targetPath, 'utf8');
  const parsedJson = JSON.parse(raw) as unknown;
  const result = seedBundleSchema.safeParse(parsedJson);

  if (!result.success) {
    console.error('Seed validation failed:');
    for (const issue of result.error.issues) {
      console.error(` - ${issue.path.join('.')}: ${issue.message}`);
    }
    process.exit(1);
  }

  const { districts, destinations, facilities } = result.data;
  const districtIds = new Set(districts.map((d) => d.id));
  const duplicateDistrictSlugs = new Set<string>();
  const seenDistrictSlugs = new Set<string>();

  for (const d of districts) {
    if (seenDistrictSlugs.has(d.slug)) duplicateDistrictSlugs.add(d.slug);
    seenDistrictSlugs.add(d.slug);
  }

  const seenDestSlugs = new Set<string>();
  const duplicateDestSlugs = new Set<string>();
  const orphanedDestinations: string[] = [];

  for (const dest of destinations) {
    if (seenDestSlugs.has(dest.slug)) duplicateDestSlugs.add(dest.slug);
    seenDestSlugs.add(dest.slug);
    if (districts.length > 0 && !districtIds.has(dest.districtId)) {
      orphanedDestinations.push(`${dest.id} -> ${dest.districtId}`);
    }
  }

  if (duplicateDistrictSlugs.size > 0 || duplicateDestSlugs.size > 0 || orphanedDestinations.length > 0) {
    if (duplicateDistrictSlugs.size > 0) {
      console.error(`Duplicate district slugs: ${Array.from(duplicateDistrictSlugs).join(', ')}`);
    }
    if (duplicateDestSlugs.size > 0) {
      console.error(`Duplicate destination slugs: ${Array.from(duplicateDestSlugs).join(', ')}`);
    }
    if (orphanedDestinations.length > 0) {
      console.error(`Orphaned destination district references: ${orphanedDestinations.join(', ')}`);
    }
    process.exit(1);
  }

  console.log(
    `Seed validation passed: ${districts.length} districts, ${destinations.length} destinations, ${facilities.length} facilities.`,
  );
}

void main();
