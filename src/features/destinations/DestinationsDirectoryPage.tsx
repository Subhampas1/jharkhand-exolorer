import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Bookmark, ChevronDown, Search, X } from 'lucide-react';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { EmptyState } from '../../components/ui/EmptyState';
import { Button } from '../../components/ui/Button';
import { useTripPlan } from '../../hooks/useTripPlan';
import { JHARKHAND_DISTRICTS, JHARKHAND_PLACES, type JharkhandPlace } from '../home/data/previewContent';
import { getPlaceDossier, getPlaceThemeConfig } from './placeArchive';
import { getRealPlacePhoto } from './realPlacePhotos';
import { PLACE_COLLECTIONS, type PlaceCollectionGroup } from './placeThemes';
import {
  FolkArtTileFrame,
  FolkChapterDivider,
  getFolkStyleForIndex,
} from '../home/components/JharkhandFolkArt';
import {
  IconicLandmarksAccordion,
  InteractiveThemeStage,
} from './ExploreInteractiveShowcase';
import { cn } from '../../lib/utils';

interface DestinationsDirectoryPageProps {
  onNavigate: (to: string) => void;
}

type SortOption = 'curated' | 'name' | 'district';

const SPOTLIGHT_SLUGS = [
  'khandoli-dam',
  'hundru-falls',
  'parasnath-hill',
  'patratu-valley',
  'netarhat',
  'lodh-falls',
] as const;

const COLLECTION_COVERS: Record<PlaceCollectionGroup, string> = {
  'waterfalls-valleys': 'hundru-falls',
  'hills-peaks': 'netarhat',
  'dams-lakes-parks': 'khandoli-dam',
  'wildlife-forests': 'betla-national-park',
  'temples-pilgrimage': 'baidyanath-dham',
  'historical-archaeological': 'maluti-temples',
};

const EDITORIAL_HIGHLIGHT_SLUGS = [
  'baidyanath-dham',
  'netarhat',
  'betla-national-park',
  'maluti-temples',
  'rajrappa-temple',
  'dassam-falls',
] as const;

const PREVIEW_LIMIT_PER_GROUP = 12;

function readInitialGroup(): PlaceCollectionGroup | 'all' {
  if (typeof window === 'undefined') return 'all';
  const raw = new URLSearchParams(window.location.search).get('group');
  if (raw && PLACE_COLLECTIONS.some((c) => c.id === raw)) {
    return raw as PlaceCollectionGroup;
  }
  return 'all';
}

