import type {
  DestinationCategory,
  FacilityCategory,
} from '../../types/domain';
import type { Feature, FeatureCollection, GeoJsonObject, Geometry, MultiPolygon, Polygon } from 'geojson';

/**
 * Default camera framing for the state of Jharkhand, India.
 * Used strictly as a map viewport camera — NOT as destination coordinates.
 */
export const JHARKHAND_VIEWPORT = {
  center: [85.28, 23.61] as [number, number],
  zoom: 6.8,
  minZoom: 5,
  maxZoom: 18,
  bounds: [
    [83.1, 21.75],
    [88.15, 25.5],
  ] as [[number, number], [number, number]],
};

export const DESTINATION_CATEGORY_COLORS: Record<DestinationCategory, string> = {
  waterfall: '#6fa8b8',
  temple: '#D7C9A5',
  heritage: '#C99B56',
  monument: '#B9A77A',
  lake: '#5b8fa3',
  park: '#789C7B',
  wildlife: '#6d9b72',
  hill_station: '#a4b49a',
  viewpoint: '#E9E7DF',
  other: '#A6B0AA',
};

export const DESTINATION_CATEGORY_LABELS: Record<DestinationCategory, string> = {
  waterfall: 'Waterfall',
  temple: 'Temple',
  heritage: 'Heritage',
  monument: 'Monument',
  lake: 'Lake',
  park: 'Park',
  wildlife: 'Wildlife',
  hill_station: 'Hill & Ridge',
  viewpoint: 'Viewpoint',
  other: 'Other',
};

export const FACILITY_CATEGORY_COLORS: Record<FacilityCategory, string> = {
  hospital: '#C66D64',
  hotel: '#B9A77A',
  railway_station: '#8aa4b3',
  airport: '#9eb8c7',
  bus_station: '#7c96a4',
  atm: '#789C7B',
  petrol_pump: '#C99B56',
  restaurant: '#d0ad79',
  parking: '#A6B0AA',
  police_station: '#6f8ea0',
};

export const FACILITY_CATEGORY_LABELS: Record<FacilityCategory, string> = {
  hospital: 'Hospital',
  hotel: 'Stay / Hotel',
  railway_station: 'Railway station',
  airport: 'Airport',
  bus_station: 'Bus station',
  atm: 'ATM',
  petrol_pump: 'Fuel station',
  restaurant: 'Restaurant',
  parking: 'Parking',
  police_station: 'Police station',
};

export function isValidWgs84(latitude: unknown, longitude: unknown): boolean {
  return (
    typeof latitude === 'number' &&
    typeof longitude === 'number' &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  );
}

function isPolygonGeometry(value: unknown): value is Polygon | MultiPolygon {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as { type?: unknown; coordinates?: unknown };
  return (
    (candidate.type === 'Polygon' || candidate.type === 'MultiPolygon') &&
    Array.isArray(candidate.coordinates)
  );
}

/**
 * Safely parses a district boundaryGeoJSON string into a valid GeoJSON
 * Geometry or FeatureCollection containing only polygon geometries.
 * Returns null for invalid, oversized, or non-polygon payloads.
 */
export function parseSafeGeoJsonBoundary(
  raw: string | undefined,
): FeatureCollection<Geometry> | null {
  if (!raw || raw.length > 450_000) return null;
  try {
    const parsed = JSON.parse(raw) as GeoJsonObject;
    if (!parsed || typeof parsed !== 'object' || !('type' in parsed)) return null;

    if (parsed.type === 'FeatureCollection' && 'features' in parsed && Array.isArray(parsed.features)) {
      const validFeatures: Array<Feature<Geometry>> = [];
      for (const f of parsed.features) {
        if (f && f.type === 'Feature' && isPolygonGeometry(f.geometry)) {
          validFeatures.push({
            type: 'Feature',
            properties: (f.properties && typeof f.properties === 'object' ? f.properties : {}) as Feature['properties'],
            geometry: f.geometry,
          });
        }
      }
      if (validFeatures.length === 0) return null;
      return { type: 'FeatureCollection', features: validFeatures };
    }

    if (parsed.type === 'Feature' && 'geometry' in parsed) {
      const candidate = parsed as Feature;
      if (isPolygonGeometry(candidate.geometry)) {
        return {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              properties: candidate.properties ?? {},
              geometry: candidate.geometry,
            },
          ],
        };
      }
      return null;
    }

    if (isPolygonGeometry(parsed)) {
      return {
        type: 'FeatureCollection',
        features: [{ type: 'Feature', properties: {}, geometry: parsed }],
      };
    }

    return null;
  } catch {
    return null;
  }
}

function collectCoords(node: unknown, out: Array<[number, number]>): void {
  if (!Array.isArray(node)) return;
  if (
    node.length >= 2 &&
    typeof node[0] === 'number' &&
    typeof node[1] === 'number' &&
    isValidWgs84(node[1], node[0])
  ) {
    out.push([node[0], node[1]]);
    return;
  }
  for (const child of node) {
    collectCoords(child, out);
  }
}

export function computeGeoJsonBounds(
  collection: FeatureCollection<Geometry>,
): [[number, number], [number, number]] | null {
  const coords: Array<[number, number]> = [];
  for (const feature of collection.features) {
    if ('coordinates' in feature.geometry) {
      collectCoords(feature.geometry.coordinates, coords);
    }
  }
  if (coords.length === 0) return null;

  let minLng = Infinity;
  let minLat = Infinity;
  let maxLng = -Infinity;
  let maxLat = -Infinity;

  for (const [lng, lat] of coords) {
    if (lng < minLng) minLng = lng;
    if (lat < minLat) minLat = lat;
    if (lng > maxLng) maxLng = lng;
    if (lat > maxLat) maxLat = lat;
  }

  if (!Number.isFinite(minLng) || !Number.isFinite(maxLng)) return null;
  return [
    [minLng, minLat],
    [maxLng, maxLat],
  ];
}
