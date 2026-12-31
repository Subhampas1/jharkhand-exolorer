import { useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  Minus,
  Plus,
  RotateCcw,
  Route,
  Tag,
  X,
} from 'lucide-react';
import {
  JHARKHAND_GEO_BOUNDS,
  JHARKHAND_MAP_PATH,
  JHARKHAND_MAP_SIZE,
  projectToJharkhandMap,
} from '../../../components/ui/JharkhandMapOutline';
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

type LabelDensity = 'key' | 'all' | 'route';

/**
 * Curated geographic spread of iconic places whose floating tags stay crisp
 * and non-overlapping at default 1x zoom.
 */
const KEY_LANDMARK_OFFSETS: Record<string, { dx: number; dy: number; shortLabel: string }> = {
  'parasnath-hill': { dx: 0, dy: -16, shortLabel: 'Parasnath' },
  'khandoli-dam': { dx: 14, dy: -12, shortLabel: 'Khandoli' },
  'baidyanath-dham': { dx: 12, dy: -14, shortLabel: 'Deoghar' },
  'maluti-temples': { dx: -8, dy: 18, shortLabel: 'Maluti' },
  'hundru-falls': { dx: 16, dy: -12, shortLabel: 'Hundru' },
  'patratu-valley': { dx: -20, dy: -13, shortLabel: 'Patratu' },
  'netarhat': { dx: -6, dy: 18, shortLabel: 'Netarhat' },
  'betla-national-park': { dx: -4, dy: -15, shortLabel: 'Betla' },
  'dalma-wildlife-sanctuary': { dx: 12, dy: 17, shortLabel: 'Dalma' },
  'maithon-dam': { dx: 18, dy: 12, shortLabel: 'Maithon' },
  'hazaribagh-wildlife-sanctuary': { dx: 0, dy: -15, shortLabel: 'Hazaribagh' },
  'palamu-forts': { dx: -16, dy: -12, shortLabel: 'Palamu' },
  'massanjore-dam': { dx: -18, dy: 14, shortLabel: 'Massanjore' },
  'udhwa-lake-bird-sanctuary': { dx: -20, dy: -12, shortLabel: 'Udhwa Lake' },
  'kiriburu': { dx: -4, dy: 18, shortLabel: 'Kiriburu' },
  'panchghagh-falls': { dx: -12, dy: 17, shortLabel: 'Panchghagh' },
  'tilaiya-dam': { dx: 0, dy: -15, shortLabel: 'Tilaiya' },
  'baba-basukinath-dham': { dx: 12, dy: -14, shortLabel: 'Basukinath' },
};

const SVG_PAD_X = 28;
const SVG_PAD_Y = 22;
const VIEW_W = JHARKHAND_MAP_SIZE.width + SVG_PAD_X * 2;
const VIEW_H = JHARKHAND_MAP_SIZE.height + SVG_PAD_Y * 2;
const BASE_VIEWBOX_CENTER_X = JHARKHAND_MAP_SIZE.width / 2;
const BASE_VIEWBOX_CENTER_Y = JHARKHAND_MAP_SIZE.height / 2;

const LAT_TICKS = [22, 23, 24, 25];
const LON_TICKS = [84, 85, 86, 87];

function formatKm(km: number): string {
  return km >= 100 ? `${Math.round(km)}` : `${km.toFixed(1)}`;
}

/**
 * Generates a gentle curved SVG quadratic path between two map coordinates
 * so overlapping or reverse legs remain visually distinct and graceful.
 */