export function DestinationsDirectoryPage({ onNavigate }: DestinationsDirectoryPageProps) {
  const { hasStop, toggleStop } = useTripPlan();

  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [districtFilter, setDistrictFilter] = useState<string>('all');
  const [groupFilter, setGroupFilter] = useState<PlaceCollectionGroup | 'all'>(readInitialGroup);
  const [sortBy, setSortBy] = useState<SortOption>('curated');
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  const catalogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim().toLowerCase());
    }, 100);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const districtOptions = useMemo(
    () =>
      [...JHARKHAND_DISTRICTS]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((d) => ({ id: d.id, name: d.name })),
    [],
  );

  const enrichedPlaces = useMemo(
    () =>
      JHARKHAND_PLACES.map((place) => ({
        place,
        dossier: getPlaceDossier(place),
      })),
    [],
  );

  const placeBySlug = useMemo(
    () => new Map(enrichedPlaces.map((entry) => [entry.place.slug, entry])),
    [enrichedPlaces],
  );

  const spotlights = useMemo(
    () =>
      SPOTLIGHT_SLUGS.map((slug) => placeBySlug.get(slug)).filter(
        (entry): entry is NonNullable<typeof entry> => Boolean(entry),
      ),
    [placeBySlug],
  );

  // Gently advance the hero spotlight unless user prefers reduced motion
  useEffect(() => {
    if (spotlights.length < 2) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % spotlights.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [spotlights.length]);

  const activeSpotlight = spotlights[spotlightIndex] ?? enrichedPlaces[0];

  const featuredTrio = useMemo(
    () =>
      EDITORIAL_HIGHLIGHT_SLUGS.map((slug) => placeBySlug.get(slug)).filter(
        (entry): entry is NonNullable<typeof entry> => Boolean(entry),
      ),
    [placeBySlug],
  );

  const isFiltered =
    groupFilter !== 'all' || districtFilter !== 'all' || debouncedSearch.length > 0;

  const filtered = useMemo(() => {
    const matches = enrichedPlaces.filter(({ place, dossier }) => {
      const matchDistrict = districtFilter === 'all' || place.districtId === districtFilter;
      const matchGroup = groupFilter === 'all' || dossier.group === groupFilter;
      const matchSearch =
        !debouncedSearch ||
        place.name.toLowerCase().includes(debouncedSearch) ||
        place.districtName.toLowerCase().includes(debouncedSearch) ||
        place.division.toLowerCase().includes(debouncedSearch) ||
        dossier.era.toLowerCase().includes(debouncedSearch) ||
        dossier.famousFor.toLowerCase().includes(debouncedSearch);
      return matchDistrict && matchGroup && matchSearch;
    });

    if (sortBy === 'district') {
      return [...matches].sort(
        (a, b) =>
          a.place.districtName.localeCompare(b.place.districtName) ||
          a.place.name.localeCompare(b.place.name),
      );
    }
    if (sortBy === 'name') {
      return [...matches].sort((a, b) => a.place.name.localeCompare(b.place.name));
    }
    return matches;
  }, [enrichedPlaces, districtFilter, groupFilter, debouncedSearch, sortBy]);

  const groupedSections = useMemo(() => {
    return PLACE_COLLECTIONS.map((collection, idx) => ({
      meta: collection,
      chapter: String(idx + 1).padStart(2, '0'),
      items: filtered.filter((entry) => entry.dossier.group === collection.id),
    })).filter((section) => section.items.length > 0);
  }, [filtered]);

  const collectionStats = useMemo(() => {
    return PLACE_COLLECTIONS.map((col, idx) => {
      const coverEntry = placeBySlug.get(COLLECTION_COVERS[col.id]);
      const count = enrichedPlaces.filter((e) => e.dossier.group === col.id).length;
      return {
        meta: col,
        chapter: String(idx + 1).padStart(2, '0'),
        count,
        coverSrc: coverEntry
          ? getRealPlacePhoto(coverEntry.place.slug, coverEntry.place.imageSrc)
          : '',
        coverFallback: coverEntry?.place.imageSrc ?? '',
        coverAlt: coverEntry?.place.imageAlt ?? col.label,
      };
    });
  }, [enrichedPlaces, placeBySlug]);

  const selectCollection = (group: PlaceCollectionGroup | 'all', shouldScroll = false) => {
    setGroupFilter(group);
    if (shouldScroll) {
      window.setTimeout(() => {
        catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  const resetFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setDistrictFilter('all');
    setGroupFilter('all');
    setSortBy('curated');
  };

  const renderPlaceCard = (
    dest: JharkhandPlace,
    dossier: ReturnType<typeof getPlaceDossier>,
    variant: 'standard' | 'wide' = 'standard',
    artIndex = 0,
  ) => {
    const saved = hasStop(dest.slug);
    const theme = getPlaceThemeConfig(dossier.theme);
    const folkStyle = getFolkStyleForIndex(artIndex);
    return (
      <article
        key={dest.slug}
        className={cn(
          'group flex flex-col',
          variant === 'wide' && 'md:col-span-2',
        )}
      >
        <div className="relative w-full">
          <FolkArtTileFrame
            style={folkStyle}
            aspectClass={variant === 'wide' ? 'aspect-[16/9]' : 'aspect-[4/3]'}
          >
            <button
              type="button"
              onClick={() => onNavigate(`/destinations/${dest.slug}`)}
              aria-label={`Open ${dest.name}`}
              className="block h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
            >
              <EditorialImage
                src={getRealPlacePhoto(dest.slug, dest.imageSrc)}
                fallbackSrc={dest.imageSrc}
                alt={dest.imageAlt}
                fallbackLabel={dest.name}
                className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
            </button>
          </FolkArtTileFrame>

          <button
            type="button"
            onClick={() => toggleStop(dest.slug)}
            aria-label={saved ? `Remove ${dest.name} from plan` : `Save ${dest.name} to plan`}
            className={cn(
              'absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-xl transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
              saved
                ? 'bg-aqua text-[#142838] opacity-100 shadow-[0_6px_18px_rgba(240,207,160,0.4)]'
                : 'border border-white/30 bg-white/12 text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-white/24',
            )}
          >
            <Bookmark
              className="h-4 w-4"
              fill={saved ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Clean unboxed editorial caption beneath photograph — zero badge clutter */}
        <button
          type="button"
          onClick={() => onNavigate(`/destinations/${dest.slug}`)}
          className="mt-3.5 flex flex-col items-start text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-aqua rounded-md"
        >
          <p className="flex flex-wrap items-center gap-1.5 text-[11px] tracking-[0.04em] text-muted">
            <span style={{ color: theme.accentSoftHex }}>{dest.districtName}</span>
            <span aria-hidden="true" className="opacity-40">·</span>
            <span>{dossier.era}</span>
          </p>

          <div className="mt-1 flex w-full items-baseline justify-between gap-3">
            <h3
              className={cn(
                'font-display font-normal leading-snug tracking-[-0.015em] text-warm-white transition-colors group-hover:text-earth-beige',
                variant === 'wide' ? 'text-2xl md:text-[1.7rem]' : 'text-xl',
              )}
            >
              {dest.name}
            </h3>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-muted/60 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-aqua"
              aria-hidden="true"
            />
          </div>

          <p
            className={cn(
              'mt-1.5 text-sm leading-relaxed text-muted/90',
              variant === 'wide' ? 'max-w-2xl line-clamp-2' : 'line-clamp-2',
            )}
          >
            {dossier.tagline}
          </p>
        </button>
      </article>
    );
  };

  return (
    <div className="relative z-10 min-h-screen pb-28">
      {/* =================================================================
          01. EDITORIAL SPOTLIGHT HERO (Single Dominant Anchor)
          ================================================================= */}
      {activeSpotlight && (
        <header className="relative isolate flex min-h-[64vh] items-end overflow-hidden lg:min-h-[72vh]">
          {/* Crossfading photo layers for smooth spotlight transitions */}
          {spotlights.map((entry, idx) => {
            const isActive = idx === spotlightIndex;
            return (
              <div
                key={entry.place.slug}
                aria-hidden={!isActive}
                className={cn(
                  'pointer-events-none absolute inset-0 transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                  isActive ? 'opacity-100 scale-100 z-0' : 'opacity-0 scale-[1.06] z-0',
                )}
              >
                <EditorialImage
                  src={getRealPlacePhoto(entry.place.slug, entry.place.imageSrc)}
                  fallbackSrc={entry.place.imageSrc}
                  alt={entry.place.imageAlt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fallbackLabel={entry.place.name}
                  className={cn(
                    'h-full w-full transition-transform duration-[8000ms] ease-out',
                    isActive ? 'scale-[1.05]' : 'scale-100',
                  )}
                />
              </div>
            );
          })}

          {/* Continuous hero-matching blue-mist atmospheric gradients */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#244259] via-[#244259]/38 to-[#1f3b52]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#1d3950]/78 via-[#234157]/32 to-transparent"
          />

          {/* Soft drifting blue-mist cloud wisps along the bottom edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-14 -left-16 z-[2] h-40 w-[62vw] rounded-full bg-[#355a75]/55 blur-[70px] cloud-drift-left"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-12 z-[2] h-44 w-[58vw] rounded-full bg-[#2b4c66]/65 blur-[80px] cloud-drift-right"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 pb-16 pt-20 sm:px-6 md:px-8 lg:pl-24 lg:pr-10 lg:flex-row lg:items-end lg:justify-between lg:pb-20 lg:pt-24 2xl:px-10">
            <div className="max-w-2xl space-y-5">
              {/* Quiet inline view switcher + catalog counter */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                <nav
                  aria-label="Explore view"
                  className="inline-flex items-center gap-1 rounded-full border border-white/22 bg-white/[0.08] p-1 backdrop-blur-xl"
                >
                  <span className="rounded-full bg-white/18 px-3.5 py-1 font-semibold text-warm-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
                    Places
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/districts')}
                    className="rounded-full px-3.5 py-1 font-medium text-warm-white/70 transition-colors hover:text-warm-white cursor-pointer"
                  >
                    Districts
                  </button>
                </nav>
                <p className="text-warm-white/72 tabular-nums">
                  {JHARKHAND_PLACES.length} places · {JHARKHAND_DISTRICTS.length} districts · 6 chapters
                </p>
              </div>

              <h1 className="font-display text-[clamp(2.8rem,6.2vw,5.2rem)] font-normal leading-[1.0] tracking-[-0.03em] text-warm-white [text-wrap:balance]">
                Explore Jharkhand
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-warm-white/80 md:text-[1.08rem]">
                Waterfalls carved through granite gorges, sacred mountain shrines, quiet reservoirs,
                sal forests, and centuries of living heritage.
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate(`/destinations/${activeSpotlight.place.slug}`)}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/14 px-5 py-2.5 text-xs font-semibold text-warm-white backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_12px_30px_rgba(8,22,36,0.22)] transition-all duration-300 hover:border-aqua/65 hover:bg-white/22 cursor-pointer"
                >
                  <span>Explore {activeSpotlight.place.name}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-aqua transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Floating painted thumbnail switcher for the 3 featured spotlights */}
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-aqua">
                <span className="h-[1px] w-5 bg-aqua/75" aria-hidden="true" />
                Featured · {activeSpotlight.place.districtName}
              </p>

              <div
                className="flex items-end gap-3"
                role="tablist"
                aria-label="Featured photographs"
              >
                {spotlights.map((entry, idx) => {
                  const active = idx === spotlightIndex;
                  const thumbStyles = ['kohvar', 'sohrai', 'paitkar'] as const;
                  return (
                    <button
                      key={entry.place.slug}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show featured place ${entry.place.name}`}
                      onClick={() => setSpotlightIndex(idx)}
                      className={cn(
                        'group relative flex flex-col items-start text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua rounded-2xl',
                        active
                          ? 'w-32 sm:w-40 opacity-100 -translate-y-1'
                          : 'w-20 sm:w-24 opacity-68 hover:opacity-100',
                      )}
                    >
                      <FolkArtTileFrame
                        style={thumbStyles[idx % thumbStyles.length]}
                        aspectClass="aspect-[4/3]"
                        className={cn(
                          'w-full transition-shadow duration-500',
                          active
                            ? 'ring-1 ring-[#f0cfa0]/75 shadow-[0_18px_40px_rgba(8,22,36,0.45)]'
                            : 'shadow-[0_10px_24px_rgba(8,22,36,0.28)]',
                        )}
                      >
                        <EditorialImage
                          src={getRealPlacePhoto(entry.place.slug, entry.place.imageSrc)}
                          fallbackSrc={entry.place.imageSrc}
                          alt={entry.place.imageAlt}
                          fallbackLabel={entry.place.name}
                          className={cn(
                            'h-full w-full transition-transform duration-700 ease-out',
                            active ? 'scale-[1.06]' : 'group-hover:scale-[1.06]',
                          )}
                        />
                        <div
                          aria-hidden="true"
                          className={cn(
                            'absolute inset-0 bg-gradient-to-t from-[#162f44]/85 via-transparent to-transparent transition-opacity duration-300',
                            active ? 'opacity-90' : 'opacity-65 group-hover:opacity-85',
                          )}
                        />
                        <span className="absolute inset-x-2.5 bottom-2 truncate font-display text-[11px] sm:text-xs font-normal text-warm-white">
                          {entry.place.name}
                        </span>
                      </FolkArtTileFrame>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'mt-2 h-[2px] rounded-full transition-all duration-500',
                          active ? 'w-full bg-aqua' : 'w-6 bg-white/30 group-hover:w-10 group-hover:bg-white/60',
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </header>
      )}

      {/* =================================================================
          02. FLOATING LIQUID-GLASS CAPSULE FILTER TOOLBAR
          ================================================================= */}
      <div className="sticky top-4 z-30 mx-auto -mt-7 max-w-7xl px-4 sm:px-6 md:px-8 lg:pl-24 lg:pr-10 2xl:px-10">
        <div className="flex flex-col gap-3 rounded-3xl border border-white/24 bg-[#1f3b52]/56 px-4 py-3 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_18px_46px_rgba(8,22,36,0.3)] lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:rounded-full lg:px-5 lg:py-2.5">
          {/* Active pill category tabs */}
          <div
            role="tablist"
            aria-label="Filter places by collection"
            className="-mx-1 flex items-center gap-1 overflow-x-auto px-1 [scrollbar-width:none]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={groupFilter === 'all'}
              onClick={() => selectCollection('all')}
              className={cn(
                'shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer',
                groupFilter === 'all'
                  ? 'bg-white/18 text-warm-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]'
                  : 'text-muted hover:bg-white/[0.07] hover:text-warm-white',
              )}
            >
              All
            </button>
            {PLACE_COLLECTIONS.map((col) => {
              const active = groupFilter === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectCollection(col.id)}
                  className={cn(
                    'shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer',
                    active
                      ? 'bg-white/18 text-warm-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]'
                      : 'text-muted hover:bg-white/[0.07] hover:text-warm-white',
                  )}
                >
                  {col.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Crisp translucent search + district + sort controls */}
          <div className="flex flex-wrap items-center gap-2 lg:flex-nowrap">
            <div className="relative min-w-[180px] flex-1 lg:w-48 lg:flex-initial">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search places…"
                aria-label="Search destinations"
                className="w-full rounded-full border border-white/18 bg-white/[0.08] py-1.5 pl-8 pr-7 text-xs text-warm-white placeholder:text-muted/75 transition-colors focus:border-aqua/65 focus:bg-white/[0.12] focus:outline-none"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => setSearchInput('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-warm-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="relative shrink-0">
              <select
                aria-label="Filter by district"
                value={districtFilter}
                onChange={(e) => setDistrictFilter(e.target.value)}
                className="appearance-none rounded-full border border-white/18 bg-white/[0.08] py-1.5 pl-3.5 pr-7 text-xs text-warm-white/92 transition-colors focus:border-aqua/65 focus:outline-none cursor-pointer"
              >
                <option value="all" className="bg-[#1f3b52] text-warm-white">
                  All districts
                </option>
                {districtOptions.map((d) => (
                  <option key={d.id} value={d.id} className="bg-[#1f3b52] text-warm-white">
                    {d.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
            </div>

            <div className="relative shrink-0">
              <select
                aria-label="Sort destinations"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="appearance-none rounded-full border border-white/18 bg-white/[0.08] py-1.5 pl-3.5 pr-7 text-xs text-warm-white/92 transition-colors focus:border-aqua/65 focus:outline-none cursor-pointer"
              >
                <option value="curated" className="bg-[#1f3b52] text-warm-white">
                  Curated
                </option>
                <option value="name" className="bg-[#1f3b52] text-warm-white">
                  A–Z
                </option>
                <option value="district" className="bg-[#1f3b52] text-warm-white">
                  District
                </option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================
          03. MAIN EDITORIAL BODY
          ================================================================= */}
      <div className="mx-auto max-w-7xl space-y-20 px-4 pb-28 pt-14 sm:space-y-24 sm:px-6 md:px-8 md:pt-18 lg:pl-24 lg:pr-10 lg:pb-16 lg:pt-20 2xl:px-10">
        {/* Show Curated Highlights & Visual Collection Index only in default unfiltered view */}
        {!isFiltered && featuredTrio.length === 3 && (
          <>
            <IconicLandmarksAccordion
              entries={featuredTrio}
              onNavigate={onNavigate}
              hasStop={hasStop}
              onToggleStop={toggleStop}
            />

            <InteractiveThemeStage
              collections={collectionStats.map((col) => ({
                id: col.meta.id,
                chapter: col.chapter,
                label: col.meta.label,
                shortLabel: col.meta.shortLabel,
                description: col.meta.description,
                count: col.count,
                coverSrc: col.coverSrc,
                coverFallback: col.coverFallback,
                coverAlt: col.coverAlt,
              }))}
              onSelectCollection={(id) => selectCollection(id, true)}
            />
          </>
        )}

        {/* Active Filter Context Summary */}
        <div ref={catalogRef} className="scroll-mt-24 space-y-20">
          {isFiltered && (
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <p className="text-sm text-warm-white/85">
                Showing <span className="font-semibold text-warm-white tabular-nums">{filtered.length}</span>{' '}
                {filtered.length === 1 ? 'place' : 'places'}
                {groupFilter !== 'all' && (
                  <>
                    {' '}in{' '}
                    <span className="text-aqua">
                      {PLACE_COLLECTIONS.find((c) => c.id === groupFilter)?.label}
                    </span>
                  </>
                )}
                {districtFilter !== 'all' && (
                  <>
                    {' '}·{' '}
                    <span className="text-aqua">
                      {districtOptions.find((d) => d.id === districtFilter)?.name}
                    </span>
                  </>
                )}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-medium text-muted hover:text-warm-white transition-colors cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          )}

          {filtered.length === 0 ? (
            <EmptyState
              title="No matching places"
              description="Try adjusting your search query, district, or collection filter."
              action={
                <Button variant="secondary" size="sm" onClick={resetFilters}>
                  Reset filters
                </Button>
              }
            />
          ) : (
            groupedSections.map(({ meta, chapter, items }) => {
              const showAll = isFiltered || Boolean(expandedGroups[meta.id]);
              const visibleItems = showAll ? items : items.slice(0, PREVIEW_LIMIT_PER_GROUP);
              const hiddenCount = items.length - visibleItems.length;

              return (
                <section
                  key={meta.id}
                  aria-labelledby={`group-${meta.id}`}
                  className="space-y-8"
                >
                  <div className="flex flex-col gap-2 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
                    <div className="space-y-1.5">
                      <p className="text-xs tracking-[0.12em] text-aqua tabular-nums">
                        Chapter {chapter} · {items.length} places
                      </p>
                      <h2
                        id={`group-${meta.id}`}
                        className="font-display text-3xl font-normal tracking-[-0.02em] text-warm-white md:text-[2.15rem]"
                      >
                        {meta.label}
                      </h2>
                      <p className="max-w-2xl text-sm text-muted/90">{meta.description}</p>
                    </div>
                  </div>

                  {/* Clean, painted-frame 3-column gallery with spacious gutters */}
                  <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                    {visibleItems.map(({ place: dest, dossier }, idx) =>
                      renderPlaceCard(
                        dest,
                        dossier,
                        !isFiltered && idx === 0 && visibleItems.length >= 4 ? 'wide' : 'standard',
                        idx,
                      ),
                    )}
                  </div>
                  <FolkChapterDivider />

                  {!isFiltered && items.length > PREVIEW_LIMIT_PER_GROUP && (
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedGroups((prev) => ({
                            ...prev,
                            [meta.id]: !prev[meta.id],
                          }))
                        }
                        className="inline-flex items-center gap-2 border-b border-white/25 pb-1 text-xs font-medium text-warm-white/85 transition-colors hover:border-aqua hover:text-aqua cursor-pointer"
                      >
                        {showAll
                          ? `Show fewer ${meta.shortLabel.toLowerCase()}`
                          : `View all ${items.length} ${meta.shortLabel.toLowerCase()} (+${hiddenCount} more)`}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </section>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
