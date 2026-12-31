import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Cloud,
  Compass,
  Route,
  Search,
  X,
} from 'lucide-react';
import { useTripPlan } from '../../hooks/useTripPlan';
import {
  CLOUD_MOODS,
  type CloudMoodId,
} from '../../features/home/parasnath/parasnathTypes';
import { JharkhandMapOutline } from '../ui/JharkhandMapOutline';
import { cn } from '../../lib/utils';

export interface CloudControlState {
  moodId: CloudMoodId;
  setMoodId: (id: CloudMoodId) => void;
}

interface SiteHeaderProps {
  pathname: string;
  onNavigate: (to: string) => void;
  onOpenSearch: () => void;
  cloudSettings: CloudControlState;
}

const EXPAND_STORAGE_KEY = 'jh_left_dock_expanded';

function readInitialExpanded(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(EXPAND_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * Floating left-edge circular icon dock.
 * - Brand mark: genuine Jharkhand map outline with zero text.
 * - Individual circular icons for Explore, Plan, Cloud (lighting mode), and Search.
 * - Hovering any single icon smoothly expands just that pill to reveal its name.
 * - Expand-all toggle smoothly expands every item's name at once.
 */
export function SiteHeader({
  pathname,
  onNavigate,
  onOpenSearch,
  cloudSettings,
}: SiteHeaderProps) {
  const [expandedAll, setExpandedAll] = useState<boolean>(readInitialExpanded);
  const [cloudPanelOpen, setCloudPanelOpen] = useState(false);
  const { count: tripCount } = useTripPlan();
  const rootRef = useRef<HTMLDivElement>(null);

  const isHome = pathname === '/';
  const isExplore =
    pathname === '/explore' ||
    pathname === '/destinations' ||
    pathname.startsWith('/destinations/') ||
    pathname === '/districts' ||
    pathname.startsWith('/districts/');
  const isPlan = pathname === '/plan';

  useEffect(() => {
    try {
      window.localStorage.setItem(EXPAND_STORAGE_KEY, String(expandedAll));
    } catch {
      // ignore storage errors
    }
  }, [expandedAll]);

  useEffect(() => {
    if (!cloudPanelOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCloudPanelOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setCloudPanelOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [cloudPanelOpen]);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setCloudPanelOpen(false);
    onNavigate(href);
  };

  // Transparent circular pill with crisp subtle edge & smooth hover expansion
  const itemBase =
    'group relative pointer-events-auto inline-flex h-11 items-center rounded-full border backdrop-blur-xl transition-all duration-300 ease-out cursor-pointer overflow-hidden whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75';

  const itemInactive =
    'border-white/24 bg-[#091013]/28 text-white/95 [text-shadow:0_1px_10px_rgba(0,0,0,0.55)] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_28px_rgba(0,0,0,0.26)] hover:bg-white/14 hover:border-white/44';

  const itemActive =
    'border-white/50 bg-white/20 text-white font-semibold [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_10px_30px_rgba(0,0,0,0.3)]';

  const labelClasses = cn(
    'inline-block overflow-hidden text-xs font-medium tracking-[0.02em] transition-all duration-300 ease-out',
    expandedAll
      ? 'max-w-[92px] pl-1 pr-3.5 opacity-100'
      : 'max-w-0 pr-0 opacity-0 group-hover:max-w-[92px] group-hover:pl-1 group-hover:pr-3.5 group-hover:opacity-100 group-focus-visible:max-w-[92px] group-focus-visible:pl-1 group-focus-visible:pr-3.5 group-focus-visible:opacity-100',
  );

  return (
    <aside
      ref={rootRef}
      aria-label="Primary navigation dock"
      className="pointer-events-none fixed left-3 top-1/2 z-40 -translate-y-1/2 sm:left-4"
    >
      <nav className="relative flex flex-col items-start gap-2.5">
        {/* Brand mark: Jharkhand state map outline ONLY (no text) */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label="Home"
          aria-current={isHome ? 'page' : undefined}
          className={cn(
            'pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75',
            isHome
              ? 'border-white/52 bg-white/20 text-[#f5dfb8] shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_10px_28px_rgba(0,0,0,0.28)]'
              : 'border-white/24 bg-[#091013]/28 text-white/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_28px_rgba(0,0,0,0.26)] hover:bg-white/14 hover:border-white/44 hover:text-[#f5dfb8]',
          )}
        >
          <JharkhandMapOutline className="h-6 w-7" strokeWidth={11} />
        </a>

        <span aria-hidden="true" className="ml-3 h-px w-6 bg-white/22" />

        {/* Explore */}
        <a
          href="/destinations"
          onClick={(e) => handleLinkClick(e, '/destinations')}
          aria-label="Explore"
          aria-current={isExplore ? 'page' : undefined}
          className={cn(itemBase, isExplore ? itemActive : itemInactive)}
        >
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center">
            <Compass className="h-[18px] w-[18px]" strokeWidth={1.85} aria-hidden="true" />
          </span>
          <span className={labelClasses}>Explore</span>
        </a>

        {/* Plan */}
        <a
          href="/plan"
          onClick={(e) => handleLinkClick(e, '/plan')}
          aria-label={tripCount > 0 ? `Plan (${tripCount} saved)` : 'Plan'}
          aria-current={isPlan ? 'page' : undefined}
          className={cn(itemBase, isPlan ? itemActive : itemInactive)}
        >
          <span className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center">
            <Route className="h-[18px] w-[18px]" strokeWidth={1.85} aria-hidden="true" />
            {tripCount > 0 && (
              <span className="absolute right-1.5 top-1.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#e8be82] px-1 text-[9px] font-bold text-[#091013] tabular-nums">
                {tripCount}
              </span>
            )}
          </span>
          <span className={labelClasses}>Plan</span>
        </a>

        {/* Cloud (Lighting Mode only) */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setCloudPanelOpen((prev) => !prev)}
            aria-expanded={cloudPanelOpen}
            aria-label="Cloud lighting mode"
            className={cn(itemBase, cloudPanelOpen ? itemActive : itemInactive)}
          >
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center">
              <Cloud className="h-[18px] w-[18px]" strokeWidth={1.85} aria-hidden="true" />
            </span>
            <span className={labelClasses}>Cloud</span>
          </button>

          {cloudPanelOpen && (
            <div
              role="dialog"
              aria-label="Lighting mode"
              className="pointer-events-auto absolute left-[calc(100%+12px)] top-1/2 z-50 w-[232px] -translate-y-1/2 rounded-3xl border border-white/24 bg-[#091013]/55 p-3.5 text-white backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_18px_46px_rgba(0,0,0,0.42)]"
            >
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-white">
                  <Cloud className="h-3.5 w-3.5 text-[#e8be82]" aria-hidden="true" />
                  Lighting Mode
                </span>
                <button
                  type="button"
                  onClick={() => setCloudPanelOpen(false)}
                  aria-label="Close lighting mode"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/20 text-white/85 hover:bg-white/14 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col gap-1.5" role="group" aria-label="Lighting mode">
                {CLOUD_MOODS.map((m) => {
                  const active = cloudSettings.moodId === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => cloudSettings.setMoodId(m.id)}
                      aria-pressed={active}
                      className={cn(
                        'flex items-center justify-between rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer whitespace-nowrap',
                        active
                          ? 'border border-white/50 bg-white/24 text-white font-semibold'
                          : 'border border-white/18 bg-transparent text-white/90 hover:bg-white/12',
                      )}
                    >
                      <span>{m.label}</span>
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full border border-white/40"
                        style={{ backgroundColor: m.sunGlow }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Search */}
        <button
          type="button"
          onClick={() => {
            setCloudPanelOpen(false);
            onOpenSearch();
          }}
          aria-label="Search cities, districts, and places"
          className={cn(itemBase, itemInactive)}
        >
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center">
            <Search className="h-[18px] w-[18px]" strokeWidth={1.85} aria-hidden="true" />
          </span>
          <span className={labelClasses}>Search</span>
        </button>

        <span aria-hidden="true" className="ml-3 h-px w-6 bg-white/22" />

        {/* Expand / Collapse all names toggle */}
        <button
          type="button"
          onClick={() => setExpandedAll((prev) => !prev)}
          aria-expanded={expandedAll}
          aria-label={expandedAll ? 'Collapse navigation labels' : 'Expand all navigation labels'}
          title={expandedAll ? 'Collapse all' : 'Expand all'}
          className={cn(
            'pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/22 bg-[#091013]/28 text-white/85 backdrop-blur-xl transition-all duration-200 hover:bg-white/14 hover:border-white/40 hover:text-white cursor-pointer ml-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75',
          )}
        >
          {expandedAll ? (
            <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          ) : (
            <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      </nav>
    </aside>
  );
}
