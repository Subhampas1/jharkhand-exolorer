import {
  JHARKHAND_GEO_BOUNDS,
  JHARKHAND_MAP_PATH,
  JHARKHAND_MAP_SIZE,
} from '../../../components/ui/JharkhandMapOutline';

/**
 * Converts our verified 154-point SVG state boundary (JHARKHAND_MAP_PATH)
 * back into real WGS84 [longitude, latitude] coordinates so MapLibre GL can
 * highlight the authentic Jharkhand border and softly mask surrounding states.
 */
export function getJharkhandStateRing(): [number, number][] {
  const { minLon, maxLon, minLat, maxLat } = JHARKHAND_GEO_BOUNDS;
  const { width, height } = JHARKHAND_MAP_SIZE;
  const matches = [...JHARKHAND_MAP_PATH.matchAll(/[ML](-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g)];
  const ring: [number, number][] = matches.map((m) => {
    const x = Number(m[1]);
    const y = Number(m[2]);
    const lon = minLon + (x / width) * (maxLon - minLon);
    const lat = maxLat - (y / height) * (maxLat - minLat);
    return [Number(lon.toFixed(4)), Number(lat.toFixed(4))];
  });
  if (ring.length > 0) {
    const first = ring[0];
    const last = ring[ring.length - 1];
    if (first[0] !== last[0] || first[1] !== last[1]) {
      ring.push([first[0], first[1]]);
    }
  }
  return ring;
}

export function getJharkhandBoundaryGeoJson(): GeoJSON.FeatureCollection {
  const ring = getJharkhandStateRing();
  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { name: 'Jharkhand' },
        geometry: {
          type: 'Polygon',
          coordinates: [ring],
        },
      },
    ],
  };
}

/**
 * Inverted mask polygon (covers the region outside Jharkhand) so the map
 * keeps Jharkhand bright and crystal clear while gently muting neighboring states.
 */
export function getJharkhandMaskGeoJson(): GeoJSON.FeatureCollection {
  const outer: [number, number][] = [
    [60, 5],
    [105, 5],
    [105, 40],
    [60, 40],
    [60, 5],
  ];
  const inner = getJharkhandStateRing();
  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: {},
        geometry: {
          type: 'Polygon',
          coordinates: [outer, inner],
        },
      },
    ],
  };
}

/**
 * Generates a gentle curved quadratic arc between two [lon, lat] stops
 * as an instant fallback while real OSRM driving road geometry loads.
 */
export function buildGeoCurvedArc(
  from: { longitude: number; latitude: number },
  to: { longitude: number; latitude: number },
  segments = 28,
): { coords: [number, number][]; mid: [number, number] } {
  const dx = to.longitude - from.longitude;
  const dy = to.latitude - from.latitude;
  const dist = Math.hypot(dx, dy);
  if (dist < 0.001) {
    return {
      coords: [
        [from.longitude, from.latitude],
        [to.longitude, to.latitude],
      ],
      mid: [from.longitude, from.latitude],
    };
  }
  const offset = Math.min(0.24, dist * 0.14);
  const nx = -dy / dist;
  const ny = dx / dist;
  const cx = (from.longitude + to.longitude) / 2 + nx * offset;
  const cy = (from.latitude + to.latitude) / 2 + ny * offset;

  const coords: [number, number][] = [];
  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const inv = 1 - t;
    const lon = inv * inv * from.longitude + 2 * inv * t * cx + t * t * to.longitude;
    const lat = inv * inv * from.latitude + 2 * inv * t * cy + t * t * to.latitude;
    coords.push([lon, lat]);
  }
  const mid: [number, number] = [
    0.25 * from.longitude + 0.5 * cx + 0.25 * to.longitude,
    0.25 * from.latitude + 0.5 * cy + 0.25 * to.latitude,
  ];
  return { coords, mid };
}

export interface OsrmRoadResult {
  coords: [number, number][];
  distanceKm: number;
  durationSec: number;
}

/**
 * Fetches real winding Jharkhand driving road geometry from public OSRM API.
 * Gracefully returns null if offline or unreachable so curved arcs remain visible.
 */