function buildConnectorPath(
  from: { x: number; y: number },
  to: { x: number; y: number },
): { d: string; midX: number; midY: number } {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 0.01) {
    return { d: `M${from.x},${from.y} L${to.x},${to.y}`, midX: from.x, midY: from.y };
  }
  const offset = Math.min(10, dist * 0.14);
  const nx = -dy / dist;
  const ny = dx / dist;
  const cx = (from.x + to.x) / 2 + nx * offset;
  const cy = (from.y + to.y) / 2 + ny * offset;
  // Midpoint of quadratic bezier at t = 0.5
  const midX = 0.25 * from.x + 0.5 * cx + 0.25 * to.x;
  const midY = 0.25 * from.y + 0.5 * cy + 0.25 * to.y;
  return {
    d: `M${from.x.toFixed(2)},${from.y.toFixed(2)} Q${cx.toFixed(2)},${cy.toFixed(2)} ${to.x.toFixed(2)},${to.y.toFixed(2)}`,
    midX,
    midY,
  };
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
  const [labelDensity, setLabelDensity] = useState<LabelDensity>('key');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragOriginRef = useRef<{ clientX: number; clientY: number; panX: number; panY: number } | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const enrichedPlaces = useMemo(
    () =>
      allPlaces.map((place) => {
        const dossier = getPlaceDossier(place);
        const theme = PLACE_THEMES[dossier.theme];
        const point = projectToJharkhandMap(place.latitude, place.longitude);
        return {
          place,
          group: dossier.group,
          theme,
          x: point.x,
          y: point.y,
        };
      }),
    [allPlaces],
  );

  const selectedIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    selectedPlaces.forEach((p, idx) => map.set(p.slug, idx));
    return map;
  }, [selectedPlaces]);

  const placeCoordMap = useMemo(() => {
    const map = new Map<string, { x: number; y: number }>();
    enrichedPlaces.forEach((item) => map.set(item.place.slug, { x: item.x, y: item.y }));
    return map;
  }, [enrichedPlaces]);

  const visiblePlaces = useMemo(
    () =>
      enrichedPlaces.filter(
        (item) => activeGroup === 'all' || item.group === activeGroup || selectedIndexMap.has(item.place.slug),
      ),
    [enrichedPlaces, activeGroup, selectedIndexMap],
  );

  const hoveredItem = useMemo(
    () => (hoveredSlug ? enrichedPlaces.find((item) => item.place.slug === hoveredSlug) ?? null : null),
    [hoveredSlug, enrichedPlaces],
  );

  const lastSelectedPlace = selectedPlaces.length > 0 ? selectedPlaces[selectedPlaces.length - 1] : null;

  const hoverDistanceFromLastKm = useMemo(() => {
    if (!hoveredItem || !lastSelectedPlace) return null;
    if (selectedIndexMap.has(hoveredItem.place.slug)) return null;
    return calculateHaversineDistanceKm(lastSelectedPlace, hoveredItem.place);
  }, [hoveredItem, lastSelectedPlace, selectedIndexMap]);

  const projectedLegs = useMemo(
    () =>
      legs.map((leg, idx) => {
        const fromPt = placeCoordMap.get(leg.from.slug) ?? projectToJharkhandMap(leg.from.latitude, leg.from.longitude);
        const toPt = placeCoordMap.get(leg.to.slug) ?? projectToJharkhandMap(leg.to.latitude, leg.to.longitude);
        const path = buildConnectorPath(fromPt, toPt);
        return {
          ...leg,
          idx,
          ...path,
        };
      }),
    [legs, placeCoordMap],
  );

  // Percentage position helper matching our SVG viewBox (without pan/zoom applied, inside the zoomable inner frame)
  const toPct = (x: number, y: number) => ({
    left: `${((x + SVG_PAD_X) / VIEW_W) * 100}%`,
    top: `${((y + SVG_PAD_Y) / VIEW_H) * 100}%`,
  });

  const handleZoom = (delta: number) => {
    setZoom((prev) => {
      const next = Math.min(2.6, Math.max(1, Number((prev + delta).toFixed(2))));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    if ((e.target as HTMLElement).closest('button, a')) return;
    setIsDragging(true);
    dragOriginRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragOriginRef.current || !isDragging) return;
    const dx = e.clientX - dragOriginRef.current.clientX;
    const dy = e.clientY - dragOriginRef.current.clientY;
    const rect = containerRef.current?.getBoundingClientRect();
    const maxPanX = rect ? rect.width * (zoom - 1) * 0.48 : 220;
    const maxPanY = rect ? rect.height * (zoom - 1) * 0.48 : 180;
    setPan({
      x: Math.max(-maxPanX, Math.min(maxPanX, dragOriginRef.current.panX + dx)),
      y: Math.max(-maxPanY, Math.min(maxPanY, dragOriginRef.current.panY + dy)),
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragOriginRef.current = null;
  };

  const shouldShowFloatingLabel = (slug: string, isSelected: boolean, isHovered: boolean): boolean => {
    if (isSelected || isHovered) return true;
    if (labelDensity === 'route') return false;
    if (labelDensity === 'all') return true;
    if (activeGroup !== 'all') return visiblePlaces.length <= 24;
    if (zoom >= 1.75) return true;
    return slug in KEY_LANDMARK_OFFSETS;
  };

  const cycleLabelDensity = () => {
    setLabelDensity((prev) => (prev === 'key' ? 'all' : prev === 'all' ? 'route' : 'key'));
  };

  const labelDensityText =
    labelDensity === 'key' ? 'Key tags' : labelDensity === 'all' ? 'All tags' : 'Route only';

  return (
    <div className="space-y-4">
      {/* Hairline filter strip above the map */}
      <div className="flex flex-col gap-3 border-b border-white/10 pb-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
          role="tablist"
          aria-label="Filter tagged places on the Jharkhand map"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeGroup === 'all'}
            onClick={() => setActiveGroup('all')}
            className={cn(
              'relative pb-1 text-xs font-medium tracking-[0.04em] transition-colors cursor-pointer',
              activeGroup === 'all' ? 'text-aqua' : 'text-mist hover:text-warm-white',
            )}
          >
            All ({allPlaces.length})
            {activeGroup === 'all' && (
              <span className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-aqua" aria-hidden="true" />
            )}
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
                  'relative pb-1 text-xs font-medium tracking-[0.04em] transition-colors cursor-pointer whitespace-nowrap',
                  active ? 'text-aqua' : 'text-mist hover:text-warm-white',
                )}
              >
                {collection.shortLabel}
                <span className="ml-1 text-[10px] text-muted tabular-nums">{count}</span>
                {active && (
                  <span className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-aqua" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 self-start lg:self-auto">
          <button
            type="button"
            onClick={cycleLabelDensity}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-warm-white/90 hover:border-aqua/45 hover:text-aqua transition-colors cursor-pointer"
            title="Switch floating label visibility"
          >
            <Tag className="h-3 w-3 text-aqua" aria-hidden="true" />
            {labelDensityText}
          </button>
          <span className="hidden sm:inline text-[11px] text-muted">
            Click any pin to connect
          </span>
        </div>
      </div>

      {/* Main large interactive Jharkhand map canvas */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={cn(
          'relative w-full overflow-hidden rounded-[2.2rem] border border-white/24 bg-white/[0.06] backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_26px_70px_rgba(8,22,36,0.28)]',
          'min-h-[440px] sm:min-h-[540px] lg:min-h-[640px]',
          'flex items-center justify-center select-none',
          zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default',
        )}
      >
        {/* Layered atmospheric backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(240, 207, 160, 0.14), transparent 64%), radial-gradient(ellipse 56% 50% at 18% 18%, rgba(206, 232, 248, 0.16), transparent 60%), radial-gradient(ellipse 54% 52% at 84% 80%, rgba(164, 210, 230, 0.12), transparent 64%)',
          }}
        />

        {/* Subtle topographic dot grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage: 'radial-gradient(rgba(159, 184, 201, 0.5) 0.7px, transparent 0.7px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Corner compass rose & subtle title stamp */}
        <div className="pointer-events-none absolute left-5 top-5 z-20 flex items-center gap-2.5 text-mist/75">
          <Compass className="h-4 w-4 text-aqua/80" aria-hidden="true" />
          <div className="leading-none">
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-aqua/90">
              Jharkhand
            </p>
            <p className="mt-1 text-[10px] tracking-[0.06em] text-muted tabular-nums">
              21.95°–25.32° N · 83.29°–87.98° E
            </p>
          </div>
        </div>

        {/* Zoom & reset controls */}
        <div className="absolute right-5 top-5 z-30 flex items-center gap-1 rounded-full border border-white/24 bg-white/[0.10] p-1 backdrop-blur-xl">
          <button
            type="button"
            onClick={() => handleZoom(-0.35)}
            disabled={zoom <= 1}
            aria-label="Zoom out map"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-warm-white/85 hover:bg-white/10 disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="min-w-[2.6rem] text-center font-mono text-[11px] text-mist tabular-nums">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => handleZoom(0.35)}
            disabled={zoom >= 2.6}
            aria-label="Zoom in map"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-warm-white/85 hover:bg-white/10 disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Reset map view"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-aqua hover:bg-aqua/15 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Transformable inner map stage matching exact Jharkhand aspect ratio */}
        <div
          className={cn(
            'relative w-full max-w-[1040px] px-2 py-8 sm:px-6 sm:py-10',
            !isDragging && 'transition-transform duration-300 ease-out',
          )}
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: 'center center',
          }}
        >
          <div
            className="relative w-full"
            style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}` }}
          >
            {/* Vector map canvas: gridlines, silhouette, topographic contour glow, and route connectors */}
            <svg
              viewBox={`${-SVG_PAD_X} ${-SVG_PAD_Y} ${VIEW_W} ${VIEW_H}`}
              className="absolute inset-0 h-full w-full overflow-visible"
              aria-label="Interactive map of Jharkhand with clickable places"
              role="img"
            >
              <defs>
                <radialGradient id="jh-land-grad" cx="48%" cy="46%" r="62%">
                  <stop offset="0%" stopColor="rgba(54, 96, 126, 0.68)" />
                  <stop offset="55%" stopColor="rgba(34, 68, 94, 0.72)" />
                  <stop offset="100%" stopColor="rgba(24, 52, 74, 0.78)" />
                </radialGradient>
                <linearGradient id="jh-border-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(248, 240, 224, 0.88)" />
                  <stop offset="50%" stopColor="rgba(240, 207, 160, 0.78)" />
                  <stop offset="100%" stopColor="rgba(214, 234, 248, 0.82)" />
                </linearGradient>
                <filter id="jh-soft-glow" x="-15%" y="-15%" width="130%" height="130%">
                  <feGaussianBlur stdDeviation="4.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="route-glow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <clipPath id="jh-clip">
                  <path d={JHARKHAND_MAP_PATH} />
                </clipPath>
              </defs>

              {/* Graticule lines */}
              <g className="pointer-events-none" opacity="0.28">
                {LAT_TICKS.map((lat) => {
                  const y =
                    ((JHARKHAND_GEO_BOUNDS.maxLat - lat) /
                      (JHARKHAND_GEO_BOUNDS.maxLat - JHARKHAND_GEO_BOUNDS.minLat)) *
                    JHARKHAND_MAP_SIZE.height;
                  return (
                    <g key={lat}>
                      <line
                        x1={-12}
                        y1={y}
                        x2={JHARKHAND_MAP_SIZE.width + 12}
                        y2={y}
                        stroke="rgba(159,184,201,0.3)"
                        strokeWidth={0.35}
                        strokeDasharray="2 3"
                      />
                      <text
                        x={-16}
                        y={y + 1.2}
                        textAnchor="end"
                        fill="rgba(159,184,201,0.7)"
                        fontSize={3.6}
                        fontFamily="ui-monospace, SFMono-Regular, monospace"
                      >
                        {lat}°N
                      </text>
                    </g>
                  );
                })}
                {LON_TICKS.map((lon) => {
                  const x =
                    ((lon - JHARKHAND_GEO_BOUNDS.minLon) /
                      (JHARKHAND_GEO_BOUNDS.maxLon - JHARKHAND_GEO_BOUNDS.minLon)) *
                    JHARKHAND_MAP_SIZE.width;
                  return (
                    <g key={lon}>
                      <line
                        x1={x}
                        y1={-10}
                        x2={x}
                        y2={JHARKHAND_MAP_SIZE.height + 10}
                        stroke="rgba(159,184,201,0.3)"
                        strokeWidth={0.35}
                        strokeDasharray="2 3"
                      />
                      <text
                        x={x}
                        y={JHARKHAND_MAP_SIZE.height + 16}
                        textAnchor="middle"
                        fill="rgba(159,184,201,0.7)"
                        fontSize={3.6}
                        fontFamily="ui-monospace, SFMono-Regular, monospace"
                      >
                        {lon}°E
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Soft golden exterior ambient aura behind Jharkhand */}
              <path
                d={JHARKHAND_MAP_PATH}
                fill="none"
                stroke="rgba(232, 190, 130, 0.2)"
                strokeWidth={5.5}
                strokeLinejoin="round"
                filter="url(#jh-soft-glow)"
              />

              {/* Main Jharkhand landmass silhouette */}
              <path
                d={JHARKHAND_MAP_PATH}
                fill="url(#jh-land-grad)"
                stroke="url(#jh-border-grad)"
                strokeWidth={1.15}
                strokeLinejoin="round"
              />

              {/* Delicate inner topographic plateau rings clipped inside state borders */}
              <g clipPath="url(#jh-clip)" opacity="0.22" className="pointer-events-none">
                {[0.86, 0.68, 0.5, 0.32].map((scale) => (
                  <path
                    key={scale}
                    d={JHARKHAND_MAP_PATH}
                    fill="none"
                    stroke="rgba(232, 190, 130, 0.55)"
                    strokeWidth={0.45}
                    transform={`translate(${BASE_VIEWBOX_CENTER_X * (1 - scale)}, ${
                      BASE_VIEWBOX_CENTER_Y * (1 - scale)
                    }) scale(${scale})`}
                  />
                ))}
              </g>

              {/* Faint division label watermarks for geographic orientation */}
              <g className="pointer-events-none" opacity="0.24">
                <text x={50} y={76} fill="#9fb8c9" fontSize={4.2} letterSpacing="0.9" textAnchor="middle">
                  PALAMU
                </text>
                <text x={135} y={62} fill="#9fb8c9" fontSize={4.2} letterSpacing="0.9" textAnchor="middle">
                  NORTH CHOTANAGPUR
                </text>
                <text x={198} y={38} fill="#9fb8c9" fontSize={4.0} letterSpacing="0.7" textAnchor="middle">
                  SANTHAL
                </text>
                <text x={198} y={43} fill="#9fb8c9" fontSize={4.0} letterSpacing="0.7" textAnchor="middle">
                  PARGANA
                </text>
                <text x={96} y={108} fill="#9fb8c9" fontSize={4.2} letterSpacing="0.9" textAnchor="middle">
                  SOUTH CHOTANAGPUR
                </text>
                <text x={134} y={139} fill="#9fb8c9" fontSize={4.2} letterSpacing="0.9" textAnchor="middle">
                  KOLHAN
                </text>
              </g>

              {/* Glowing connected route lines */}
              {projectedLegs.length > 0 && (
                <g className="pointer-events-none">
                  {projectedLegs.map((leg) => (
                    <g key={`${leg.from.slug}-${leg.to.slug}-${leg.idx}`}>
                      {/* Outer soft bloom */}
                      <path
                        d={leg.d}
                        fill="none"
                        stroke="rgba(232, 190, 130, 0.36)"
                        strokeWidth={3.4}
                        strokeLinecap="round"
                        filter="url(#route-glow)"
                      />
                      {/* Base hairline */}
                      <path
                        d={leg.d}
                        fill="none"
                        stroke="#e8be82"
                        strokeWidth={1.15}
                        strokeLinecap="round"
                      />
                      {/* Animated directional dashes */}
                      <path
                        d={leg.d}
                        fill="none"
                        stroke="#fff4dc"
                        strokeWidth={0.8}
                        strokeLinecap="round"
                        strokeDasharray="2.8 4.4"
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          from="14.4"
                          to="0"
                          dur="2.4s"
                          repeatCount="indefinite"
                        />
                      </path>
                    </g>
                  ))}
                </g>
              )}
            </svg>

            {/* Floating distance badges at the midpoint of every connected route leg */}
            {projectedLegs.map((leg) => {
              const pos = toPct(leg.midX, leg.midY);
              return (
                <div
                  key={`badge-${leg.from.slug}-${leg.to.slug}-${leg.idx}`}
                  style={{
                    left: pos.left,
                    top: pos.top,
                    transform: `translate(-50%, -50%) scale(${1 / Math.sqrt(zoom)})`,
                  }}
                  className="pointer-events-none absolute z-20 rounded-full border border-aqua/75 bg-[#1f3c54]/85 px-2 py-0.5 font-mono text-[10px] font-semibold text-aqua shadow-[0_6px_18px_rgba(10,24,38,0.34)] backdrop-blur-xl tabular-nums whitespace-nowrap"
                >
                  {formatKm(leg.distanceKm)} km
                </div>
              );
            })}

            {/* Floating interactive place pins & name tags */}
            {visiblePlaces.map(({ place, theme, x, y }) => {
              const routeIdx = selectedIndexMap.get(place.slug);
              const isSelected = routeIdx !== undefined;
              const isHovered = hoveredSlug === place.slug;
              const pos = toPct(x, y);
              const showLabel = shouldShowFloatingLabel(place.slug, isSelected, isHovered);
              const offsetMeta = KEY_LANDMARK_OFFSETS[place.slug];
              const displayName =
                isSelected || isHovered || labelDensity === 'all' || activeGroup !== 'all'
                  ? place.name
                  : offsetMeta?.shortLabel ?? place.name;

              const labelLeft = !isSelected && offsetMeta ? offsetMeta.dx < -10 : false;
              const labelBelow = !isSelected && offsetMeta ? offsetMeta.dy > 8 : false;

              return (
                <div
                  key={place.slug}
                  style={{
                    left: pos.left,
                    top: pos.top,
                    transform: `translate(-50%, -50%) scale(${1 / Math.pow(zoom, 0.55)})`,
                    zIndex: isHovered ? 40 : isSelected ? 30 : showLabel ? 15 : 10,
                  }}
                  className="absolute"
                >
                  <button
                    type="button"
                    onClick={() => onTogglePlace(place.slug)}
                    onMouseEnter={() => setHoveredSlug(place.slug)}
                    onMouseLeave={() => setHoveredSlug((curr) => (curr === place.slug ? null : curr))}
                    onFocus={() => setHoveredSlug(place.slug)}
                    onBlur={() => setHoveredSlug((curr) => (curr === place.slug ? null : curr))}
                    aria-label={
                      isSelected
                        ? `${place.name} (Stop ${routeIdx + 1}). Click to remove from route.`
                        : `${place.name}, ${place.districtName}. Click to add to route.`
                    }
                    className={cn(
                      'group relative flex items-center justify-center rounded-full transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua',
                      isSelected
                        ? 'h-7 w-7 border-2 border-[#fff3d6] bg-aqua text-[#0a1216] shadow-[0_0_24px_rgba(232,190,130,0.68)]'
                        : isHovered
                          ? 'h-4 w-4 border border-white/90 shadow-[0_0_16px_rgba(232,190,130,0.6)] scale-125'
                          : 'h-2.5 w-2.5 sm:h-3 sm:w-3 border border-white/45 hover:scale-125',
                    )}
                    style={
                      !isSelected
                        ? {
                            backgroundColor: theme.accentHex,
                            boxShadow: `0 0 12px ${theme.accentHex}88`,
                          }
                        : undefined
                    }
                  >
                    {isSelected && (
                      <span className="font-mono text-[10px] font-bold leading-none tabular-nums">
                        {String(routeIdx + 1).padStart(2, '0')}
                      </span>
                    )}
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-1.5 rounded-full border border-aqua/45 animate-ping [animation-duration:2.8s]"
                      />
                    )}
                  </button>

                  {showLabel && (
                    <span
                      className={cn(
                        'pointer-events-none absolute whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-medium tracking-[0.02em] backdrop-blur-md transition-all',
                        isSelected
                          ? 'border border-aqua/80 bg-[#1c384e]/90 text-warm-white shadow-[0_6px_18px_rgba(10,24,38,0.38)]'
                          : isHovered
                            ? 'border border-white/40 bg-[#1e3a52]/88 text-warm-white shadow-[0_6px_18px_rgba(10,24,38,0.34)]'
                            : 'border border-white/22 bg-[#1e3a52]/56 text-warm-white/92',
                        labelLeft
                          ? 'right-full mr-1.5 top-1/2 -translate-y-1/2'
                          : labelBelow
                            ? 'left-1/2 top-full mt-1.5 -translate-x-1/2'
                            : 'left-1/2 bottom-full mb-1.5 -translate-x-1/2',
                      )}
                    >
                      {displayName}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Floating preview glass card (bottom-left, non-overlapping) */}
        {hoveredItem && (
          <div className="absolute bottom-5 left-5 z-40 hidden w-[300px] overflow-hidden rounded-2xl border border-white/24 bg-[#1c384e]/72 p-3 shadow-[0_18px_50px_rgba(8,22,36,0.42)] backdrop-blur-2xl sm:block">
            <div className="flex items-start gap-3">
              <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-bg-primary">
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
                    Connected as Stop {String((selectedIndexMap.get(hoveredItem.place.slug) ?? 0) + 1).padStart(2, '0')}
                  </p>
                ) : hoverDistanceFromLastKm !== null && lastSelectedPlace ? (
                  <p className="font-mono text-[10px] text-aqua tabular-nums">
                    +{formatKm(hoverDistanceFromLastKm)} km from {lastSelectedPlace.name}
                  </p>
                ) : (
                  <p className="text-[10px] text-muted">Click pin to start route here</p>
                )}
              </div>
            </div>
            <div className="mt-2.5 flex items-center gap-2 border-t border-white/10 pt-2.5">
              <button
                type="button"
                onClick={() => onTogglePlace(hoveredItem.place.slug)}
                className={cn(
                  'flex-1 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer',
                  selectedIndexMap.has(hoveredItem.place.slug)
                    ? 'border border-white/16 bg-white/8 text-warm-white hover:bg-error/20 hover:text-error'
                    : 'bg-aqua text-[#0a1216] hover:bg-aqua/90',
                )}
              >
                {selectedIndexMap.has(hoveredItem.place.slug) ? 'Disconnect stop' : 'Connect stop'}
              </button>
              <button
                type="button"
                onClick={() => onOpenPlace(hoveredItem.place.slug)}
                className="inline-flex items-center gap-1 rounded-full border border-white/14 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-warm-white hover:border-aqua/50 hover:text-aqua transition-colors cursor-pointer"
              >
                About
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* Live floating distance readout (bottom-right) */}
        <div className="absolute bottom-5 right-5 z-30 flex items-center gap-3 rounded-full border border-aqua/40 bg-[#1c384e]/68 px-4 py-2 backdrop-blur-2xl shadow-[0_12px_36px_rgba(8,22,36,0.30)]">
          <Route className="h-4 w-4 text-aqua shrink-0" aria-hidden="true" />
          <div className="flex items-baseline gap-2.5 text-xs">
            <span className="font-mono font-semibold text-warm-white tabular-nums">
              {selectedPlaces.length} {selectedPlaces.length === 1 ? 'stop' : 'stops'}
            </span>
            {legs.length > 0 && (
              <>
                <span className="text-white/25" aria-hidden="true">·</span>
                <span className="font-mono font-semibold text-aqua tabular-nums">
                  {totalDistanceKm.toFixed(1)} km total
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Subtle legend row below map */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-[11px] text-muted">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          {PLACE_COLLECTIONS.map((col) => {
            const dotColor = PLACE_THEMES[col.defaultTheme].accentHex;
            return (
              <span key={col.id} className="inline-flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: dotColor, boxShadow: `0 0 8px ${dotColor}88` }}
                  aria-hidden="true"
                />
                {col.shortLabel}
              </span>
            );
          })}
        </div>
        <span>Straight-line (air) distance between connected coordinates</span>
      </div>
    </div>
  );
}
