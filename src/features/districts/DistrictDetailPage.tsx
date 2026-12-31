import { useEffect, useMemo } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, Navigation } from 'lucide-react';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { useTripPlan } from '../../hooks/useTripPlan';
import { JHARKHAND_DISTRICTS, JHARKHAND_PLACES } from '../home/data/previewContent';
import { getPlaceDossier, getPlaceThemeConfig } from '../destinations/placeArchive';
import { getRealDistrictPhoto, getRealPlacePhoto } from '../destinations/realPlacePhotos';
import {
  FolkArtTileFrame,
  FolkChapterDivider,
  getFolkStyleForIndex,
} from '../home/components/JharkhandFolkArt';
import { cn } from '../../lib/utils';

interface DistrictDetailPageProps {
  slug: string;
  onNavigate: (to: string) => void;
}

export function DistrictDetailPage({ slug, onNavigate }: DistrictDetailPageProps) {
  const { hasStop, toggleStop } = useTripPlan();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  const districtIndex = useMemo(
    () => JHARKHAND_DISTRICTS.findIndex((d) => d.slug === slug),
    [slug],
  );

  const district = districtIndex >= 0 ? JHARKHAND_DISTRICTS[districtIndex] : null;

  const { prevDistrict, nextDistrict } = useMemo(() => {
    if (districtIndex < 0 || JHARKHAND_DISTRICTS.length < 2) {
      return { prevDistrict: null, nextDistrict: null };
    }
    return {
      prevDistrict:
        JHARKHAND_DISTRICTS[(districtIndex - 1 + JHARKHAND_DISTRICTS.length) % JHARKHAND_DISTRICTS.length],
      nextDistrict: JHARKHAND_DISTRICTS[(districtIndex + 1) % JHARKHAND_DISTRICTS.length],
    };
  }, [districtIndex]);

  const places = useMemo(
    () => JHARKHAND_PLACES.filter((p) => p.districtId === slug),
    [slug],
  );

  if (!district) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-28">
        <EmptyState
          title="District not found"
          description={slug}
          action={
            <Button variant="primary" onClick={() => onNavigate('/districts')}>
              Browse districts
            </Button>
          }
        />
      </section>
    );
  }

  const osmUrl = `https://www.openstreetmap.org/?mlat=${district.latitude}&mlon=${district.longitude}#map=10/${district.latitude}/${district.longitude}`;

  return (
    <article className="relative z-10 pb-28">
      {/* Full-bleed District Hero */}
      <header className="relative isolate flex min-h-[70vh] flex-col justify-end overflow-hidden">
        <EditorialImage
          src={getRealDistrictPhoto(district.slug, district.imageSrc)}
          fallbackSrc={district.imageSrc}
          alt={district.imageAlt}
          loading="eager"
          fallbackLabel={district.name}
          className="hero-slow-zoom absolute inset-0 h-full w-full"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#244259] via-[#244259]/44 to-[#203c52]/24"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1f3b52]/76 via-[#234157]/30 to-transparent"
        />

        {/* Breadcrumb */}
        <div className="relative z-10 mx-auto mb-auto flex w-full max-w-7xl items-center justify-between px-4 pt-16 sm:px-6 md:px-8 lg:pl-24 lg:pr-10 lg:pt-10 2xl:px-10">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-warm-white/75"
          >
            <button
              type="button"
              onClick={() => onNavigate('/districts')}
              className="hover:text-warm-white transition-colors cursor-pointer"
            >
              Districts
            </button>
            <span aria-hidden="true" className="opacity-45">/</span>
            <span className="text-warm-white/75">{district.division}</span>
            <span aria-hidden="true" className="opacity-45">/</span>
            <span className="font-medium text-warm-white">{district.name}</span>
          </nav>

          <button
            type="button"
            onClick={() => onNavigate('/districts')}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs text-warm-white/75 hover:text-warm-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All districts
          </button>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-20 sm:px-6 md:px-8 md:pb-14 lg:pl-24 lg:pr-10 lg:pt-24 2xl:px-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-medium tracking-[0.08em] text-aqua">
                {district.division} Division · HQ {district.headquarters}
              </p>
              <h1
                className="font-display text-[clamp(2.8rem,6vw,5rem)] font-normal leading-[1.02] tracking-[-0.028em] text-warm-white [text-wrap:balance]"
                style={{ textShadow: '0 10px 38px rgba(4, 8, 12, 0.56)' }}
              >
                {district.name}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-warm-white/84 md:text-[1.08rem]">
                {district.summary}
              </p>
            </div>

            <a
              href={osmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#f6dfb8] via-[#e8be82] to-[#c9d9e2] px-6 text-sm font-semibold text-[#0c1419] shadow-[0_8px_24px_rgba(232,190,130,0.28)] hover:brightness-105 transition-all whitespace-nowrap"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Directions
            </a>
          </div>
        </div>
      </header>

      {/* Frameless Facts Ribbon */}
      <section aria-label="District overview facts" className="border-y border-white/18 bg-white/[0.06] backdrop-blur-2xl">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 md:px-8 md:py-7 lg:pl-24 lg:pr-10 2xl:px-10">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4 lg:divide-x lg:divide-white/10">
            <div>
              <dt className="text-[11px] tracking-[0.06em] text-muted">Division</dt>
              <dd className="mt-1.5 text-sm font-medium text-warm-white">{district.division}</dd>
            </div>
            <div className="lg:pl-7">
              <dt className="text-[11px] tracking-[0.06em] text-muted">Headquarters</dt>
              <dd className="mt-1.5 text-sm font-medium text-warm-white">{district.headquarters}</dd>
            </div>
            <div className="lg:pl-7">
              <dt className="text-[11px] tracking-[0.06em] text-muted">Featured Places</dt>
              <dd className="mt-1.5 text-sm font-medium text-warm-white tabular-nums">
                {places.length} destinations
              </dd>
            </div>
            <div className="lg:pl-7">
              <dt className="text-[11px] tracking-[0.06em] text-muted">Coordinates</dt>
              <dd className="mt-1.5 text-sm font-medium text-warm-white tabular-nums">
                {district.latitude.toFixed(4)}°N, {district.longitude.toFixed(4)}°E
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-4 pb-28 pt-14 sm:space-y-24 sm:px-6 md:px-8 md:pt-18 lg:pl-24 lg:pr-10 lg:pb-16 lg:pt-20 2xl:px-10">
        {/* Frameless Asymmetric Destinations Showcase */}
        <section aria-labelledby="district-places-heading" className="space-y-8">
          <div className="flex flex-col gap-2 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] text-aqua">
                01. Curated Landmarks
              </p>
              <h2
                id="district-places-heading"
                className="mt-1.5 font-display text-3xl font-normal tracking-[-0.02em] text-warm-white md:text-4xl"
              >
                Places in {district.name}
              </h2>
            </div>
            <p className="text-xs text-muted tabular-nums">
              {places.length} {places.length === 1 ? 'destination' : 'destinations'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {places.map((dest, idx) => {
              const saved = hasStop(dest.slug);
              const dossier = getPlaceDossier(dest);
              const theme = getPlaceThemeConfig(dossier.theme);
              const isLead = idx === 0 && places.length >= 4;

              return (
                <article
                  key={dest.slug}
                  className={cn('group flex flex-col', isLead && 'md:col-span-2')}
                >
                  <div className="relative w-full">
                    <FolkArtTileFrame
                      style={getFolkStyleForIndex(idx)}
                      aspectClass={isLead ? 'aspect-[16/9]' : 'aspect-[4/3]'}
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
                      aria-label={saved ? `Remove ${dest.name}` : `Save ${dest.name}`}
                      className={cn(
                        'absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-xl transition-all duration-200 cursor-pointer',
                        saved
                          ? 'bg-aqua text-[#142838] opacity-100'
                          : 'border border-white/30 bg-white/15 text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-white/25',
                      )}
                    >
                      <Bookmark
                        className="h-4 w-4"
                        fill={saved ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(`/destinations/${dest.slug}`)}
                    className="mt-3.5 flex flex-col items-start text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-aqua rounded-md"
                  >
                    <p className="flex flex-wrap items-center gap-1.5 text-[11px] tracking-[0.04em] text-muted">
                      <span style={{ color: theme.accentSoftHex }}>{dest.categoryLabel}</span>
                      <span aria-hidden="true" className="opacity-40">·</span>
                      <span>{dossier.era}</span>
                    </p>
                    <div className="mt-1 flex w-full items-baseline justify-between gap-3">
                      <h3
                        className={cn(
                          'font-display font-normal text-warm-white transition-colors group-hover:text-earth-beige',
                          isLead ? 'text-2xl md:text-[1.7rem]' : 'text-xl',
                        )}
                      >
                        {dest.name}
                      </h3>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-muted/60 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-aqua"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted/90 line-clamp-2">
                      {dossier.tagline}
                    </p>
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* Seamless Prev / Next District Visual Journey */}
        {(prevDistrict || nextDistrict) && (
          <section aria-label="Adjacent districts" className="space-y-6 border-t border-white/10 pt-16">
            <p className="text-xs font-medium tracking-[0.12em] text-muted">
              Continue Exploring Districts
            </p>
            <FolkChapterDivider />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {prevDistrict && (
                <button
                  type="button"
                  onClick={() => onNavigate(`/districts/${prevDistrict.slug}`)}
                  className="group block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua rounded-3xl"
                >
                  <FolkArtTileFrame style="paitkar" aspectClass="aspect-[16/8]">
                    <EditorialImage
                      src={getRealDistrictPhoto(prevDistrict.slug, prevDistrict.imageSrc)}
                      fallbackSrc={prevDistrict.imageSrc}
                      alt={prevDistrict.imageAlt}
                      fallbackLabel={prevDistrict.name}
                      className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-r from-[#1a3448]/86 via-[#1e3a50]/48 to-[#1e3a50]/20"
                    />
                    <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-7">
                      <span className="inline-flex items-center gap-2 text-xs text-warm-white/80">
                        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                        Previous district
                      </span>
                      <div>
                        <p className="text-[11px] tracking-[0.05em] text-warm-white/75">
                          {prevDistrict.division}
                        </p>
                        <p className="mt-0.5 font-display text-2xl font-normal text-warm-white group-hover:text-earth-beige transition-colors md:text-3xl">
                          {prevDistrict.name}
                        </p>
                      </div>
                    </div>
                  </FolkArtTileFrame>
                </button>
              )}

              {nextDistrict && (
                <button
                  type="button"
                  onClick={() => onNavigate(`/districts/${nextDistrict.slug}`)}
                  className="group block w-full text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua rounded-3xl md:col-start-2"
                >
                  <FolkArtTileFrame style="sohrai" aspectClass="aspect-[16/8]">
                    <EditorialImage
                      src={getRealDistrictPhoto(nextDistrict.slug, nextDistrict.imageSrc)}
                      fallbackSrc={nextDistrict.imageSrc}
                      alt={nextDistrict.imageAlt}
                      fallbackLabel={nextDistrict.name}
                      className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-l from-[#1a3448]/86 via-[#1e3a50]/48 to-[#1e3a50]/20"
                    />
                    <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-7">
                      <span className="ml-auto inline-flex items-center gap-2 text-xs text-warm-white/80">
                        Next district
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[11px] tracking-[0.05em] text-warm-white/75">
                          {nextDistrict.division}
                        </p>
                        <p className="mt-0.5 font-display text-2xl font-normal text-warm-white group-hover:text-earth-beige transition-colors md:text-3xl">
                          {nextDistrict.name}
                        </p>
                      </div>
                    </div>
                  </FolkArtTileFrame>
                </button>
              )}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
