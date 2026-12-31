import { useEffect, useMemo, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  ArrowUpRight,
  Clock,
  Compass,
  Layers,
  LocateFixed,
  Minus,
  Navigation,
  Plus,
  RotateCcw,
  RotateCw,
  Route,
  Square,
  Tag,
  X,
} from 'lucide-react';
import { EditorialImage } from '../../../components/ui/EditorialImage';
import { cn } from '../../../lib/utils';
import { calculateHaversineDistanceKm } from '../../../lib/geo/haversine';
import { getPlaceDossier } from '../../destinations/placeArchive';
import {
  PLACE_COLLECTIONS,
  PLACE_THEMES,
  type PlaceCollectionGroup,
} from '../../destinations/placeThemes';
import { getRealPlacePhoto } from '../../destinations/realPlacePhotos';
import type { JharkhandPlace } from '../../home/data/previewContent';
import {
  FEATURED_MAP_SLUGS,
  MAP_BASEMAPS,
  TERRAIN_DEM_TILES,
  buildGeoCurvedArc,
  estimateRoadKm,
  fetchOsrmDrivingRoute,
  formatDriveTime,
  formatSecondsAsDriveTime,
  getJharkhandBoundaryGeoJson,
  getJharkhandMaskGeoJson,
  type MapBasemapStyle,
  type OsrmRoadResult,
} from './jharkhandMapGeo';

export interface RouteLeg {
  from: JharkhandPlace;
  to: JharkhandPlace;
  distanceKm: number;
}

interface JharkhandRouteMapProps {
  allPlaces: readonly JharkhandPlace[];
  selectedPlaces: readonly JharkhandPlace[];
  legs: readonly RouteLeg[];
  totalDistanceKm: number;
  onTogglePlace: (slug: string) => void;
  onOpenPlace: (slug: string) => void;
}

const JHARKHAND_BOUNDS: [[number, number], [number, number]] = [
  [83.18, 21.88],
  [88.08, 25.40],
];

const DEFAULT_3D_PITCH = 56;
const DEFAULT_3D_BEARING = -16;

const EMPTY_FC: GeoJSON.FeatureCollection = {
  type: 'FeatureCollection',
  features: [],
};

function formatKm(km: number): string {
  return km >= 100 ? `${Math.round(km)}` : `${km.toFixed(1)}`;
}

