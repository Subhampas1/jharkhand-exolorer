import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Plus,
  Route,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/ui/Button';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { useTripPlan, type TripStop } from '../../hooks/useTripPlan';
import {
  buildOpenStreetMapDirectionsUrl,
  calculateHaversineDistanceKm,
} from '../../lib/geo/haversine';
import { cn } from '../../lib/utils';
import { JHARKHAND_DISTRICTS, JHARKHAND_PLACES } from '../home/data/previewContent';
import { getPlaceDossier } from '../destinations/placeArchive';
import { PLACE_COLLECTIONS, type PlaceCollectionGroup } from '../destinations/placeThemes';
import { getRealPlacePhoto } from '../destinations/realPlacePhotos';
import { JharkhandRouteMap, type RouteLeg } from './components/JharkhandRouteMap';

interface TripPlannerPageProps {
  onNavigate: (to: string) => void;
}

interface StarterRoute {
  id: string;
  title: string;
  subtitle: string;
  slugs: readonly string[];
}

const STARTER_ROUTES: readonly StarterRoute[] = [
  {
    id: 'ranchi-waterfalls',
    title: 'Ranchi Waterfall Circuit',
    subtitle: 'Four signature plateau cascades connected across the Ranchi escarpment',
    slugs: ['patratu-valley', 'hundru-falls', 'jonha-falls', 'sita-falls', 'dassam-falls'],
  },
  {
    id: 'sacred-summits',
    title: 'Sacred & Summit Trail',
    subtitle: 'Giridih granite lakes and Jain peak to the temples of Deoghar and Dumka',
    slugs: ['khandoli-dam', 'parasnath-hill', 'baidyanath-dham', 'trikut-pahar', 'baba-basukinath-dham'],
  },
  {
    id: 'palamu-highlands',
    title: 'Betla & Netarhat Highlands',
    subtitle: 'Royal forts, tiger reserve forest, tallest waterfall, and dawn ridge',
    slugs: ['palamu-forts', 'betla-national-park', 'lodh-falls', 'netarhat'],
  },
];

function formatDistance(km: number): string {
  return `${km.toFixed(1)} km`;
}

/**
 * Nearest-neighbor route optimizer keeping Stop 01 fixed as the starting point.
 */
function optimizeRouteOrder(
  items: readonly { slug: string; note: string; latitude: number; longitude: number }[],
): TripStop[] {
  if (items.length <= 2) return items.map(({ slug, note }) => ({ slug, note }));
  const remaining = items.slice(1);
  const ordered = [items[0]];

  while (remaining.length > 0) {
    const current = ordered[ordered.length - 1];
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < remaining.length; i += 1) {
      const dist = calculateHaversineDistanceKm(current, remaining[i]);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    ordered.push(remaining.splice(bestIdx, 1)[0]);
  }

  return ordered.map(({ slug, note }) => ({ slug, note }));
}

