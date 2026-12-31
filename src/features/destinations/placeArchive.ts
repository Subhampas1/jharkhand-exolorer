import { PLACE_ARCHIVE_NATURE } from './placeArchiveNature';
import { PLACE_ARCHIVE_HERITAGE } from './placeArchiveHeritage';
import {
  PLACE_COLLECTIONS,
  PLACE_THEMES,
  type PlaceCollectionGroup,
  type PlaceDossier,
  type PlaceThemeId,
} from './placeThemes';
import type { DestinationCategory } from '../../types/domain';

export const PLACE_ARCHIVE: Record<string, PlaceDossier> = {
  ...PLACE_ARCHIVE_NATURE,
  ...PLACE_ARCHIVE_HERITAGE,
};

function fallbackThemeForCategory(category: DestinationCategory): {
  group: PlaceCollectionGroup;
  theme: PlaceThemeId;
} {
  switch (category) {
    case 'waterfall':
      return { group: 'waterfalls-valleys', theme: 'waterfall' };
    case 'hill_station':
    case 'viewpoint':
      return { group: 'hills-peaks', theme: 'hill' };
    case 'lake':
    case 'park':
      return { group: 'dams-lakes-parks', theme: 'lake' };
    case 'wildlife':
      return { group: 'wildlife-forests', theme: 'wildlife' };
    case 'temple':
      return { group: 'temples-pilgrimage', theme: 'temple' };
    default:
      return { group: 'historical-archaeological', theme: 'heritage' };
  }
}

export function getPlaceDossier(place: {
  slug: string;
  name: string;
  districtName: string;
  division: string;
  category: DestinationCategory;
  categoryLabel: string;
  summary: string;
}): PlaceDossier {
  const existing = PLACE_ARCHIVE[place.slug];
  if (existing) return existing;

  const fallback = fallbackThemeForCategory(place.category);
  const collectionMeta = PLACE_COLLECTIONS.find((c) => c.id === fallback.group);

  return {
    group: fallback.group,
    theme: fallback.theme,
    era: `${place.division} Heritage`,
    tagline: place.summary,
    famousFor: place.summary,
    history: `${place.name} lies in the ${place.districtName} district of ${place.division} division in Jharkhand. ${place.summary} Part of the region’s ${collectionMeta?.label.toLowerCase() ?? 'scenic heritage'} circuit, it draws visitors seeking authentic landscapes and living local history.`,
    highlights: [
      `Signature ${place.categoryLabel.toLowerCase()} destination in ${place.districtName}`,
      `Set within the ${place.division} division plateau landscape`,
      `Paired smoothly with nearby ${collectionMeta?.shortLabel.toLowerCase() ?? 'regional'} stops`,
    ],
    facts: [
      { label: 'District', value: place.districtName },
      { label: 'Division', value: place.division },
      { label: 'Category', value: place.categoryLabel },
    ],
    bestTime: 'October – March',
  };
}

export function getPlaceThemeConfig(themeId: PlaceThemeId) {
  return PLACE_THEMES[themeId];
}

export function getPlaceCollectionMeta(groupId: PlaceCollectionGroup) {
  return PLACE_COLLECTIONS.find((c) => c.id === groupId) ?? PLACE_COLLECTIONS[0];
}
