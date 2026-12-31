import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { EmptyState } from '../../components/ui/EmptyState';
import { Button } from '../../components/ui/Button';
import {
  JHARKHAND_DISTRICTS,
  JHARKHAND_DIVISIONS,
  JHARKHAND_PLACES,
  type JharkhandDivision,
} from '../home/data/previewContent';
import { getRealDistrictPhoto } from '../destinations/realPlacePhotos';
import {
  FolkArtTileFrame,
  FolkChapterDivider,
  getFolkStyleForIndex,
} from '../home/components/JharkhandFolkArt';
import { cn } from '../../lib/utils';

interface DistrictsDirectoryPageProps {
  onNavigate: (to: string) => void;
}

export function DistrictsDirectoryPage({ onNavigate }: DistrictsDirectoryPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDivision, setSelectedDivision] = useState<JharkhandDivision | 'all'>('all');

  const placeCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of JHARKHAND_PLACES) {
      counts.set(p.districtId, (counts.get(p.districtId) ?? 0) + 1);
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JHARKHAND_DISTRICTS.filter((item) => {
      const matchesDivision = selectedDivision === 'all' || item.division === selectedDivision;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.division.toLowerCase().includes(q) ||
        item.headquarters.toLowerCase().includes(q) ||
        item.highlights.some((h) => h.toLowerCase().includes(q));
      return matchesDivision && matchesQuery;
    });
  }, [searchQuery, selectedDivision]);

  const groupedByDivision = useMemo(() => {
    return JHARKHAND_DIVISIONS.map((division, idx) => ({
      division,
      chapter: String(idx + 1).padStart(2, '0'),
      districts: filtered.filter((d) => d.division === division),
    })).filter((g) => g.districts.length > 0);
  }, [filtered]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedDivision('all');
  };

  return (
    <div className="relative z-10 min-h-screen pb-28">
      {/* Clean Editorial Masthead */}
      <header className="mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 md:px-8 md:pb-12 lg:pl-24 lg:pr-10 lg:pt-20 2xl:px-10">
        <div className="max-w-2xl space-y-5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <nav aria-label="Explore view" className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/destinations')}
                className="border-b border-transparent pb-0.5 font-medium text-warm-white/65 transition-colors hover:text-warm-white cursor-pointer"
              >
                Places
              </button>
              <span className="border-b border-aqua pb-0.5 font-semibold text-warm-white">
                Districts
              </span>
            </nav>
            <span aria-hidden="true" className="text-white/25">|</span>
            <p className="text-muted tabular-nums">
              {JHARKHAND_DISTRICTS.length} districts · {JHARKHAND_DIVISIONS.length} divisions
            </p>
          </div>

          <h1 className="font-display text-[clamp(2.4rem,5.2vw,4.2rem)] font-normal leading-[1.03] tracking-[-0.025em] text-warm-white [text-wrap:balance]">
            Districts of Jharkhand
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-warm-white/75">
            Five administrative divisions spanning granite plateaus, river valleys, tribal
            heartlands, and industrial corridors.
          </p>
        </div>
      </header>

      {/* Single-Row Sticky Hairline Filter Bar */}
      <div className="sticky top-0 z-30 border-y border-white/18 bg-[#224056]/48 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:px-6 md:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:pl-24 lg:pr-10 2xl:px-10">
          <div
            role="tablist"
            aria-label="Filter by division"
            className="-mx-1 flex items-center gap-5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedDivision === 'all'}
              onClick={() => setSelectedDivision('all')}
              className={cn(
                'shrink-0 whitespace-nowrap border-b pb-1.5 text-xs font-medium transition-colors cursor-pointer',
                selectedDivision === 'all'
                  ? 'border-aqua text-warm-white'
                  : 'border-transparent text-muted hover:text-warm-white',
              )}
            >
              All divisions
            </button>
            {JHARKHAND_DIVISIONS.map((div) => {
              const active = selectedDivision === div;
              return (
                <button
                  key={div}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDivision(div)}
                  className={cn(
                    'shrink-0 whitespace-nowrap border-b pb-1.5 text-xs font-medium transition-colors cursor-pointer',
                    active
                      ? 'border-aqua text-warm-white'
                      : 'border-transparent text-muted hover:text-warm-white',
                  )}
                >
                  {div}
                </button>
              );
            })}
          </div>

          <div className="relative min-w-[200px] lg:w-64">
            <Search
              className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search districts or highlights…"
              aria-label="Filter districts"
              className="w-full border-b border-white/14 bg-transparent py-1.5 pl-5 pr-6 text-xs text-warm-white placeholder:text-muted/70 transition-colors focus:border-aqua focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-0 top-1/2 -translate-y-1/2 text-muted hover:text-warm-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-16 px-4 pb-28 pt-14 sm:space-y-20 sm:px-6 md:px-8 lg:pl-24 lg:pr-10 lg:pb-16 lg:pt-16 2xl:px-10">
        {filtered.length === 0 ? (
          <EmptyState
            title="No matching districts"
            description="Try clearing your search or selecting another division."
            action={
              <Button variant="secondary" size="sm" onClick={resetFilters}>
                Reset filters
              </Button>
            }
          />
        ) : (
          groupedByDivision.map(({ division, chapter, districts }) => (
            <section
              key={division}
              aria-labelledby={`division-${division}`}
              className="space-y-8"
            >
              <div className="border-b border-white/10 pb-5">
                <p className="text-xs tracking-[0.12em] text-aqua tabular-nums">
                  Division {chapter} · {districts.length} districts
                </p>
                <h2
                  id={`division-${division}`}
                  className="mt-1.5 font-display text-3xl font-normal tracking-[-0.02em] text-warm-white"
                >
                  {division}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {districts.map((district, idx) => {
                  const count = placeCounts.get(district.id) ?? 0;
                  return (
                    <article key={district.slug} className="group flex flex-col">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/districts/${district.slug}`)}
                        className="flex flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua rounded-2xl"
                      >
                        <FolkArtTileFrame style={getFolkStyleForIndex(idx)} aspectClass="aspect-[4/3]">
                          <EditorialImage
                            src={getRealDistrictPhoto(district.slug, district.imageSrc)}
                            fallbackSrc={district.imageSrc}
                            alt={district.imageAlt}
                            fallbackLabel={district.name}
                            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                          />
                        </FolkArtTileFrame>

                        <p className="mt-3.5 text-[11px] tracking-[0.04em] text-muted tabular-nums">
                          HQ: {district.headquarters} · {count} {count === 1 ? 'place' : 'places'}
                        </p>

                        <div className="mt-1 flex w-full items-baseline justify-between gap-3">
                          <h3 className="font-display text-2xl font-normal tracking-[-0.015em] text-warm-white transition-colors group-hover:text-earth-beige">
                            {district.name}
                          </h3>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-muted/60 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-aqua"
                            aria-hidden="true"
                          />
                        </div>

                        <p className="mt-1.5 text-sm leading-relaxed text-muted/90 line-clamp-2">
                          {district.summary}
                        </p>
                      </button>
                    </article>
                  );
                })}
              </div>
              <FolkChapterDivider />
            </section>
          ))
        )}
      </div>
    </div>
  );
}
