import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Cloud,
  Compass,
  Music2,
  Pause,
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
import { JharkhandMusicPlayer, useJharkhandMusic } from './JharkhandMusicPlayer';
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
const HERO_DOCK_THRESHOLD = 140;
const COMPACT_BREAKPOINT = 1024; // phones + tablets keep nav dock at bottom

function readInitialExpanded(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(EXPAND_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * Responsive separate liquid-glass circular navigation:
 * - Mobile & Tablet (<1024px): always anchored along the bottom center with
 *   safe-area spacing, upward viewport-clamped popovers, and zero side obstruction.
 * - Desktop (>=1024px): starts along the homepage hero bottom, fades away on scroll,
 *   and reappears staggered along the left edge (and across inner pages).
 */
export function SiteHeader({
  pathname,
  onNavigate,
  onOpenSearch,
  cloudSettings,
}: SiteHeaderProps) {
  const [expandedAll, setExpandedAll] = useState<boolean>(readInitialExpanded);
  const [cloudPanelOpen, setCloudPanelOpen] = useState(false);
  const [musicPanelOpen, setMusicPanelOpen] = useState(false);
  const [isCompact, setIsCompact] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < COMPACT_BREAKPOINT : false,
  );
  const [isScrolledPastHero, setIsScrolledPastHero] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.scrollY >= HERO_DOCK_THRESHOLD : false,
  );

  const { count: tripCount } = useTripPlan();
  const { isPlaying: musicPlaying, muted: musicMuted } = useJharkhandMusic();
  const bottomNavRef = useRef<HTMLElement>(null);
  const sideNavRef = useRef<HTMLElement>(null);
  const popoverOverlayRef = useRef<HTMLDivElement>(null);

  const isHome = pathname === '/';
  // Phones & tablets ALWAYS keep the dock at the bottom; desktop uses hero-bottom -> left-side
  const showBottomDock = isCompact || (isHome && !isScrolledPastHero);
  const showSideDock = !isCompact && (!isHome || isScrolledPastHero);

  const isExplore =
    pathname === '/explore' ||
    pathname === '/destinations' ||
    pathname.startsWith('/destinations/') ||
    pathname === '/districts' ||
    pathname.startsWith('/districts/');
  const isPlan = pathname === '/plan';

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${COMPACT_BREAKPOINT - 1}px)`);
    const updateCompact = () => setIsCompact(mq.matches);
    updateCompact();
    mq.addEventListener('change', updateCompact);
    return () => mq.removeEventListener('change', updateCompact);
  }, []);

  const prevBottomRef = useRef(showBottomDock);
  useEffect(() => {
    if (prevBottomRef.current !== showBottomDock) {
      prevBottomRef.current = showBottomDock;
      setCloudPanelOpen(false);
      setMusicPanelOpen(false);
    }
  }, [showBottomDock]);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const pastHero = window.scrollY >= HERO_DOCK_THRESHOLD;
        setIsScrolledPastHero((prev) => (prev === pastHero ? prev : pastHero));
      });
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
    };
  }, [pathname]);

  useEffect(() => {
    try {
      window.localStorage.setItem(EXPAND_STORAGE_KEY, String(expandedAll));
    } catch {
      // ignore storage errors
    }
  }, [expandedAll]);

  useEffect(() => {
    if (!cloudPanelOpen && !musicPanelOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCloudPanelOpen(false);
        setMusicPanelOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      const inBottom = bottomNavRef.current?.contains(target);
      const inSide = sideNavRef.current?.contains(target);
      const inOverlay = popoverOverlayRef.current?.contains(target);
      if (!inBottom && !inSide && !inOverlay) {
        setCloudPanelOpen(false);
        setMusicPanelOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [cloudPanelOpen, musicPanelOpen]);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setCloudPanelOpen(false);
    setMusicPanelOpen(false);
    onNavigate(href);
  };

  // Pure separate liquid-glass circular pill styling (each icon is its own independent circle)
  const circleBase =
    'group relative pointer-events-auto inline-flex items-center rounded-full border backdrop-blur-2xl backdrop-saturate-[180%] transition-all duration-300 ease-[cubic-bezier(0.22,1.25,0.36,1)] cursor-pointer overflow-hidden whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75';

  const circleInactive =
    'border-white/[0.26] bg-white/[0.09] text-white/95 [text-shadow:0_1px_8px_rgba(8,22,36,0.42)] shadow-[inset_0_1px_0_rgba(255,255,255,0.46),inset_0_-1px_0_rgba(240,207,160,0.16),0_10px_28px_rgba(8,22,36,0.24)] hover:bg-white/[0.18] hover:border-white/48';

  const circleActive =
    'border-white/52 bg-white/[0.22] text-white font-semibold [text-shadow:0_1px_8px_rgba(8,22,36,0.42)] shadow-[inset_0_1px_0_rgba(255,255,255,0.62),inset_0_-1px_0_rgba(240,207,160,0.22),0_12px_32px_rgba(8,22,36,0.28)]';

  // Hovering any circle smoothly opens its name beside the icon (disabled on touch-only compact screens to avoid crowding)
  const labelFor = (forceOpen: boolean, isBottom: boolean) => {
    if (isBottom && isCompact) {
      return 'sr-only';
    }
    return cn(
      'inline-block overflow-hidden text-xs font-medium tracking-[0.02em] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
      forceOpen
        ? 'max-w-[96px] pl-0.5 pr-3.5 opacity-100'
        : 'max-w-0 pr-0 opacity-0 group-hover:max-w-[96px] group-hover:pl-0.5 group-hover:pr-3.5 group-hover:opacity-100 group-focus-visible:max-w-[96px] group-focus-visible:pl-0.5 group-focus-visible:pr-3.5 group-focus-visible:opacity-100',
    );
  };

  const renderCloudCard = () => (
    <div
      role="dialog"
      aria-label="Atmosphere lighting mode"
      className="pointer-events-auto w-[min(264px,calc(100vw-24px))] rounded-[26px] border border-white/28 bg-[#152f44]/68 p-3.5 text-white backdrop-blur-[30px] backdrop-saturate-[185%] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_22px_54px_rgba(8,22,36,0.42)]"
    >
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-white">
          <Cloud className="h-3.5 w-3.5 text-[#f0cfa0]" aria-hidden="true" />
          Atmosphere
        </span>
        <button
          type="button"
          onClick={() => setCloudPanelOpen(false)}
          aria-label="Close lighting mode"
          className="inline-flex h-6 w-6 items-center justify-center rounded-full text-white/80 hover:bg-white/16 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col gap-1" role="group" aria-label="Lighting mode">
        {CLOUD_MOODS.map((m) => {
          const active = cloudSettings.moodId === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => cloudSettings.setMoodId(m.id)}
              aria-pressed={active}
              className={cn(
                'flex items-center justify-between rounded-full px-3 py-1.5 text-xs font-medium transition-all cursor-pointer whitespace-nowrap',
                active
                  ? 'bg-white/[0.22] text-white font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.48)]'
                  : 'text-white/86 hover:bg-white/[0.12]',
              )}
            >
              <span>{m.label}</span>
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full border border-white/45"
                style={{ backgroundColor: m.sunGlow }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderDockItems = (mode: 'bottom' | 'side') => {
    const isBottom = mode === 'bottom';
    const isVisible = isBottom ? showBottomDock : showSideDock;
    const expandNames = !isBottom && expandedAll;
    const iconBox = isBottom && isCompact ? 'h-10.5 w-10.5 sm:h-11 sm:w-11' : 'h-11 w-11';
    const circleHeight = isBottom && isCompact ? 'h-10.5 sm:h-11' : 'h-11';

    const staggerStyle = (idx: number): React.CSSProperties => ({
      transitionDelay: isVisible ? `${idx * 32}ms` : '0ms',
    });

    const itemMotion = isVisible
      ? 'opacity-100 scale-100 translate-y-0 translate-x-0'
      : isBottom
        ? 'opacity-0 scale-90 translate-y-4 pointer-events-none'
        : 'opacity-0 scale-90 -translate-x-4 pointer-events-none';

    return (
      <>
        {/* Brand mark: Jharkhand state map outline ONLY */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label="Home"
          aria-current={isHome ? 'page' : undefined}
          style={staggerStyle(0)}
          className={cn(
            circleBase,
            circleHeight,
            isHome ? circleActive : circleInactive,
            itemMotion,
            isHome && 'text-[#f7e1b8]',
          )}
        >
          <span className={cn('inline-flex shrink-0 items-center justify-center', iconBox)}>
            <JharkhandMapOutline
              className="h-5 w-6 [filter:drop-shadow(0_1px_6px_rgba(8,22,36,0.38))]"
              strokeWidth={11}
            />
          </span>
          <span className={labelFor(expandNames, isBottom)}>Home</span>
        </a>

        {/* Explore */}
        <a
          href="/destinations"
          onClick={(e) => handleLinkClick(e, '/destinations')}
          aria-label="Explore"
          aria-current={isExplore ? 'page' : undefined}
          style={staggerStyle(1)}
          className={cn(circleBase, circleHeight, isExplore ? circleActive : circleInactive, itemMotion)}
        >
          <span className={cn('inline-flex shrink-0 items-center justify-center', iconBox)}>
            <Compass className="h-[18px] w-[18px]" strokeWidth={1.85} aria-hidden="true" />
          </span>
          <span className={labelFor(expandNames, isBottom)}>Explore</span>
        </a>

        {/* Plan */}
        <a
          href="/plan"
          onClick={(e) => handleLinkClick(e, '/plan')}
          aria-label={tripCount > 0 ? `Plan (${tripCount} saved)` : 'Plan'}
          aria-current={isPlan ? 'page' : undefined}
          style={staggerStyle(2)}
          className={cn(circleBase, circleHeight, isPlan ? circleActive : circleInactive, itemMotion)}
        >
          <span className={cn('relative inline-flex shrink-0 items-center justify-center', iconBox)}>
            <Route className="h-[18px] w-[18px]" strokeWidth={1.85} aria-hidden="true" />
            {tripCount > 0 && (
              <span className="absolute right-1 top-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#f0cfa0] px-1 text-[9px] font-bold text-[#142838] tabular-nums shadow-[0_2px_8px_rgba(240,207,160,0.45)]">
                {tripCount}
              </span>
            )}
          </span>
          <span className={labelFor(expandNames, isBottom)}>Plan</span>
        </a>

        {/* Cloud / Atmosphere */}
        <div
          className={cn(
            'relative transition-all duration-300 ease-[cubic-bezier(0.22,1.25,0.36,1)]',
            itemMotion,
          )}
          style={staggerStyle(3)}
        >
          <button
            type="button"
            onClick={() => {
              setMusicPanelOpen(false);
              setCloudPanelOpen((prev) => !prev);
            }}
            aria-expanded={cloudPanelOpen}
            aria-label="Atmosphere lighting mode"
            className={cn(circleBase, circleHeight, cloudPanelOpen ? circleActive : circleInactive)}
          >
            <span className={cn('inline-flex shrink-0 items-center justify-center', iconBox)}>
              <Cloud className="h-[18px] w-[18px]" strokeWidth={1.85} aria-hidden="true" />
            </span>
            <span className={labelFor(expandNames, isBottom)}>Atmosphere</span>
          </button>

          {!isCompact && cloudPanelOpen && isVisible && (
            <div
              className={cn(
                'absolute z-50',
                isBottom
                  ? 'bottom-[calc(100%+16px)] left-1/2 apple-pop-up'
                  : 'left-[calc(100%+14px)] top-1/2 apple-pop-right',
              )}
            >
              {renderCloudCard()}
            </div>
          )}
        </div>

        {/* Music (changes to Pause icon while playing) */}
        <div
          className={cn(
            'relative transition-all duration-300 ease-[cubic-bezier(0.22,1.25,0.36,1)]',
            itemMotion,
          )}
          style={staggerStyle(4)}
        >
          <button
            type="button"
            onClick={() => {
              setCloudPanelOpen(false);
              setMusicPanelOpen((prev) => !prev);
            }}
            aria-expanded={musicPanelOpen}
            aria-label={musicPlaying ? 'Pause music or open controls' : 'Jharkhand songs'}
            className={cn(
              circleBase,
              circleHeight,
              musicPanelOpen || musicPlaying ? circleActive : circleInactive,
            )}
          >
            <span className={cn('inline-flex shrink-0 items-center justify-center', iconBox)}>
              {musicPlaying ? (
                <Pause
                  className={cn('h-[18px] w-[18px]', !musicMuted && 'text-[#f0cfa0]')}
                  fill="currentColor"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
              ) : (
                <Music2 className="h-[18px] w-[18px]" strokeWidth={1.85} aria-hidden="true" />
              )}
            </span>
            <span className={labelFor(expandNames, isBottom)}>
              {musicPlaying ? 'Playing' : 'Music'}
            </span>
          </button>

          {!isCompact && musicPanelOpen && isVisible && (
            <div
              className={cn(
                'absolute z-50',
                isBottom
                  ? 'bottom-[calc(100%+16px)] left-1/2 apple-pop-up'
                  : 'left-[calc(100%+14px)] top-1/2 apple-pop-right',
              )}
            >
              <JharkhandMusicPlayer
                variant="dock-popover"
                onClose={() => setMusicPanelOpen(false)}
              />
            </div>
          )}
        </div>

        {/* Search */}
        <button
          type="button"
          onClick={() => {
            setCloudPanelOpen(false);
            setMusicPanelOpen(false);
            onOpenSearch();
          }}
          aria-label="Search cities, districts, and places"
          style={staggerStyle(5)}
          className={cn(circleBase, circleHeight, circleInactive, itemMotion)}
        >
          <span className={cn('inline-flex shrink-0 items-center justify-center', iconBox)}>
            <Search className="h-[18px] w-[18px]" strokeWidth={1.85} aria-hidden="true" />
          </span>
          <span className={labelFor(expandNames, isBottom)}>Search</span>
        </button>

        {/* Subtle expand/collapse labels toggle on desktop side dock only */}
        {!isBottom && (
          <button
            type="button"
            onClick={() => setExpandedAll((prev) => !prev)}
            aria-expanded={expandedAll}
            aria-label={expandedAll ? 'Collapse labels' : 'Expand labels'}
            title={expandedAll ? 'Collapse labels' : 'Expand labels'}
            style={staggerStyle(6)}
            className={cn(
              'pointer-events-auto ml-1 mt-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.24] bg-white/[0.06] text-white/80 backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1.25,0.36,1)] hover:bg-white/[0.16] hover:border-white/44 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75',
              itemMotion,
            )}
          >
            {expandedAll ? (
              <ChevronLeft className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        )}
      </>
    );
  };

  return (
    <>
      {/* Viewport-centered upward popovers for mobile & tablet so nothing ever clips horizontally */}
      {isCompact && (cloudPanelOpen || musicPanelOpen) && (
        <div
          ref={popoverOverlayRef}
          className="fixed bottom-[calc(max(1rem,env(safe-area-inset-bottom))+4.35rem)] left-1/2 z-50 apple-pop-up"
        >
          {cloudPanelOpen && renderCloudCard()}
          {musicPanelOpen && (
            <JharkhandMusicPlayer
              variant="dock-popover"
              onClose={() => setMusicPanelOpen(false)}
            />
          )}
        </div>
      )}

      {/* 1. Bottom Separate Circles Dock: ALWAYS shown on mobile/tablet; hero-only on desktop */}
      {(isCompact || isHome) && (
        <nav
          ref={bottomNavRef}
          aria-label="Primary navigation"
          aria-hidden={!showBottomDock}
          className={cn(
            'pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-40 flex -translate-x-1/2 flex-row items-center gap-1.5 sm:gap-2.5 lg:bottom-8 transition-all duration-350 ease-out',
            showBottomDock ? 'visible' : 'invisible',
          )}
        >
          {renderDockItems('bottom')}
        </nav>
      )}

      {/* 2. Left-Side Separate Circles Dock: Desktop (>=1024px) only */}
      {!isCompact && (
        <nav
          ref={sideNavRef}
          aria-label="Side navigation"
          aria-hidden={!showSideDock}
          className={cn(
            'pointer-events-none fixed left-4 top-1/2 z-40 flex -translate-y-1/2 flex-col items-start gap-2.5 transition-all duration-350 ease-out',
            showSideDock ? 'visible' : 'invisible',
          )}
        >
          {renderDockItems('side')}
        </nav>
      )}
    </>
  );
}