export function TripPlannerPage({ onNavigate }: TripPlannerPageProps) {
  const { stops, toggleStop, removeStop, moveStop, updateNote, replaceStops, clearStops } =
    useTripPlan();
  const [copied, setCopied] = useState(false);
  const [optimizedNote, setOptimizedNote] = useState<string | null>(null);
  const [addSearch, setAddSearch] = useState('');
  const [addDistrict, setAddDistrict] = useState('all');
  const [addGroup, setAddGroup] = useState<PlaceCollectionGroup | 'all'>('all');

  const placeBySlug = useMemo(() => {
    const map = new Map<string, (typeof JHARKHAND_PLACES)[number]>();
    JHARKHAND_PLACES.forEach((p) => map.set(p.slug, p));
    return map;
  }, []);

  const savedPlaces = useMemo(
    () =>
      stops
        .map((stop) => {
          const place = placeBySlug.get(stop.slug);
          return place ? { ...stop, place } : null;
        })
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [stops, placeBySlug],
  );

  const selectedPlaceRecords = useMemo(() => savedPlaces.map((s) => s.place), [savedPlaces]);

  const legs = useMemo<RouteLeg[]>(() => {
    const result: RouteLeg[] = [];
    for (let i = 0; i < savedPlaces.length - 1; i += 1) {
      const from = savedPlaces[i].place;
      const to = savedPlaces[i + 1].place;
      result.push({
        from,
        to,
        distanceKm: calculateHaversineDistanceKm(from, to),
      });
    }
    return result;
  }, [savedPlaces]);

  const totalDistanceKm = useMemo(
    () => Number(legs.reduce((sum, leg) => sum + leg.distanceKm, 0).toFixed(2)),
    [legs],
  );

  const longestLeg = useMemo(() => {
    if (legs.length === 0) return null;
    return legs.reduce((max, leg) => (leg.distanceKm > max.distanceKm ? leg : max), legs[0]);
  }, [legs]);

  const lastPlace = selectedPlaceRecords.length > 0 ? selectedPlaceRecords[selectedPlaceRecords.length - 1] : null;

  const availablePlaces = useMemo(() => {
    const q = addSearch.trim().toLowerCase();
    const selectedSlugs = new Set(stops.map((s) => s.slug));
    const filtered = JHARKHAND_PLACES.filter((d) => {
      if (selectedSlugs.has(d.slug)) return false;
      const matchesDistrict = addDistrict === 'all' || d.districtId === addDistrict;
      const matchesGroup = addGroup === 'all' || getPlaceDossier(d).group === addGroup;
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.districtName.toLowerCase().includes(q) ||
        d.categoryLabel.toLowerCase().includes(q);
      return matchesDistrict && matchesGroup && matchesQuery;
    });

    if (lastPlace) {
      return filtered
        .map((place) => ({
          place,
          distanceFromLastKm: calculateHaversineDistanceKm(lastPlace, place),
        }))
        .sort((a, b) => a.distanceFromLastKm - b.distanceFromLastKm);
    }

    return filtered.map((place) => ({
      place,
      distanceFromLastKm: null as number | null,
    }));
  }, [stops, addSearch, addDistrict, addGroup, lastPlace]);

  const handleLoadStarter = (route: StarterRoute) => {
    const validStops = route.slugs
      .filter((slug) => placeBySlug.has(slug))
      .map((slug) => ({ slug, note: '' }));
    replaceStops(validStops);
    setOptimizedNote(null);
  };

  const handleOptimize = () => {
    if (savedPlaces.length <= 2) return;
    const beforeKm = totalDistanceKm;
    const reordered = optimizeRouteOrder(
      savedPlaces.map((item) => ({
        slug: item.slug,
        note: item.note,
        latitude: item.place.latitude,
        longitude: item.place.longitude,
      })),
    );
    let afterKm = 0;
    for (let i = 0; i < reordered.length - 1; i += 1) {
      const a = placeBySlug.get(reordered[i].slug);
      const b = placeBySlug.get(reordered[i + 1].slug);
      if (a && b) afterKm += calculateHaversineDistanceKm(a, b);
    }
    const saved = beforeKm - afterKm;
    replaceStops(reordered);
    setOptimizedNote(
      saved > 0.5
        ? `Reordered from Stop 01 — saved ${saved.toFixed(1)} km`
        : 'Already in shortest order from Stop 01',
    );
    window.setTimeout(() => setOptimizedNote(null), 3800);
  };

  const handleCopy = async () => {
    const lines: string[] = ['Jharkhand Connected Route Plan'];
    savedPlaces.forEach((item, idx) => {
      lines.push(
        `${String(idx + 1).padStart(2, '0')}. ${item.place.name} (${item.place.districtName})${
          item.note.trim() ? ` — ${item.note.trim()}` : ''
        }`,
      );
      if (legs[idx]) {
        lines.push(`    ↓ ${formatDistance(legs[idx].distanceKm)} straight-line to ${legs[idx].to.name}`);
      }
    });
    if (legs.length > 0) {
      lines.push('');
      lines.push(`Total straight-line distance: ${formatDistance(totalDistanceKm)} across ${legs.length} legs`);
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleClear = () => {
    clearStops();
    setOptimizedNote(null);
  };

  const computeStarterDistance = (slugs: readonly string[]): number => {
    let total = 0;
    for (let i = 0; i < slugs.length - 1; i += 1) {
      const a = placeBySlug.get(slugs[i]);
      const b = placeBySlug.get(slugs[i + 1]);
      if (a && b) total += calculateHaversineDistanceKm(a, b);
    }
    return total;
  };

  return (
    <section className="relative z-10 mx-auto max-w-7xl pl-[4.75rem] pr-6 py-12 sm:pl-24 md:pr-10 md:py-16 2xl:px-10 space-y-14">
      {/* Editorial masthead + live distance ribbon */}
      <header className="flex flex-col gap-6 border-b border-white/10 pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2.5 max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-aqua">
            Interactive Route Atlas
          </p>
          <h1 className="font-display text-[clamp(2.3rem,4.4vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.025em] text-warm-white">
            Plan Your Jharkhand Route
          </h1>
          <p className="text-sm text-mist leading-relaxed">
            Tap any glowing place on the map to connect your stops in order and measure each leg and your total distance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <div className="flex items-center gap-6 border-r border-white/10 pr-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted">Stops</p>
              <p className="font-display text-2xl text-warm-white tabular-nums leading-tight">
                {savedPlaces.length}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted">Connections</p>
              <p className="font-display text-2xl text-warm-white tabular-nums leading-tight">
                {legs.length}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted">Total Distance</p>
              <p className="font-display text-2xl text-aqua tabular-nums leading-tight">
                {totalDistanceKm.toFixed(1)}
                <span className="ml-1 font-sans text-xs font-medium text-aqua/80">km</span>
              </p>
            </div>
          </div>

          {savedPlaces.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {savedPlaces.length >= 3 && (
                <Button variant="secondary" size="sm" onClick={handleOptimize}>
                  <Sparkles className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
                  Shortest order
                </Button>
              )}
              <Button variant="primary" size="sm" onClick={handleCopy}>
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy route
                  </>
                )}
              </Button>
              <Button variant="secondary" size="sm" onClick={handleClear}>
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Clear
              </Button>
            </div>
          )}
        </div>
      </header>

      {/* Big Interactive Jharkhand Map */}
      <JharkhandRouteMap
        allPlaces={JHARKHAND_PLACES}
        selectedPlaces={selectedPlaceRecords}
        legs={legs}
        totalDistanceKm={totalDistanceKm}
        onTogglePlace={(slug) => {
          toggleStop(slug);
          setOptimizedNote(null);
        }}
        onOpenPlace={(slug) => onNavigate(`/destinations/${slug}`)}
      />

      {/* Connected Route Timeline & Leg-by-Leg Distance Breakdown */}
      <section className="space-y-6" aria-labelledby="route-connections-heading">
        <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-aqua">
              Connected Itinerary
            </p>
            <h2
              id="route-connections-heading"
              className="font-display text-2xl sm:text-3xl font-normal text-warm-white"
            >
              Stops &amp; Leg Distances
            </h2>
          </div>

          {optimizedNote ? (
            <p className="text-xs font-medium text-aqua">{optimizedNote}</p>
          ) : legs.length > 0 ? (
            <p className="text-xs text-mist tabular-nums">
              {legs.length} {legs.length === 1 ? 'leg' : 'legs'} · Average{' '}
              <span className="text-warm-white font-medium">
                {formatDistance(totalDistanceKm / legs.length)}
              </span>{' '}
              per leg
            </p>
          ) : null}
        </div>

        {savedPlaces.length === 0 ? (
          <div className="space-y-8">
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-aqua/30 bg-aqua/10 text-aqua">
                <Route className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="font-display text-2xl text-warm-white">
                Click any tagged place on the map above to start connecting
              </p>
              <p className="max-w-lg text-sm text-mist">
                As you connect two or more places, glowing lines trace your route and calculate the straight-line distance between each stop and your total trip distance.
              </p>
            </div>

            {/* One-click starter routes */}
            <div className="space-y-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                Or try a ready-made circuit
              </p>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {STARTER_ROUTES.map((route) => {
                  const km = computeStarterDistance(route.slugs);
                  return (
                    <button
                      key={route.id}
                      type="button"
                      onClick={() => handleLoadStarter(route)}
                      className="group flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left transition-all hover:border-aqua/45 hover:bg-white/[0.06] cursor-pointer"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-aqua tabular-nums">
                            {route.slugs.length} stops · {km.toFixed(1)} km
                          </span>
                          <ArrowRight
                            className="h-4 w-4 text-mist transition-transform group-hover:translate-x-1 group-hover:text-aqua"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="font-display text-xl text-warm-white group-hover:text-aqua transition-colors">
                          {route.title}
                        </p>
                        <p className="text-xs text-mist leading-relaxed">{route.subtitle}</p>
                      </div>
                      <p className="border-t border-white/8 pt-3 text-[11px] text-muted truncate">
                        {route.slugs
                          .map((slug) => placeBySlug.get(slug)?.name)
                          .filter(Boolean)
                          .join(' → ')}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-0">
            <ol>
              {savedPlaces.map((item, idx) => {
                const leg = legs[idx];
                const osmUrl = leg ? buildOpenStreetMapDirectionsUrl(leg.from, leg.to) : null;

                return (
                  <li key={item.slug}>
                    {/* Stop row */}
                    <GlassCard className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-3.5 shrink-0">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-aqua/55 bg-aqua/15 font-mono text-sm font-bold text-aqua tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigate(`/destinations/${item.slug}`)}
                          className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-bg-primary cursor-pointer"
                        >
                          <EditorialImage
                            src={getRealPlacePhoto(item.place.slug, item.place.imageSrc)}
                            fallbackSrc={item.place.imageSrc}
                            alt={item.place.imageAlt}
                            fallbackLabel={item.place.name}
                            className="h-full w-full"
                          />
                        </button>
                      </div>

                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <button
                            type="button"
                            onClick={() => onNavigate(`/destinations/${item.slug}`)}
                            className="font-display text-xl text-warm-white hover:text-aqua transition-colors cursor-pointer"
                          >
                            {item.place.name}
                          </button>
                          <span className="text-xs text-mist">
                            {item.place.districtName} · {item.place.categoryLabel}
                          </span>
                        </div>

                        <input
                          type="text"
                          value={item.note}
                          onChange={(e) => updateNote(item.slug, e.target.value)}
                          placeholder="Add visit time or note…"
                          aria-label={`Note for ${item.place.name}`}
                          className="w-full max-w-xl rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs text-warm-white placeholder:text-muted/65 focus:border-aqua/55 focus:outline-none"
                        />
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => moveStop(idx, -1)}
                          disabled={idx === 0}
                          aria-label={`Move ${item.place.name} up`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-warm-white hover:bg-white/12 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveStop(idx, 1)}
                          disabled={idx === savedPlaces.length - 1}
                          aria-label={`Move ${item.place.name} down`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-warm-white hover:bg-white/12 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeStop(item.slug)}
                          aria-label={`Remove ${item.place.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-muted hover:bg-error/20 hover:text-error cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </GlassCard>

                    {/* Leg distance connector between Stop i and Stop i + 1 */}
                    {leg && osmUrl && (
                      <div className="flex flex-wrap items-center gap-3 pl-5 sm:pl-9 py-2.5">
                        <div className="flex flex-col items-center">
                          <span className="h-7 w-[1.5px] bg-gradient-to-b from-aqua/70 via-aqua to-aqua/70" aria-hidden="true" />
                        </div>

                        <div className="flex flex-1 flex-wrap items-center justify-between gap-3 rounded-full border border-aqua/25 bg-aqua/[0.06] px-4 py-2">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                              Leg {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="text-warm-white/90 font-medium">{leg.from.name}</span>
                            <ArrowRight className="h-3 w-3 text-aqua shrink-0" aria-hidden="true" />
                            <span className="text-warm-white/90 font-medium">{leg.to.name}</span>
                          </div>

                          <div className="flex items-center gap-4">
                            <span className="font-mono text-sm font-semibold text-aqua tabular-nums">
                              {formatDistance(leg.distanceKm)}
                              <span className="ml-1.5 font-sans text-[10px] font-normal text-muted">
                                straight-line
                              </span>
                            </span>
                            <a
                              href={osmUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-medium text-mist hover:text-aqua transition-colors whitespace-nowrap"
                            >
                              Road route
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>

            {/* Total Trip Distance Summary Strip */}
            <div className="mt-6 flex flex-col gap-5 rounded-3xl border border-aqua/45 bg-white/[0.10] p-6 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.44),0_20px_54px_rgba(8,22,36,0.28)] sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-aqua">
                  Total Connected Distance
                </p>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <p className="font-display text-[clamp(2rem,3.6vw,3rem)] font-normal leading-none text-warm-white tabular-nums">
                    {totalDistanceKm.toFixed(1)}{' '}
                    <span className="font-sans text-base font-medium text-aqua">km</span>
                  </p>
                  <p className="text-xs text-mist tabular-nums">
                    {savedPlaces.length} {savedPlaces.length === 1 ? 'stop' : 'stops'} ·{' '}
                    {legs.length} {legs.length === 1 ? 'connection' : 'connections'}
                  </p>
                </div>
                {longestLeg && legs.length > 1 && (
                  <p className="text-xs text-muted">
                    Longest leg: <span className="text-warm-white/85">{longestLeg.from.name}</span> →{' '}
                    <span className="text-warm-white/85">{longestLeg.to.name}</span> (
                    <span className="font-mono text-aqua/90 tabular-nums">
                      {formatDistance(longestLeg.distanceKm)}
                    </span>
                    )
                  </p>
                )}
                {savedPlaces.length === 1 && (
                  <p className="text-xs text-mist">
                    Connect one more place on the map or below to measure your first leg.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {savedPlaces.length >= 3 && (
                  <Button variant="secondary" size="sm" onClick={handleOptimize}>
                    <Sparkles className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
                    Shortest order
                  </Button>
                )}
                <Button variant="primary" size="sm" onClick={handleCopy}>
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied itinerary
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy with distances
                    </>
                  )}
                </Button>
              </div>
            </div>

            <p className="pt-2 text-[11px] text-muted">
              Distances are straight-line (great-circle) estimates between place coordinates. Use “Road route” on any leg to open driving directions on OpenStreetMap.
            </p>
          </div>
        )}
      </section>

      {/* Add More Places Picker (sorted by proximity to last connected stop when a route exists) */}
      <section className="space-y-6 border-t border-white/10 pt-10" aria-labelledby="add-stops-heading">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-aqua">
              {lastPlace ? `Nearest to ${lastPlace.name}` : 'All Destinations'}
            </p>
            <h2
              id="add-stops-heading"
              className="font-display text-2xl sm:text-3xl font-normal text-warm-white"
            >
              Connect More Places
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-aqua/80"
                aria-hidden="true"
              />
              <input
                type="search"
                value={addSearch}
                onChange={(e) => setAddSearch(e.target.value)}
                placeholder="Search place or city…"
                aria-label="Filter places to connect"
                className="rounded-full border border-white/12 bg-white/6 py-1.5 pl-8 pr-3 text-xs text-warm-white placeholder:text-muted/70 focus:border-aqua/60 focus:outline-none"
              />
            </div>
            <select
              aria-label="Filter places by district"
              value={addDistrict}
              onChange={(e) => setAddDistrict(e.target.value)}
              className="rounded-full border border-white/12 bg-bg-secondary px-3 py-1.5 text-xs text-warm-white focus:border-aqua/60 focus:outline-none"
            >
              <option value="all">All districts</option>
              {[...JHARKHAND_DISTRICTS]
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
            </select>
            <button
              type="button"
              onClick={() => onNavigate('/destinations')}
              className="inline-flex items-center gap-1 text-xs text-aqua hover:text-warm-white cursor-pointer"
            >
              Explore all
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Hairline theme tabs */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/8 pb-2.5">
          <button
            type="button"
            onClick={() => setAddGroup('all')}
            className={cn(
              'text-xs font-medium transition-colors cursor-pointer',
              addGroup === 'all' ? 'text-aqua' : 'text-mist hover:text-warm-white',
            )}
          >
            All themes
          </button>
          {PLACE_COLLECTIONS.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => setAddGroup(col.id)}
              className={cn(
                'text-xs font-medium transition-colors cursor-pointer',
                addGroup === col.id ? 'text-aqua' : 'text-mist hover:text-warm-white',
              )}
            >
              {col.shortLabel}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {availablePlaces.slice(0, 12).map(({ place, distanceFromLastKm }) => (
            <GlassCard
              key={place.slug}
              variant="subtle"
              className="flex items-center justify-between gap-3 rounded-2xl p-3 transition-colors hover:border-aqua/30"
            >
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => onNavigate(`/destinations/${place.slug}`)}
                  className="h-13 w-14 shrink-0 overflow-hidden rounded-xl bg-bg-primary cursor-pointer"
                >
                  <EditorialImage
                    src={getRealPlacePhoto(place.slug, place.imageSrc)}
                    fallbackSrc={place.imageSrc}
                    alt={place.imageAlt}
                    fallbackLabel={place.name}
                    className="h-full w-full"
                  />
                </button>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-warm-white">{place.name}</p>
                  <p className="truncate text-[11px] text-mist">{place.districtName}</p>
                  {distanceFromLastKm !== null && (
                    <p className="font-mono text-[10px] text-aqua/90 tabular-nums">
                      +{formatDistance(distanceFromLastKm)} from last stop
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  toggleStop(place.slug);
                  setOptimizedNote(null);
                }}
                aria-label={`Connect ${place.name} to route`}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-aqua/35 bg-aqua/15 text-aqua hover:bg-aqua hover:text-[#0c1419] transition-all cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </GlassCard>
          ))}
        </div>

        {availablePlaces.length === 0 && (
          <p className="py-8 text-center text-sm text-muted">
            No matching places left to connect for this filter.
          </p>
        )}
      </section>
    </section>
  );
}