export async function fetchOsrmDrivingRoute(
  stops: ReadonlyArray<{ longitude: number; latitude: number }>,
  signal?: AbortSignal,
): Promise<OsrmRoadResult | null> {
  if (stops.length < 2) return null;
  try {
    const waypoints = stops
      .map((s) => `${s.longitude.toFixed(5)},${s.latitude.toFixed(5)}`)
      .join(';');
    const url = `https://router.project-osrm.org/route/v1/driving/${waypoints}?overview=full&geometries=geojson`;
    const res = await fetch(url, { signal });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      code?: string;
      routes?: Array<{
        distance: number;
        duration: number;
        geometry: { type: string; coordinates: [number, number][] };
      }>;
    };
    const route = data.routes?.[0];
    if (!route || !route.geometry?.coordinates?.length) return null;
    return {
      coords: route.geometry.coordinates,
      distanceKm: route.distance / 1000,
      durationSec: route.duration,
    };
  } catch {
    return null;
  }
}

/** Approximate Jharkhand hilly/plateau road distance from straight-line km */
export function estimateRoadKm(straightKm: number): number {
  return straightKm * 1.28;
}

/** Approximate driving time label assuming average 44 km/h plateau/ghat road speed */
export function formatDriveTime(straightKm: number): string {
  const roadKm = estimateRoadKm(straightKm);
  return formatSecondsAsDriveTime((roadKm / 44) * 3600);
}

export function formatSecondsAsDriveTime(seconds: number): string {
  const totalMinutes = Math.max(5, Math.round(seconds / 60));
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hrs === 0) return `${mins} min`;
  if (mins === 0) return `${hrs} hr`;
  return `${hrs} hr ${mins} min`;
}

/** Real global elevation tiles (Terrarium encoding, keyless AWS S3 open data) for 3D terrain */
export const TERRAIN_DEM_TILES: string[] = [
  'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',
];

/** Curated key landmarks shown softly at state-level zoom */
export const FEATURED_MAP_SLUGS = new Set([
  'parasnath-hill',
  'khandoli-dam',
  'baidyanath-dham',
  'maluti-temples',
  'hundru-falls',
  'patratu-valley',
  'netarhat',
  'betla-national-park',
  'dalma-wildlife-sanctuary',
  'maithon-dam',
  'hazaribagh-wildlife-sanctuary',
  'palamu-forts',
  'masanjore-dam',
  'udhwa-lake-bird-sanctuary',
  'kiriburu',
  'tilaiya-dam',
  'baba-basukinath-dham',
  'dassam-falls',
]);

export interface MapBasemapStyle {
  id: 'roads' | 'satellite' | 'topo';
  label: string;
  tiles: string[];
  labelOverlayTiles?: string[];
  attribution: string;
  filterCss: string;
  maskOpacity: number;
  maxZoom: number;
}

export const MAP_BASEMAPS: readonly MapBasemapStyle[] = [
  {
    id: 'roads',
    label: '3D Roads',
    tiles: [
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    ],
    attribution: 'Roads © Esri, HERE, Garmin, OpenStreetMap',
    filterCss: 'brightness(0.88) contrast(1.06) saturate(0.92)',
    maskOpacity: 0.34,
    maxZoom: 18,
  },
  {
    id: 'satellite',
    label: 'Satellite',
    tiles: [
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    ],
    labelOverlayTiles: [
      'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}',
    ],
    attribution: 'Imagery © Esri, Maxar, Earthstar Geographics',
    filterCss: 'brightness(0.94) contrast(1.08) saturate(1.08)',
    maskOpacity: 0.40,
    maxZoom: 18,
  },
  {
    id: 'topo',
    label: 'Terrain',
    tiles: [
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    ],
    attribution: 'Terrain © Esri, USGS, OpenStreetMap',
    filterCss: 'brightness(0.86) contrast(1.08) saturate(0.88)',
    maskOpacity: 0.38,
    maxZoom: 18,
  },
];