/** Delicate Sohrai chalk-and-ochre corner motif framing the glass 3D road view */
function FolkCornerFlourish({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none h-10 w-10 text-[#f0cfa0]', className)}
    >
      <path
        d="M6,58 L6,18 Q6,6 18,6 L58,6"
        stroke="rgba(255,248,236,0.58)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12,50 L12,22 Q12,12 22,12 L50,12"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 5"
        strokeLinecap="round"
        opacity="0.72"
      />
      <polygon
        points="14,6 20,14 14,22 8,14"
        fill="rgba(212,130,91,0.55)"
        stroke="rgba(255,250,242,0.82)"
        strokeWidth="1"
      />
      <circle cx="14" cy="14" r="1.8" fill="#fffaf2" />
    </svg>
  );
}

interface MarkerEntry {
  marker: maplibregl.Marker;
  root: HTMLDivElement;
  btn: HTMLButtonElement;
  dotOrNum: HTMLSpanElement;
  stem: HTMLSpanElement;
  tagSpan: HTMLSpanElement;
}

export function JharkhandRouteMap({
  allPlaces,
  selectedPlaces,
  legs,
  totalDistanceKm,
  onTogglePlace,
  onOpenPlace,
}: JharkhandRouteMapProps) {
  const [activeGroup, setActiveGroup] = useState<PlaceCollectionGroup | 'all'>('all');
  const [basemapId, setBasemapId] = useState<MapBasemapStyle['id']>('roads');
  const [is3D, setIs3D] = useState(true);
  const [showAllTags, setShowAllTags] = useState(true);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);
  const [osrmRoute, setOsrmRoute] = useState<OsrmRoadResult | null>(null);
  const [isFlying, setIsFlying] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const appliedBasemapIdRef = useRef<MapBasemapStyle['id']>(basemapId);
  const placeMarkersRef = useRef<Map<string, MarkerEntry>>(new Map());
  const badgeMarkersRef = useRef<maplibregl.Marker[]>([]);
  const flyTimerRef = useRef<number | null>(null);
  const onTogglePlaceRef = useRef(onTogglePlace);
  onTogglePlaceRef.current = onTogglePlace;

  const activeBasemap = useMemo(
    () => MAP_BASEMAPS.find((b) => b.id === basemapId) ?? MAP_BASEMAPS[0],
    [basemapId],
  );

  const enrichedPlaces = useMemo(
    () =>
      allPlaces.map((place) => {
        const dossier = getPlaceDossier(place);
        const theme = PLACE_THEMES[dossier.theme];
        return {
          place,
          group: dossier.group,
          theme,
        };
      }),
    [allPlaces],
  );

  const selectedIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    selectedPlaces.forEach((p, idx) => map.set(p.slug, idx));
    return map;
  }, [selectedPlaces]);

  const hoveredItem = useMemo(
    () =>
      hoveredSlug ? enrichedPlaces.find((item) => item.place.slug === hoveredSlug) ?? null : null,
    [hoveredSlug, enrichedPlaces],
  );

  const lastSelectedPlace =
    selectedPlaces.length > 0 ? selectedPlaces[selectedPlaces.length - 1] : null;

  const hoverDistanceFromLastKm = useMemo(() => {
    if (!hoveredItem || !lastSelectedPlace) return null;
    if (selectedIndexMap.has(hoveredItem.place.slug)) return null;
    return calculateHaversineDistanceKm(lastSelectedPlace, hoveredItem.place);
  }, [hoveredItem, lastSelectedPlace, selectedIndexMap]);

  const displayRoadKm = osrmRoute ? osrmRoute.distanceKm : estimateRoadKm(totalDistanceKm);
  const displayDriveTime = osrmRoute
    ? formatSecondsAsDriveTime(osrmRoute.durationSec)
    : formatDriveTime(totalDistanceKm);

  const stopFlyTour = () => {
    if (flyTimerRef.current !== null) {
      window.clearTimeout(flyTimerRef.current);
      flyTimerRef.current = null;
    }
    setIsFlying(false);
  };

  // Fetch genuine winding highway geometry from OSRM whenever connected stops change
  useEffect(() => {
    if (selectedPlaces.length < 2) {
      setOsrmRoute(null);
      return;
    }
    const controller = new AbortController();
    fetchOsrmDrivingRoute(selectedPlaces, controller.signal).then((result) => {
      if (!controller.signal.aborted) {
        setOsrmRoute(result);
      }
    });
    return () => controller.abort();
  }, [selectedPlaces]);

  // Initialize MapLibre GL with genuine 3D Terrarium elevation + real road basemap
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    const initialStyle: maplibregl.StyleSpecification = {
      version: 8,
      sources: {
        basemap: {
          type: 'raster',
          tiles: activeBasemap.tiles,
          tileSize: 256,
          maxzoom: activeBasemap.maxZoom,
          attribution: activeBasemap.attribution,
        },
        'road-overlay': {
          type: 'raster',
          tiles: [
            'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}',
          ],
          tileSize: 256,
          maxzoom: 18,
        },
        'terrain-dem': {
          type: 'raster-dem',
          tiles: TERRAIN_DEM_TILES,
          tileSize: 256,
          maxzoom: 14,
          encoding: 'terrarium',
        },
        'jh-mask': {
          type: 'geojson',
          data: getJharkhandMaskGeoJson(),
        },
        'jh-border': {
          type: 'geojson',
          data: getJharkhandBoundaryGeoJson(),
        },
        'route-lines': {
          type: 'geojson',
          data: EMPTY_FC,
        },
      },
      layers: [
        {
          id: 'basemap-layer',
          type: 'raster',
          source: 'basemap',
        },
        {
          id: 'road-overlay-layer',
          type: 'raster',
          source: 'road-overlay',
          layout: {
            visibility: 'none',
          },
          paint: {
            'raster-opacity': 0.92,
          },
        },
        {
          id: 'hillshade-layer',
          type: 'hillshade',
          source: 'terrain-dem',
          paint: {
            'hillshade-exaggeration': 0.42,
            'hillshade-shadow-color': '#102436',
            'hillshade-highlight-color': '#fff4dc',
          },
        },
        {
          id: 'jh-outside-mask',
          type: 'fill',
          source: 'jh-mask',
          paint: {
            'fill-color': '#183044',
            'fill-opacity': activeBasemap.maskOpacity,
          },
        },
        {
          id: 'jh-border-glow',
          type: 'line',
          source: 'jh-border',
          paint: {
            'line-color': '#f0cfa0',
            'line-width': 7,
            'line-opacity': 0.30,
            'line-blur': 4,
          },
        },
        {
          id: 'jh-border-line',
          type: 'line',
          source: 'jh-border',
          paint: {
            'line-color': '#fff3d6',
            'line-width': 2,
            'line-opacity': 0.92,
          },
        },
        // Layered 3D highway route ribbon (glow -> dark asphalt casing -> bright golden lane)
        {
          id: 'route-glow',
          type: 'line',
          source: 'route-lines',
          layout: {
            'line-cap': 'round',
            'line-join': 'round',
          },
          paint: {
            'line-color': '#f0cfa0',
            'line-width': 13,
            'line-opacity': 0.34,
            'line-blur': 5,
          },
        },
        {
          id: 'route-casing',
          type: 'line',
          source: 'route-lines',
          layout: {
            'line-cap': 'round',
            'line-join': 'round',
          },
          paint: {
            'line-color': '#13283a',
            'line-width': 6.5,
            'line-opacity': 0.92,
          },
        },
        {
          id: 'route-core',
          type: 'line',
          source: 'route-lines',
          layout: {
            'line-cap': 'round',
            'line-join': 'round',
          },
          paint: {
            'line-color': '#ffe4ad',
            'line-width': 3.2,
          },
        },
      ],
    };

    // Point MapLibre GL v6 at the clean static worker so Vite dev/prod cannot 404 or inject /@vite/client
    if (typeof window !== 'undefined' && typeof maplibregl.setWorkerUrl === 'function') {
      maplibregl.setWorkerUrl(`${window.location.origin}/maplibre-gl-worker.js`);
    }

    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container,
        style: initialStyle,
        center: [85.42, 23.62],
        zoom: 7.55,
        pitch: DEFAULT_3D_PITCH,
        bearing: DEFAULT_3D_BEARING,
        minZoom: 5.5,
        maxZoom: 15.5,
        maxPitch: 74,
        attributionControl: false,
        pitchWithRotate: true,
        dragRotate: true,
      });
    } catch (err) {
      setMapError(
        err instanceof Error
          ? `Interactive 3D map could not initialize: ${err.message}`
          : 'Interactive 3D map could not initialize in this browser.',
      );
      return;
    }

    setMapError(null);
    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-left');

    let readyMarked = false;
    const markReady = () => {
      if (readyMarked) return;
      readyMarked = true;
      try {
        map.setTerrain({ source: 'terrain-dem', exaggeration: 1.55 });
      } catch {
        // Keep tilted 2.5D road view active if WebGL terrain mesh isn't supported
      }
      setMapReady(true);
    };

    map.on('load', markReady);
    map.on('styledata', () => {
      if (!readyMarked && map.isStyleLoaded()) {
        markReady();
      }
    });
    map.on('error', (event) => {
      const msg = event?.error?.message ?? '';
      if (/webgl|worker/i.test(msg)) {
        console.warn('MapLibre warning:', msg);
      }
    });

    map.on('dragstart', () => {
      if (flyTimerRef.current !== null) {
        window.clearTimeout(flyTimerRef.current);
        flyTimerRef.current = null;
        setIsFlying(false);
      }
    });

    mapRef.current = map;
    appliedBasemapIdRef.current = activeBasemap.id;
    const placeMarkers = placeMarkersRef.current;

    return () => {
      if (flyTimerRef.current !== null) {
        window.clearTimeout(flyTimerRef.current);
        flyTimerRef.current = null;
      }
      placeMarkers.forEach(({ marker }) => marker.remove());
      placeMarkers.clear();
      badgeMarkersRef.current.forEach((m) => m.remove());
      badgeMarkersRef.current = [];
      map.remove();
      mapRef.current = null;
      setMapReady(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Swap basemap raster tiles & satellite road overlay cleanly (skip redundant initial load swap)
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    if (appliedBasemapIdRef.current === activeBasemap.id) return;
    appliedBasemapIdRef.current = activeBasemap.id;

    const source = map.getSource('basemap') as maplibregl.RasterTileSource | undefined;
    if (source && typeof source.setTiles === 'function') {
      source.setTiles(activeBasemap.tiles);
    }
    if (map.getLayer('road-overlay-layer')) {
      map.setLayoutProperty(
        'road-overlay-layer',
        'visibility',
        activeBasemap.labelOverlayTiles ? 'visible' : 'none',
      );
    }
    if (map.getLayer('jh-outside-mask')) {
      map.setPaintProperty('jh-outside-mask', 'fill-opacity', activeBasemap.maskOpacity);
    }
  }, [activeBasemap, mapReady]);

  // Synchronize ALL places tagged as elevated 3D stemmed glass pins above the terrain
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const activeSlugs = new Set<string>();

    enrichedPlaces.forEach(({ place, group, theme }) => {
      const routeIdx = selectedIndexMap.get(place.slug);
      const isSelected = routeIdx !== undefined;
      const isHovered = hoveredSlug === place.slug;
      const visible = activeGroup === 'all' || group === activeGroup || isSelected;

      if (!visible) return;
      activeSlugs.add(place.slug);

      let entry = placeMarkersRef.current.get(place.slug);
      if (!entry) {
        // MapLibre owns `root` (position + 3D terrain projection transform)
        const root = document.createElement('div');
        root.className = 'jh-3d-marker-root';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.style.position = 'relative';
        btn.style.display = 'flex';
        btn.style.flexDirection = 'column-reverse';
        btn.style.alignItems = 'center';
        btn.style.background = 'transparent';
        btn.style.border = 'none';
        btn.style.padding = '0';
        btn.style.cursor = 'pointer';

        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          onTogglePlaceRef.current(place.slug);
        });
        btn.addEventListener('mouseenter', () => setHoveredSlug(place.slug));
        btn.addEventListener('mouseleave', () =>
          setHoveredSlug((curr) => (curr === place.slug ? null : curr)),
        );
        btn.addEventListener('focus', () => setHoveredSlug(place.slug));
        btn.addEventListener('blur', () =>
          setHoveredSlug((curr) => (curr === place.slug ? null : curr)),
        );

        // Ground anchor dot or numbered beacon
        const dotOrNum = document.createElement('span');
        dotOrNum.style.display = 'inline-flex';
        dotOrNum.style.alignItems = 'center';
        dotOrNum.style.justifyContent = 'center';
        dotOrNum.style.borderRadius = '9999px';
        dotOrNum.style.transition = 'transform 180ms ease, box-shadow 180ms ease';

        // Delicate 3D vertical drop stem elevating the place tag above the road terrain
        const stem = document.createElement('span');
        stem.style.width = '1.5px';
        stem.style.pointerEvents = 'none';
        stem.style.borderRadius = '9999px';

        // Floating glass name tag pill
        const tagSpan = document.createElement('span');
        tagSpan.style.whiteSpace = 'nowrap';
        tagSpan.style.borderRadius = '9999px';
        tagSpan.style.pointerEvents = 'none';
        tagSpan.style.backdropFilter = 'blur(10px)';
        tagSpan.style.boxShadow = '0 4px 14px rgba(8,22,36,0.42)';
        tagSpan.style.lineHeight = '1.2';

        btn.appendChild(dotOrNum);
        btn.appendChild(stem);
        btn.appendChild(tagSpan);
        root.appendChild(btn);

        const marker = new maplibregl.Marker({ element: root, anchor: 'bottom' })
          .setLngLat([place.longitude, place.latitude])
          .addTo(map);
        entry = { marker, root, btn, dotOrNum, stem, tagSpan };
        placeMarkersRef.current.set(place.slug, entry);
      }

      const { root, btn, dotOrNum, stem, tagSpan } = entry;
      const isFeatured = FEATURED_MAP_SLUGS.has(place.slug);
      const showTag = showAllTags || isSelected || isHovered || isFeatured;

      root.style.zIndex = isHovered ? '50' : isSelected ? '40' : isFeatured ? '20' : '10';
      btn.setAttribute(
        'aria-label',
        isSelected
          ? `${place.name} (Stop ${routeIdx + 1}). Click to remove from route.`
          : `${place.name}, ${place.districtName}. Click to add to route.`,
      );

      if (isSelected) {
        dotOrNum.style.width = '28px';
        dotOrNum.style.height = '28px';
        dotOrNum.style.backgroundColor = '#f0cfa0';
        dotOrNum.style.border = '2px solid #fffaf2';
        dotOrNum.style.color = '#142838';
        dotOrNum.style.fontFamily = 'ui-monospace, SFMono-Regular, monospace';
        dotOrNum.style.fontSize = '11px';
        dotOrNum.style.fontWeight = '700';
        dotOrNum.style.boxShadow =
          '0 0 0 6px rgba(240,207,160,0.28), 0 8px 22px rgba(8,22,36,0.52)';
        dotOrNum.style.transform = isHovered ? 'scale(1.12)' : 'scale(1)';
        dotOrNum.textContent = String(routeIdx + 1).padStart(2, '0');

        stem.style.display = 'block';
        stem.style.height = is3D ? '20px' : '8px';
        stem.style.background = 'linear-gradient(180deg, rgba(255,246,226,0.95), rgba(240,207,160,0.6))';

        tagSpan.style.display = 'inline-block';
        tagSpan.style.padding = '3px 9px';
        tagSpan.style.fontSize = '11px';
        tagSpan.style.fontWeight = '700';
        tagSpan.style.color = '#fffaf2';
        tagSpan.style.background = 'rgba(18,38,54,0.92)';
        tagSpan.style.border = '1px solid rgba(240,207,160,0.88)';
        tagSpan.textContent = place.name;
      } else {
        const dotSize = isHovered ? 13 : isFeatured ? 10 : 7;
        dotOrNum.style.width = `${dotSize}px`;
        dotOrNum.style.height = `${dotSize}px`;
        dotOrNum.style.backgroundColor = theme.accentHex;
        dotOrNum.style.border = isHovered
          ? '2px solid #fffaf2'
          : '1.5px solid rgba(255,250,242,0.85)';
        dotOrNum.style.boxShadow = isHovered
          ? `0 0 0 5px ${theme.accentHex}44, 0 4px 12px rgba(8,22,36,0.5)`
          : `0 0 8px ${theme.accentHex}aa`;
        dotOrNum.style.transform = 'scale(1)';
        dotOrNum.textContent = '';

        if (showTag) {
          const compactName =
            !isHovered && place.name.length > 18
              ? place.name.split(' ').slice(0, 2).join(' ')
              : place.name;

          stem.style.display = 'block';
          stem.style.height = isHovered ? '18px' : is3D ? (isFeatured ? '13px' : '9px') : '5px';
          stem.style.background = `linear-gradient(180deg, rgba(255,250,242,0.75), ${theme.accentHex})`;

          tagSpan.style.display = 'inline-block';
          tagSpan.style.padding = isHovered ? '3px 9px' : '1.5px 6px';
          tagSpan.style.fontSize = isHovered ? '11px' : isFeatured ? '9.5px' : '8.5px';
          tagSpan.style.fontWeight = isHovered || isFeatured ? '600' : '500';
          tagSpan.style.color = isHovered ? '#fffaf2' : 'rgba(255,250,242,0.92)';
          tagSpan.style.background = isHovered
            ? 'rgba(18,38,54,0.94)'
            : 'rgba(18,38,54,0.70)';
          tagSpan.style.border = isHovered
            ? `1px solid ${theme.accentHex}`
            : '1px solid rgba(255,250,242,0.22)';
          tagSpan.textContent = compactName;
        } else {
          stem.style.display = 'none';
          tagSpan.style.display = 'none';
        }
      }
    });

    placeMarkersRef.current.forEach(({ marker }, slug) => {
      if (!activeSlugs.has(slug)) {
        marker.remove();
        placeMarkersRef.current.delete(slug);
      }
    });
  }, [enrichedPlaces, activeGroup, selectedIndexMap, hoveredSlug, showAllTags, is3D, mapReady]);

  // Synchronize real OSRM road ribbon (with instant curved arc fallback) + distance badges
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    badgeMarkersRef.current.forEach((m) => m.remove());
    badgeMarkersRef.current = [];

    const features: GeoJSON.Feature[] = [];

    if (osrmRoute && osrmRoute.coords.length > 1) {
      features.push({
        type: 'Feature',
        properties: { kind: 'osrm-road' },
        geometry: {
          type: 'LineString',
          coordinates: osrmRoute.coords,
        },
      });
    } else {
      legs.forEach((leg, idx) => {
        const { coords } = buildGeoCurvedArc(leg.from, leg.to);
        features.push({
          type: 'Feature',
          properties: { idx },
          geometry: {
            type: 'LineString',
            coordinates: coords,
          },
        });
      });
    }

    legs.forEach((leg) => {
      const { mid } = buildGeoCurvedArc(leg.from, leg.to);
      const badge = document.createElement('div');
      badge.textContent = `~${Math.round(estimateRoadKm(leg.distanceKm))} km`;
      badge.style.padding = '2px 7px';
      badge.style.borderRadius = '9999px';
      badge.style.background = 'rgba(18,38,54,0.88)';
      badge.style.border = '1px solid rgba(240,207,160,0.75)';
      badge.style.color = '#f0cfa0';
      badge.style.fontFamily = 'ui-monospace, SFMono-Regular, monospace';
      badge.style.fontSize = '9.5px';
      badge.style.fontWeight = '600';
      badge.style.whiteSpace = 'nowrap';
      badge.style.backdropFilter = 'blur(10px)';
      badge.style.boxShadow = '0 6px 18px rgba(8,22,36,0.42)';
      badge.style.pointerEvents = 'none';

      const m = new maplibregl.Marker({ element: badge, anchor: 'center' })
        .setLngLat(mid)
        .addTo(map);
      badgeMarkersRef.current.push(m);
    });

    const routeSource = map.getSource('route-lines') as maplibregl.GeoJSONSource | undefined;
    routeSource?.setData({
      type: 'FeatureCollection',
      features,
    });
  }, [legs, osrmRoute, mapReady]);

  const handleToggle3D = () => {
    const map = mapRef.current;
    const next3D = !is3D;
    setIs3D(next3D);
    if (!map) return;
    try {
      map.setTerrain(next3D ? { source: 'terrain-dem', exaggeration: 1.55 } : null);
    } catch {
      // Ignore if terrain isn't available
    }
    map.easeTo({
      pitch: next3D ? DEFAULT_3D_PITCH : 0,
      bearing: next3D ? DEFAULT_3D_BEARING : 0,
      duration: 750,
    });
  };

  const handleRotate = (deltaDeg: number) => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({
      bearing: map.getBearing() + deltaDeg,
      duration: 420,
    });
  };

  const handleFitJharkhand = () => {
    stopFlyTour();
    const map = mapRef.current;
    if (!map) return;
    map.fitBounds(JHARKHAND_BOUNDS, {
      padding: { top: 68, right: 56, bottom: 72, left: 56 },
      pitch: is3D ? DEFAULT_3D_PITCH : 0,
      bearing: is3D ? DEFAULT_3D_BEARING : 0,
      duration: 850,
    });
  };

  const handleFitRoute = () => {
    stopFlyTour();
    const map = mapRef.current;
    if (!map || selectedPlaces.length === 0) {
      handleFitJharkhand();
      return;
    }
    if (selectedPlaces.length === 1) {
      map.flyTo({
        center: [selectedPlaces[0].longitude, selectedPlaces[0].latitude],
        zoom: 11,
        pitch: is3D ? 60 : 0,
        duration: 850,
      });
      return;
    }
    const bounds = new maplibregl.LngLatBounds();
    selectedPlaces.forEach((p) => bounds.extend([p.longitude, p.latitude]));
    map.fitBounds(bounds, {
      padding: { top: 100, right: 90, bottom: 120, left: 90 },
      maxZoom: 11.5,
      pitch: is3D ? DEFAULT_3D_PITCH : 0,
      duration: 850,
    });
  };

  // Smooth aerial 3D road flyover across connected stops (or signature Jharkhand landmarks)
  const handleToggleFlyTour = () => {
    if (isFlying) {
      stopFlyTour();
      return;
    }
    const map = mapRef.current;
    if (!map) return;

    const tourTargets =
      selectedPlaces.length >= 2
        ? selectedPlaces
        : allPlaces.filter((p) =>
            [
              'patratu-valley',
              'hundru-falls',
              'parasnath-hill',
              'khandoli-dam',
              'baidyanath-dham',
              'netarhat',
              'betla-national-park',
            ].includes(p.slug),
          );

    if (tourTargets.length === 0) return;
    setIs3D(true);
    setIsFlying(true);

    let step = 0;
    const visitNext = () => {
      if (step >= tourTargets.length) {
        setIsFlying(false);
        handleFitRoute();
        return;
      }
      const target = tourTargets[step];
      const next = tourTargets[Math.min(tourTargets.length - 1, step + 1)];
      const bearing =
        next !== target
          ? Math.atan2(next.longitude - target.longitude, next.latitude - target.latitude) *
            (180 / Math.PI)
          : DEFAULT_3D_BEARING;

      setHoveredSlug(target.slug);
      map.flyTo({
        center: [target.longitude, target.latitude],
        zoom: 11.4,
        pitch: 64,
        bearing,
        speed: 0.72,
        curve: 1.35,
        essential: true,
      });

      step += 1;
      flyTimerRef.current = window.setTimeout(visitNext, 3400);
    };

    visitNext();
  };

  return (
    <div className="space-y-4">
      {/* Floating translucent liquid-glass category filter capsule above the 3D road view */}
      <div className="flex flex-col gap-3 rounded-3xl border border-white/24 bg-white/[0.08] px-4 py-2.5 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_12px_34px_rgba(8,22,36,0.22)] lg:flex-row lg:items-center lg:justify-between lg:rounded-full lg:px-5">
        <div
          className="-mx-1 flex items-center gap-1 overflow-x-auto px-1 [scrollbar-width:none]"
          role="tablist"
          aria-label="Filter tagged places on the 3D Jharkhand road map"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeGroup === 'all'}
            onClick={() => setActiveGroup('all')}
            className={cn(
              'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer whitespace-nowrap',
              activeGroup === 'all'
                ? 'bg-white/18 text-warm-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]'
                : 'text-mist hover:bg-white/[0.08] hover:text-warm-white',
            )}
          >
            All ({allPlaces.length})
          </button>
          {PLACE_COLLECTIONS.map((collection) => {
            const count = enrichedPlaces.filter((item) => item.group === collection.id).length;
            const active = activeGroup === collection.id;
            return (
              <button
                key={collection.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveGroup(collection.id)}
                className={cn(
                  'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer whitespace-nowrap',
                  active
                    ? 'bg-white/18 text-warm-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]'
                    : 'text-mist hover:bg-white/[0.08] hover:text-warm-white',
                )}
              >
                {collection.shortLabel}
                <span className="ml-1.5 text-[10px] text-muted tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>

        <span className="hidden xl:inline text-[11px] text-warm-white/75 whitespace-nowrap pr-1">
          Drag to orbit · Right-drag or buttons to tilt 3D roads
        </span>
      </div>

      {/* Main 3D tilted road-view glass-framed map with Sohrai corner flourishes */}
      <div className="relative rounded-[2.2rem] p-[3px] bg-gradient-to-br from-[#f0cfa0]/50 via-white/24 to-[#9fd0f0]/40 shadow-[0_28px_80px_rgba(8,22,36,0.40)]">
        <div className="relative h-[520px] sm:h-[600px] lg:h-[680px] w-full overflow-hidden rounded-[2.05rem] bg-[#1b3549]/80 backdrop-blur-2xl">
          {/* Interactive MapLibre GL 3D terrain & highway canvas */}
          <div
            ref={mapContainerRef}
            className="h-full w-full transition-[filter] duration-500"
            style={{ filter: activeBasemap.filterCss }}
            aria-label="Interactive 3D road map of Jharkhand with all places tagged"
          />

          {/* Subtle loading or WebGL fallback overlay */}
          {!mapReady && !mapError && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#1b3549]/65 backdrop-blur-sm">
              <div className="flex items-center gap-2.5 rounded-full border border-white/20 bg-[#142838]/75 px-4 py-2 text-xs text-warm-white/90">
                <span className="h-2 w-2 rounded-full bg-aqua animate-pulse" aria-hidden="true" />
                Loading 3D Jharkhand road map…
              </div>
            </div>
          )}
          {mapError && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#1b3549]/92 p-6 text-center">
              <div className="max-w-sm space-y-2 rounded-3xl border border-white/20 bg-[#142838]/85 p-5 backdrop-blur-xl">
                <p className="font-display text-lg text-warm-white">3D map unavailable</p>
                <p className="text-xs text-mist leading-relaxed">{mapError}</p>
              </div>
            </div>
          )}

          {/* Soft atmospheric sky-horizon fade when tilted into 3D perspective */}
          {is3D && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-[#25455d]/82 via-[#25455d]/28 to-transparent"
            />
          )}

          {/* Subtle luminous inner glass rim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[2.05rem] shadow-[inset_0_0_54px_rgba(20,40,56,0.42),inset_0_1px_0_rgba(255,255,255,0.36)]"
          />

          {/* Traditional Jharkhand Sohrai corner flourishes */}
          <FolkCornerFlourish className="absolute left-3 top-3 z-20 opacity-85" />
          <FolkCornerFlourish className="absolute right-3 top-3 z-20 -scale-x-100 opacity-85" />
          <FolkCornerFlourish className="absolute bottom-3 left-3 z-20 -scale-y-100 opacity-85" />
          <FolkCornerFlourish className="absolute bottom-3 right-3 z-20 -scale-x-100 -scale-y-100 opacity-85" />

          {/* Top-left floating liquid-glass basemap switcher + Fly Tour */}
          <div className="absolute left-4 top-4 sm:left-6 sm:top-6 z-30 flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-full border border-white/26 bg-[#183145]/72 p-1 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_10px_28px_rgba(8,22,36,0.34)]">
              <Layers className="ml-2 mr-0.5 h-3.5 w-3.5 text-aqua" aria-hidden="true" />
              {MAP_BASEMAPS.map((b) => {
                const active = b.id === basemapId;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBasemapId(b.id)}
                    className={cn(
                      'rounded-full px-2.5 sm:px-3 py-1 text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap',
                      active
                        ? 'bg-aqua text-[#142838] font-semibold'
                        : 'text-warm-white/84 hover:bg-white/12 hover:text-warm-white',
                    )}
                  >
                    {b.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleToggleFlyTour}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold backdrop-blur-2xl transition-all cursor-pointer shadow-[0_10px_28px_rgba(8,22,36,0.34)]',
                isFlying
                  ? 'border-[#fff3d6]/80 bg-aqua text-[#142838]'
                  : 'border-white/28 bg-[#183145]/72 text-warm-white hover:bg-white/18',
              )}
            >
              {isFlying ? (
                <>
                  <Square className="h-3 w-3" fill="currentColor" aria-hidden="true" />
                  Stop Tour
                </>
              ) : (
                <>
                  <Navigation className="h-3 w-3 text-aqua" aria-hidden="true" />
                  3D Fly Tour
                </>
              )}
            </button>
          </div>

          {/* Top-right floating 3D camera & tag visibility controls */}
          <div className="absolute right-4 top-4 sm:right-6 sm:top-6 z-30 flex flex-col gap-2 items-end">
            <div className="flex items-center gap-1 rounded-full border border-white/26 bg-[#183145]/72 p-1 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_10px_28px_rgba(8,22,36,0.34)]">
              <button
                type="button"
                onClick={handleToggle3D}
                aria-pressed={is3D}
                title="Toggle 3D perspective"
                className={cn(
                  'rounded-full px-2.5 py-1 text-[11px] font-mono font-bold transition-colors cursor-pointer',
                  is3D ? 'bg-aqua text-[#142838]' : 'text-warm-white/85 hover:bg-white/14',
                )}
              >
                {is3D ? '3D' : '2D'}
              </button>
              <button
                type="button"
                onClick={() => setShowAllTags((v) => !v)}
                aria-pressed={showAllTags}
                title={showAllTags ? 'Show key labels only' : 'Tag all places'}
                className={cn(
                  'inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer',
                  showAllTags
                    ? 'bg-white/18 text-aqua'
                    : 'text-warm-white/80 hover:bg-white/14',
                )}
              >
                <Tag className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span aria-hidden="true" className="mx-0.5 hidden sm:inline h-4 w-px bg-white/18" />
              <button
                type="button"
                onClick={() => handleRotate(-32)}
                aria-label="Rotate left"
                title="Rotate left"
                className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full text-warm-white/90 hover:bg-white/14 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleRotate(32)}
                aria-label="Rotate right"
                title="Rotate right"
                className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full text-warm-white/90 hover:bg-white/14 transition-colors cursor-pointer"
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-white/18" />
              <button
                type="button"
                onClick={() => mapRef.current?.zoomOut({ duration: 300 })}
                aria-label="Zoom out map"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-warm-white/90 hover:bg-white/14 transition-colors cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => mapRef.current?.zoomIn({ duration: 300 })}
                aria-label="Zoom in map"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-warm-white/90 hover:bg-white/14 transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-white/18" />
              <button
                type="button"
                onClick={selectedPlaces.length > 0 ? handleFitRoute : handleFitJharkhand}
                aria-label={selectedPlaces.length > 0 ? 'Fit connected route' : 'Fit Jharkhand'}
                title={selectedPlaces.length > 0 ? 'Fit route' : 'Reset 3D Jharkhand view'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-aqua hover:bg-aqua/18 transition-colors cursor-pointer"
              >
                {selectedPlaces.length > 0 ? (
                  <LocateFixed className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Floating preview glass card (bottom-left on desktop, floating drawer above pill on mobile) */}
          {hoveredItem && (
            <div className="absolute bottom-16 left-4 right-4 z-40 overflow-hidden rounded-3xl border border-white/28 bg-[#183145]/82 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.36),0_20px_54px_rgba(8,22,36,0.5)] backdrop-blur-2xl sm:bottom-8 sm:left-6 sm:right-auto sm:w-[318px]">
              <div className="flex items-start gap-3">
                <div className="h-16 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/18 bg-[#142838]">
                  <EditorialImage
                    src={getRealPlacePhoto(hoveredItem.place.slug, hoveredItem.place.imageSrc)}
                    fallbackSrc={hoveredItem.place.imageSrc}
                    alt={hoveredItem.place.imageAlt}
                    fallbackLabel={hoveredItem.place.name}
                    className="h-full w-full"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-display text-base leading-tight text-warm-white truncate">
                      {hoveredItem.place.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => setHoveredSlug(null)}
                      aria-label="Close preview"
                      className="text-muted hover:text-warm-white cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="text-[11px] text-mist truncate">
                    {hoveredItem.place.districtName} · {hoveredItem.place.categoryLabel}
                  </p>
                  {selectedIndexMap.has(hoveredItem.place.slug) ? (
                    <p className="font-mono text-[10px] font-medium text-aqua tabular-nums">
                      Stop {String((selectedIndexMap.get(hoveredItem.place.slug) ?? 0) + 1).padStart(2, '0')} on your road route
                    </p>
                  ) : hoverDistanceFromLastKm !== null && lastSelectedPlace ? (
                    <p className="font-mono text-[10px] text-aqua tabular-nums">
                      +{formatKm(hoverDistanceFromLastKm)} km air · ~{formatDriveTime(hoverDistanceFromLastKm)} drive
                    </p>
                  ) : (
                    <p className="text-[10px] text-muted">Click pin to start your road route here</p>
                  )}
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 border-t border-white/12 pt-2.5">
                <button
                  type="button"
                  onClick={() => onTogglePlace(hoveredItem.place.slug)}
                  className={cn(
                    'flex-1 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer',
                    selectedIndexMap.has(hoveredItem.place.slug)
                      ? 'border border-white/20 bg-white/10 text-warm-white hover:bg-error/20 hover:text-error'
                      : 'bg-aqua text-[#142838] hover:bg-earth-beige',
                  )}
                >
                  {selectedIndexMap.has(hoveredItem.place.slug) ? 'Disconnect stop' : 'Connect stop'}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPlace(hoveredItem.place.slug)}
                  className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/8 px-3 py-1.5 text-[11px] font-medium text-warm-white hover:border-aqua/60 hover:text-aqua transition-colors cursor-pointer"
                >
                  Details
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* Live floating road distance & drive-time pill (bottom-right) */}
          <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex flex-wrap items-center gap-2.5 rounded-full border border-aqua/45 bg-[#183145]/78 px-4 py-2 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.30),0_14px_38px_rgba(8,22,36,0.40)]">
            <Route className="h-4 w-4 text-aqua shrink-0" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold text-warm-white tabular-nums">
              {selectedPlaces.length} {selectedPlaces.length === 1 ? 'stop' : 'stops'}
            </span>
            {legs.length > 0 && (
              <>
                <span className="text-white/28" aria-hidden="true">·</span>
                <span className="font-mono text-xs font-semibold text-aqua tabular-nums">
                  {osrmRoute ? '' : '~'}
                  {Math.round(displayRoadKm)} km road
                </span>
                <span className="hidden sm:inline text-white/28" aria-hidden="true">·</span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-mist tabular-nums">
                  <Clock className="h-3 w-3 text-aqua/85" aria-hidden="true" />
                  {displayDriveTime}
                  {osrmRoute && <span className="ml-0.5 text-[9.5px] text-aqua/85">live road</span>}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Clean legend row below map */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-2 text-[11px] text-muted">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          {PLACE_COLLECTIONS.map((col) => {
            const dotColor = PLACE_THEMES[col.defaultTheme].accentHex;
            return (
              <span key={col.id} className="inline-flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: dotColor, boxShadow: `0 0 8px ${dotColor}aa` }}
                  aria-hidden="true"
                />
                {col.shortLabel}
              </span>
            );
          })}
        </div>
        <span className="text-[11px] text-muted/80">
          3D Terrain · {allPlaces.length} tagged places · OpenStreetMap road routing
        </span>
      </div>
    </div>
  );
}
