import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Bookmark } from 'lucide-react';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { cn } from '../../lib/utils';
import {
  FolkArtTileFrame,
  FolkChapterDivider,
  getFolkStyleForIndex,
} from '../home/components/JharkhandFolkArt';
import type { JharkhandPlace } from '../home/data/previewContent';
import type { PlaceCollectionGroup, PlaceDossier } from './placeThemes';
import { getRealPlacePhoto } from './realPlacePhotos';

export interface EnrichedPlaceEntry {
  place: JharkhandPlace;
  dossier: PlaceDossier;
}

export interface CollectionStatItem {
  id: PlaceCollectionGroup;
  chapter: string;
  label: string;
  shortLabel: string;
  description: string;
  count: number;
  coverSrc: string;
  coverFallback: string;
  coverAlt: string;
}

interface IconicLandmarksAccordionProps {
  entries: readonly EnrichedPlaceEntry[];
  onNavigate: (to: string) => void;
  hasStop: (slug: string) => boolean;
  onToggleStop: (slug: string) => void;
}

/**
 * Living horizontal accordion showcase for Iconic Landmarks:
 * Hovering or focusing any landmark fluidly expands its painted panel
 * while revealing its story, era, and quick-save action.
 */
export function IconicLandmarksAccordion({
  entries,
  onNavigate,
  hasStop,
  onToggleStop,
}: IconicLandmarksAccordionProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section aria-labelledby="highlights-heading" className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-aqua">
            <span className="h-[1px] w-6 bg-aqua/75" aria-hidden="true" />
            Signature Collection
          </p>
          <h2
            id="highlights-heading"
            className="mt-2 font-display text-3xl font-normal tracking-[-0.025em] text-warm-white md:text-4xl"
          >
            Iconic Landmarks
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-muted">
          Hover or tap a panel to unfold Jharkhand’s celebrated temples, waterfalls, sunrise ridges, and forests.
        </p>
      </div>

      {/* Desktop fluid accordion + mobile stacked cards */}
      <div className="flex flex-col gap-4 lg:h-[460px] lg:flex-row lg:gap-4">
        {entries.map(({ place, dossier }, idx) => {
          const isActive = idx === activeIdx;
          const saved = hasStop(place.slug);

          return (
            <article
              key={place.slug}
              onMouseEnter={() => setActiveIdx(idx)}
              onFocusCapture={() => setActiveIdx(idx)}
              className={cn(
                'group relative overflow-hidden rounded-[2rem] border transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
                'min-h-[270px] lg:min-h-0',
                isActive
                  ? 'border-[#f0cfa0]/55 lg:flex-[3.2] shadow-[0_26px_70px_rgba(8,22,36,0.38)]'
                  : 'border-white/20 lg:flex-[0.85] shadow-[0_14px_38px_rgba(8,22,36,0.22)]',
              )}
            >
              {/* Full-bleed live photograph with slow zoom on active */}
              <button
                type="button"
                onClick={() => onNavigate(`/destinations/${place.slug}`)}
                aria-label={`Explore ${place.name}`}
                className="block h-full w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
              >
                <EditorialImage
                  src={getRealPlacePhoto(place.slug, place.imageSrc)}
                  fallbackSrc={place.imageSrc}
                  alt={place.imageAlt}
                  fallbackLabel={place.name}
                  className={cn(
                    'h-full w-full transition-transform duration-1000 ease-out',
                    isActive ? 'scale-[1.05]' : 'scale-100 opacity-85',
                  )}
                />

                {/* Soft luminous blue-mist atmospheric overlay */}
                <div
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-0 transition-opacity duration-500',
                    isActive
                      ? 'bg-gradient-to-t from-[#162f44]/90 via-[#1b384e]/26 to-transparent'
                      : 'bg-gradient-to-t from-[#162f44]/92 via-[#1a3448]/48 to-[#1a3448]/18',
                  )}
                />

                {/* Subtle chalk-white inner corner motif on active */}
                <div
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute inset-3 rounded-[1.5rem] border border-dashed transition-opacity duration-500',
                    isActive ? 'border-[#f0cfa0]/40 opacity-100' : 'border-white/15 opacity-0',
                  )}
                />

                {/* Content floating cleanly over the bottom edge */}
                <div className="absolute inset-x-6 bottom-6 flex flex-col justify-end sm:inset-x-7 sm:bottom-7">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-aqua">
                    <span className="font-mono tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true" className="opacity-55">◆</span>
                    <span className="truncate">{place.districtName}</span>
                  </div>

                  <h3
                    className={cn(
                      'mt-2 font-display font-normal leading-[1.06] text-warm-white transition-all duration-500',
                      isActive ? 'text-3xl md:text-[2.45rem]' : 'text-2xl lg:text-[1.45rem]',
                    )}
                  >
                    {place.name}
                  </h3>

                  <div
                    className={cn(
                      'grid transition-all duration-500 ease-out',
                      isActive
                        ? 'mt-3 grid-rows-[1fr] opacity-100'
                        : 'mt-0 grid-rows-[0fr] opacity-0 lg:pointer-events-none',
                    )}
                  >
                    <div className="overflow-hidden space-y-4">
                      <p className="max-w-lg text-sm leading-relaxed text-warm-white/85">
                        {dossier.tagline}
                      </p>
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/14 px-4 py-1.5 text-xs font-semibold text-warm-white backdrop-blur-md">
                        Explore story
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              </button>

              {/* Floating save bookmark */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleStop(place.slug);
                }}
                aria-label={saved ? `Remove ${place.name} from plan` : `Save ${place.name} to plan`}
                className={cn(
                  'absolute right-5 top-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-xl transition-all duration-300 cursor-pointer',
                  saved
                    ? 'bg-aqua text-[#142838] shadow-[0_6px_18px_rgba(240,207,160,0.45)]'
                    : 'border border-white/30 bg-white/12 text-white hover:bg-white/24',
                )}
              >
                <Bookmark
                  className="h-4 w-4"
                  fill={saved ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

interface InteractiveThemeStageProps {
  collections: readonly CollectionStatItem[];
  onSelectCollection: (id: PlaceCollectionGroup) => void;
}

/**
 * Split interactive chapter stage for Browse by Theme:
 * Hovering or focusing any chapter on the left smoothly morphs the large
 * Sohrai/Kohvar/Paitkar painted preview stage on the right.
 */
export function InteractiveThemeStage({
  collections,
  onSelectCollection,
}: InteractiveThemeStageProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = collections[activeIdx] ?? collections[0];

  if (!active) return null;

  return (
    <section aria-labelledby="collections-heading" className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-aqua">
            <span className="h-[1px] w-6 bg-aqua/75" aria-hidden="true" />
            Six Living Chapters
          </p>
          <h2
            id="collections-heading"
            className="mt-2 font-display text-3xl font-normal tracking-[-0.025em] text-warm-white md:text-4xl"
          >
            Browse by Theme
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-muted">
          Hover over a theme to preview its signature view, then click to dive straight in.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Left: Typographic Interactive Chapter Index (zero boxes!) */}
        <ul className="divide-y divide-white/[0.12] border-y border-white/[0.12] lg:col-span-6">
          {collections.map((col, idx) => {
            const isActive = idx === activeIdx;
            return (
              <li key={col.id}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => onSelectCollection(col.id)}
                  className={cn(
                    'group flex w-full items-center justify-between gap-4 py-5 text-left transition-all duration-300 cursor-pointer focus-visible:outline-none',
                    isActive ? 'pl-3' : 'pl-0 hover:pl-2',
                  )}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={cn(
                        'font-mono text-xs tabular-nums transition-colors duration-300',
                        isActive ? 'text-aqua' : 'text-muted/65',
                      )}
                    >
                      {col.chapter}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={cn(
                          'font-display text-2xl sm:text-[1.75rem] font-normal leading-tight transition-colors duration-300',
                          isActive ? 'text-warm-white' : 'text-warm-white/62 group-hover:text-warm-white',
                        )}
                      >
                        {col.shortLabel}
                      </p>
                      <p
                        className={cn(
                          'mt-1 text-xs leading-relaxed transition-all duration-300 line-clamp-1',
                          isActive ? 'text-mist' : 'text-muted/50',
                        )}
                      >
                        {col.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={cn(
                        'font-mono text-xs tabular-nums transition-colors',
                        isActive ? 'text-aqua' : 'text-muted/60',
                      )}
                    >
                      {col.count}
                    </span>
                    <ArrowUpRight
                      className={cn(
                        'h-4 w-4 transition-all duration-300',
                        isActive
                          ? 'translate-x-0.5 -translate-y-0.5 text-aqua opacity-100'
                          : 'text-muted opacity-40 group-hover:opacity-100',
                      )}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right: Live-Morphing Painted Preview Stage */}
        <div className="lg:col-span-6">
          <button
            type="button"
            onClick={() => onSelectCollection(active.id)}
            className="group relative block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua rounded-3xl"
          >
            <FolkArtTileFrame
              style={getFolkStyleForIndex(activeIdx)}
              aspectClass="aspect-[4/3]"
            >
              <EditorialImage
                key={active.id}
                src={active.coverSrc}
                fallbackSrc={active.coverFallback}
                alt={active.coverAlt}
                fallbackLabel={active.shortLabel}
                className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#162f44]/85 via-[#18344a]/18 to-transparent"
              />
              <div className="absolute inset-x-7 bottom-7 space-y-1.5 sm:inset-x-9 sm:bottom-9">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-aqua tabular-nums">
                  Chapter {active.chapter} · {active.count} destinations
                </p>
                <p className="font-display text-2xl sm:text-3xl font-normal text-warm-white">
                  {active.label}
                </p>
                <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-warm-white/88 group-hover:text-aqua transition-colors">
                  Open collection
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </FolkArtTileFrame>
          </button>
        </div>
      </div>

      <FolkChapterDivider />
    </section>
  );
}
