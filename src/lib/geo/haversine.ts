const EARTH_RADIUS_KM = 6371;

export interface GeoPoint {
  latitude: number;
  longitude: number;
}

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Calculates accurate straight-line (great-circle) distance in kilometers
 * between two WGS84 coordinates using the Haversine formula.
 * Note: This is NOT road or driving distance.
 */
export function calculateHaversineDistanceKm(origin: GeoPoint, target: GeoPoint): number {
  const dLat = toRadians(target.latitude - origin.latitude);
  const dLon = toRadians(target.longitude - origin.longitude);
  const lat1 = toRadians(origin.latitude);
  const lat2 = toRadians(target.latitude);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Number((EARTH_RADIUS_KM * c).toFixed(2));
}

export function buildOpenStreetMapDirectionsUrl(origin: GeoPoint, target: GeoPoint): string {
  const routeParam = `${origin.latitude},${origin.longitude};${target.latitude},${target.longitude}`;
  return `https://www.openstreetmap.org/directions?route=${encodeURIComponent(routeParam)}`;
}
