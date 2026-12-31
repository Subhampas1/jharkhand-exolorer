import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Plus,
} from 'lucide-react';
import { EditorialImage } from '../../../components/ui/EditorialImage';
import { cn } from '../../../lib/utils';
import { useTripPlan } from '../../../hooks/useTripPlan';
import { JHARKHAND_PLACES, type JharkhandPlace } from '../data/previewContent';
import { getPlaceDossier } from '../../destinations/placeArchive';
import { PLACE_THEMES } from '../../destinations/placeThemes';
import { getRealPlacePhoto } from '../../destinations/realPlacePhotos';
import {
  FolkChapterDivider,
  FolkPaintingFrame,
  type FolkArtStyle,
} from './JharkhandFolkArt';

interface HomeScrollShowcaseProps {
  onNavigate: (to: string) => void;
}

const SHOWCASE_ITEMS: ReadonlyArray<{
  slug: string;
  artStyle: FolkArtStyle;
  artLabel: string;
}> = [
  { slug: 'hundru-falls', artStyle: 'kohvar', artLabel: 'Kohvar Arch' },
  { slug: 'netarhat', artStyle: 'sohrai', artLabel: 'Sohrai Mural' },
  { slug: 'khandoli-dam', artStyle: 'paitkar', artLabel: 'Paitkar Scroll' },
  { slug: 'baidyanath-dham', artStyle: 'kohvar', artLabel: 'Kohvar Arch' },
  { slug: 'patratu-valley', artStyle: 'paitkar', artLabel: 'Paitkar Scroll' },
  { slug: 'maluti-temples', artStyle: 'sohrai', artLabel: 'Sohrai Mural' },
  { slug: 'lodh-falls', artStyle: 'kohvar', artLabel: 'Kohvar Arch' },
  { slug: 'betla-national-park', artStyle: 'sohrai', artLabel: 'Sohrai Mural' },
  { slug: 'parasnath-hill', artStyle: 'paitkar', artLabel: 'Paitkar Scroll' },
  { slug: 'dassam-falls', artStyle: 'kohvar', artLabel: 'Kohvar Arch' },
  { slug: 'rajrappa-temple', artStyle: 'sohrai', artLabel: 'Sohrai Mural' },
  { slug: 'palamu-forts', artStyle: 'paitkar', artLabel: 'Paitkar Scroll' },
  { slug: 'dimna-lake', artStyle: 'kohvar', artLabel: 'Kohvar Arch' },
  { slug: 'trikut-pahar', artStyle: 'sohrai', artLabel: 'Sohrai Mural' },
  { slug: 'hirni-falls', artStyle: 'paitkar', artLabel: 'Paitkar Scroll' },
  { slug: 'maithon-dam', artStyle: 'kohvar', artLabel: 'Kohvar Arch' },
];

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

interface FolkShowcaseRowProps {
  place: JharkhandPlace;
  artStyle: FolkArtStyle;
  artLabel: string;
  index: number;
  total: number;
  onNavigate: (to: string) => void;
  isSaved: boolean;
  onToggleSave: (slug: string) => void;
}

function FolkShowcaseRow({
  place,
  artStyle,
  artLabel,
  index,
  total,
  onNavigate,
  isSaved,
  onToggleSave,
}: FolkShowcaseRowProps) {
  const rowRef = useRef<HTMLElement | null>(null);
  const artRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const innerImgRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const captionRef = useRef<HTMLDivElement | null>(null);
  const [frameRevealed, setFrameRevealed] = useState(false);

  const imageOnLeft = index % 2 === 0;
  const dossier = useMemo(() => getPlaceDossier(place), [place]);
  const theme = PLACE_THEMES[dossier.theme];
  const photoSrc = getRealPlacePhoto(place.slug, place.imageSrc);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const applyValues = (progress: number, parallax: number) => {
      const inv = 1 - progress;
      const slidePx = window.innerWidth < 768 ? 22 : 68;
      const artTx = (imageOnLeft ? -slidePx : slidePx) * inv;
      const textTx = (imageOnLeft ? slidePx * 0.8 : -slidePx * 0.8) * inv;
      const textTy = 22 * inv;
      const artTy = 24 * inv;
      const innerShiftY = parallax * -16;

      if (artRef.current) {
        artRef.current.style.transform = `translate3d(${artTx.toFixed(1)}px, ${artTy.toFixed(1)}px, 0)`;
        artRef.current.style.opacity = String(0.18 + 0.82 * progress);
      }
      if (textRef.current) {
        textRef.current.style.transform = `translate3d(${textTx.toFixed(1)}px, ${textTy.toFixed(1)}px, 0)`;
        textRef.current.style.opacity = String(0.1 + 0.9 * progress);
      }
      if (innerImgRef.current) {
        innerImgRef.current.style.transform = `translate3d(0, ${innerShiftY.toFixed(1)}px, 0) scale(1.09)`;
      }
      if (haloRef.current) {
        haloRef.current.style.opacity = String(0.35 + 0.55 * progress);
      }
      if (captionRef.current) {
        captionRef.current.style.opacity = String(Math.max(0, (progress - 0.25) / 0.75));
      }
    };

    if (prefersReduced) {
      applyValues(1, 0);
      setFrameRevealed(true);
      return;
    }

    let isVisible = false;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const node = rowRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      const rawEnter = (vh * 0.96 - rect.top) / (vh * 0.72);
      const eased = easeOutCubic(clamp01(rawEnter));
      const centerRatio = (rect.top + rect.height / 2 - vh / 2) / vh;
      const clampedParallax = Math.max(-1, Math.min(1, centerRatio));

      applyValues(eased, clampedParallax);
    };

    const onScroll = () => {
      if (!isVisible || rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (isVisible) {
          setFrameRevealed(true);
          update();
        }
      },
      { rootMargin: '200px 0px 200px 0px' },
    );

    observer.observe(el);
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [imageOnLeft]);

  return (
    <article
      ref={rowRef}
      className="relative mx-auto w-full max-w-[1320px] py-14 sm:py-22 lg:py-28"
      aria-label={place.name}
    >
      {/* Feathered misty halo without software blur filter — silky 60fps scroll */}
      <div
        ref={haloRef}
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 h-[36rem] w-[36rem] rounded-full [will-change:opacity]"
        style={{
          background: `radial-gradient(circle, rgba(226, 238, 248, 0.16) 0%, ${theme.accentHex}18 36%, transparent 70%)`,
          top: '10%',
          left: imageOnLeft ? '2%' : 'auto',
          right: imageOnLeft ? 'auto' : '2%',
          opacity: 0.4,
        }}
      />

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Animated Jharkhand Traditional Painting Aperture unveiling the place through clouds */}
        <div
          ref={artRef}
          className={cn(
            'lg:col-span-7 [will-change:transform,opacity]',
            imageOnLeft ? 'lg:order-1' : 'lg:order-2',
          )}
          style={{
            transform: `translate3d(${imageOnLeft ? '-40px' : '40px'}, 24px, 0)`,
            opacity: 0.18,
          }}
        >
          <button
            type="button"
            onClick={() => onNavigate(`/destinations/${place.slug}`)}
            aria-label={`Open ${place.name}`}
            className="group relative block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f4e4c9]/70 rounded-3xl"
          >
            <FolkPaintingFrame
              style={artStyle}
              progress={frameRevealed ? 1 : 0.85}
              accentHex={theme.accentHex}
            >
              <div
                ref={innerImgRef}
                className="h-full w-full [will-change:transform]"
                style={{
                  transform: 'translate3d(0, 0, 0) scale(1.09)',
                }}
              >
                <EditorialImage
                  src={photoSrc}
                  fallbackSrc={place.imageSrc}
                  alt={place.imageAlt}
                  fallbackLabel={place.name}
                  className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />
              </div>
            </FolkPaintingFrame>

            {/* Delicate floating caption below the painted silhouette (no box) */}
            <div
              ref={captionRef}
              className="mt-4 flex items-center justify-between gap-4 px-4 sm:px-8 text-[11px] tracking-[0.14em] uppercase text-[#eef4f8]/80 [will-change:opacity]"
              style={{ opacity: 0 }}
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-[#f0cfa0]" aria-hidden="true" />
                {place.districtName}
              </span>
              <span className="text-[#f0cfa0]/85">{artLabel}</span>
            </div>
          </button>
        </div>

        {/* Cardless Typography Floating Directly on the Seamless Blue Mist Sky */}
        <div
          ref={textRef}
          className={cn(
            'lg:col-span-5 [will-change:transform,opacity]',
            imageOnLeft ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4',
          )}
          style={{
            transform: `translate3d(${imageOnLeft ? '32px' : '-32px'}, 22px, 0)`,
            opacity: 0.1,
          }}
        >
          <div className="space-y-6">
            {/* Painted tribal eyebrow with chalk-line flourish */}
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em]">
              <span className="h-[1px] w-7 bg-[#f0cfa0]/80" aria-hidden="true" />
              <span className="text-[#f6e3c2]">{place.categoryLabel}</span>
              <span className="ml-auto font-mono text-white/55 tabular-nums">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>

            {/* Sculptural serif heading floating directly on the atmospheric blue */}
            <div className="space-y-2">
              <h2 className="font-display text-[clamp(2.25rem,4.1vw,3.5rem)] font-normal leading-[1.04] tracking-[-0.025em] text-[#fffaf2] [text-shadow:0_6px_28px_rgba(12,26,38,0.45)]">
                {place.name}
              </h2>
              <p className="font-display italic text-base text-[#d4e4f0]/88 tracking-[0.01em]">
                {dossier.era}
              </p>
            </div>

            {/* Crisp researched description — open air, no box */}
            <p className="max-w-md text-[15.5px] leading-[1.78] text-[#eef5fa]/88 font-light [text-shadow:0_2px_18px_rgba(10,24,36,0.38)]">
              {dossier.famousFor}
            </p>

            {/* Minimal painted hairline facts */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs tracking-[0.04em] text-[#d6e6f2]/82">
              <span>
                Best season{' '}
                <strong className="font-medium text-[#fff6e8]">{dossier.bestTime}</strong>
              </span>
              <span className="text-[#f0cfa0]/75" aria-hidden="true">◆</span>
              <span>{place.division}</span>
            </div>

            {/* Ultra-sheer floating mist capsules */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <button
                type="button"
                onClick={() => onNavigate(`/destinations/${place.slug}`)}
                className="group/btn inline-flex items-center gap-2 rounded-full border border-[#fff6e6]/45 bg-[#fff8ed]/18 px-5 py-2.5 text-xs font-semibold tracking-[0.04em] text-[#fffdf8] backdrop-blur-md transition-all duration-300 hover:bg-[#fff8ed]/28 hover:border-[#fff6e6]/70 cursor-pointer"
                style={{
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.42), 0 10px 28px rgba(10,22,34,0.22)',
                }}
              >
                Explore story
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(place.slug)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium tracking-[0.03em] backdrop-blur-md transition-all duration-300 cursor-pointer',
                  isSaved
                    ? 'border border-[#f0cfa0]/70 bg-[#e8be82]/22 text-[#fff3dc]'
                    : 'border border-white/25 bg-white/[0.06] text-[#eef5fa]/90 hover:border-white/50 hover:text-white',
                )}
              >
                {isSaved ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    In route
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Add to plan
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

interface MobilePlacesSliderProps {
  items: ReadonlyArray<{
    slug: string;
    artStyle: FolkArtStyle;
    artLabel: string;
    place: JharkhandPlace;
  }>;
  onNavigate: (to: string) => void;
  hasStop: (slug: string) => boolean;
  onToggleSave: (slug: string) => void;
}

function MobilePlacesSlider({
  items,
  onNavigate,
  hasStop,
  onToggleSave,
}: MobilePlacesSliderProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const children = Array.from(track.children) as HTMLElement[];
    if (children.length === 0) return;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let bestDist = Infinity;
    children.forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(childCenter - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        closest = idx;
      }
    });
    setActiveIndex((prev) => (prev === closest ? prev : closest));
  }, []);

  const scrollToSlide = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(items.length - 1, idx));
    const child = track.children[clamped] as HTMLElement | undefined;
    if (!child) return;
    const targetLeft = child.offsetLeft - (track.clientWidth - child.offsetWidth) / 2;
    track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  };

  return (
    <div className="lg:hidden -mx-4 sm:-mx-8 py-4">
      {/* Top counter + glass Prev / Next tap buttons */}
      <div className="mb-5 flex items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#f0cfa0]">
          <span className="h-[1px] w-6 bg-[#f0cfa0]/75" aria-hidden="true" />
          <span className="font-mono tabular-nums text-[#fff6e8]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous place"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.26] bg-white/[0.09] text-white backdrop-blur-xl transition-all hover:bg-white/[0.18] disabled:opacity-35 cursor-pointer disabled:cursor-default"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex + 1)}
            disabled={activeIndex === items.length - 1}
            aria-label="Next place"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.26] bg-white/[0.09] text-white backdrop-blur-xl transition-all hover:bg-white/[0.18] disabled:opacity-35 cursor-pointer disabled:cursor-default"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Native touch swipe carousel with snap-center and peeking neighbor card */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-[8vw] sm:px-8 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [-webkit-overflow-scrolling:touch]"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured places of Jharkhand"
      >
        {items.map((item, idx) => {
          const dossier = getPlaceDossier(item.place);
          const theme = PLACE_THEMES[dossier.theme];
          const photoSrc = getRealPlacePhoto(item.place.slug, item.place.imageSrc);
          const saved = hasStop(item.slug);

          return (
            <article
              key={item.slug}
              className={cn(
                'w-[84vw] max-w-[390px] sm:w-[48vw] sm:max-w-[430px] shrink-0 snap-center flex flex-col gap-4 rounded-[28px] border border-white/[0.20] bg-[linear-gradient(155deg,rgba(255,255,255,0.10)_0%,rgba(24,49,69,0.28)_100%)] p-3.5 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_18px_46px_rgba(8,22,36,0.32)] transition-opacity duration-300',
                idx === activeIndex ? 'opacity-100' : 'opacity-82',
              )}
              aria-label={item.place.name}
            >
              <button
                type="button"
                onClick={() => onNavigate(`/destinations/${item.slug}`)}
                aria-label={`Open ${item.place.name}`}
                className="group relative block w-full cursor-pointer text-left"
              >
                <FolkPaintingFrame
                  style={item.artStyle}
                  progress={1}
                  accentHex={theme.accentHex}
                >
                  <EditorialImage
                    src={photoSrc}
                    fallbackSrc={item.place.imageSrc}
                    alt={item.place.imageAlt}
                    fallbackLabel={item.place.name}
                    className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </FolkPaintingFrame>
              </button>

              <div className="flex flex-1 flex-col justify-between gap-4 px-1 pb-1">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[10.5px] uppercase tracking-[0.16em]">
                    <span className="inline-flex items-center gap-1 text-[#eef4f8]/82">
                      <MapPin className="h-3 w-3 text-[#f0cfa0]" aria-hidden="true" />
                      {item.place.districtName}
                    </span>
                    <span className="text-[#f0cfa0]/85">{item.artLabel}</span>
                  </div>

                  <h3 className="font-display text-[1.7rem] font-normal leading-[1.08] tracking-[-0.02em] text-[#fffaf2]">
                    {item.place.name}
                  </h3>

                  <p className="line-clamp-3 text-[13.5px] font-light leading-relaxed text-[#e6f0f8]/85">
                    {dossier.famousFor}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/destinations/${item.slug}`)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#fff6e6]/45 bg-[#fff8ed]/18 px-4 py-2 text-xs font-semibold text-[#fffdf8] backdrop-blur-md transition-colors hover:bg-[#fff8ed]/28 cursor-pointer"
                  >
                    Explore
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleSave(item.slug)}
                    className={cn(
                      'inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium backdrop-blur-md transition-colors cursor-pointer whitespace-nowrap',
                      saved
                        ? 'border border-[#f0cfa0]/70 bg-[#e8be82]/22 text-[#fff3dc]'
                        : 'border border-white/24 bg-white/[0.07] text-[#eef5fa]/90 hover:border-white/48',
                    )}
                  >
                    {saved ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Saved
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        Plan
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Tactile dot pagination synced with swipe */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 px-4" role="tablist" aria-label="Slide pagination">
        {items.map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Go to ${item.place.name}`}
              onClick={() => scrollToSlide(idx)}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300 cursor-pointer',
                active
                  ? 'w-5 bg-[#f0cfa0] shadow-[0_0_10px_rgba(240,207,160,0.65)]'
                  : 'w-1.5 bg-white/30 hover:bg-white/55',
              )}
            />
          );
        })}
      </div>
    </div>
  );
}

export function HomeScrollShowcase({ onNavigate }: HomeScrollShowcaseProps) {
  const { hasStop, toggleStop } = useTripPlan();

  const items = useMemo(() => {
    const bySlug = new Map(JHARKHAND_PLACES.map((p) => [p.slug, p]));
    return SHOWCASE_ITEMS.map((entry) => {
      const place = bySlug.get(entry.slug);
      return place ? { ...entry, place } : null;
    }).filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, []);

  return (
    <section
      id="discover-jharkhand"
      aria-label="Iconic places across Jharkhand unveiled through traditional art and clouds"
      className="relative z-10 isolate -mt-44 sm:-mt-56 md:-mt-64 w-full overflow-x-clip pt-44 sm:pt-56 md:pt-64"
    >
      {/* Seamless hero-matching blue mist sky canvas overlapping bottom of HeroSection — ZERO black bar or partition line! */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(64, 92, 112, 0) 0px, rgba(84, 116, 138, 0.42) 64px, rgba(66, 98, 122, 0.80) 128px, #355873 176px, #2f516c 260px, #25445c 24%, #1e3b52 50%, #24435b 76%, #2c4e68 100%)',
        }}
      />

      {/* Billowing soft cloud sea directly spanning the bottom edge of the Parasnath hero photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-10%] top-0 z-[1] h-[340px] sm:h-[420px] overflow-hidden [contain:strict]"
      >
        <div
          className="ambient-mist-veil absolute left-[-6%] top-12 h-[220px] w-[58%] rounded-full [will-change:transform]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(226, 232, 236, 0.34) 0%, rgba(164, 190, 208, 0.20) 44%, transparent 72%)',
          }}
        />
        <div
          className="ambient-ridge-mist absolute right-[-8%] top-20 h-[230px] w-[56%] rounded-full [will-change:transform]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(212, 224, 234, 0.30) 0%, rgba(130, 166, 192, 0.18) 48%, transparent 74%)',
          }}
        />
        <div
          className="ambient-dawn-glow absolute left-[18%] top-24 h-[210px] w-[62%] rounded-full [will-change:transform]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(242, 222, 190, 0.20) 0%, rgba(154, 184, 206, 0.20) 44%, transparent 72%)',
          }}
        />
      </div>

      {/* Continuous drifting cloud atmosphere along the full blue sky journey */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] overflow-hidden [contain:strict]">
        <div
          className="ambient-mist-veil absolute -left-32 top-[16%] h-[38rem] w-[50rem] rounded-full [will-change:transform]"
          style={{ background: 'radial-gradient(circle, rgba(164, 198, 222, 0.18) 0%, rgba(164, 198, 222, 0.06) 42%, transparent 70%)' }}
        />
        <div
          className="ambient-ridge-mist absolute -right-32 top-[34%] h-[42rem] w-[52rem] rounded-full [will-change:transform]"
          style={{ background: 'radial-gradient(circle, rgba(228, 208, 178, 0.14) 0%, rgba(228, 208, 178, 0.04) 42%, transparent 70%)' }}
        />
        <div
          className="ambient-dawn-glow absolute left-[10%] top-[56%] h-[40rem] w-[54rem] rounded-full [will-change:transform]"
          style={{ background: 'radial-gradient(circle, rgba(146, 188, 214, 0.16) 0%, rgba(146, 188, 214, 0.05) 42%, transparent 70%)' }}
        />
        <div
          className="ambient-mist-veil absolute -right-28 top-[76%] h-[38rem] w-[50rem] rounded-full [will-change:transform]"
          style={{ background: 'radial-gradient(circle, rgba(212, 228, 240, 0.14) 0%, rgba(212, 228, 240, 0.04) 42%, transparent 70%)' }}
        />
      </div>

      {/* Content floating cleanly over the seamless misty blue sky (clears left circular dock) */}
      <div className="relative z-10 px-4 pb-24 sm:px-8 lg:pl-28 lg:pr-14 lg:pb-10">
        {/* Quiet floating intro nestled right inside the parting valley clouds */}
        <div
          id="jharkhand-mural-intro"
          className="mx-auto flex max-w-[1000px] flex-col items-center gap-5 pt-14 pb-8 sm:pt-20 sm:pb-12 text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#f0cfa0]">
            Jharkhand Heritage Atlas
          </p>

          <h2 className="font-display text-[clamp(2.2rem,5vw,4.1rem)] font-normal leading-[1.06] tracking-[-0.025em] text-[#fffaf2] [text-shadow:0_6px_30px_rgba(10,24,38,0.42)]">
            Painted through mist &amp; heritage
          </h2>

          <p className="max-w-xl text-sm sm:text-base font-light leading-relaxed text-[#e2edf5]/84">
            Sixteen iconic places of Jharkhand revealed slowly in traditional Sohrai, Kohvar &amp; Paitkar folk-art forms as the valley clouds part.
          </p>

          <FolkChapterDivider />
        </div>

        {/* Mobile & Tablet (<1024px): swipeable horizontal folk-art slider */}
        <MobilePlacesSlider
          items={items}
          onNavigate={onNavigate}
          hasStop={hasStop}
          onToggleSave={toggleStop}
        />

        {/* Desktop (>=1024px): cardless alternating folk-art + cloud-parting place chapters */}
        <div className="hidden lg:block">
          {items.map((item, idx) => (
            <div key={item.slug}>
              <FolkShowcaseRow
                place={item.place}
                artStyle={item.artStyle}
                artLabel={item.artLabel}
                index={idx}
                total={items.length}
                onNavigate={onNavigate}
                isSaved={hasStop(item.slug)}
                onToggleSave={toggleStop}
              />
              {idx < items.length - 1 && <FolkChapterDivider />}
            </div>
          ))}
        </div>

        {/* Seamless open-air finale floating on the misty blue sky (no card box, no black bar) */}
        <div className="mx-auto max-w-[820px] pt-10 pb-24 sm:pb-32 text-center space-y-6">
          <FolkChapterDivider />

          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#f0cfa0]">
            All 24 Districts
          </p>
          <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.4rem)] font-normal leading-[1.08] tracking-[-0.025em] text-[#fffaf2] [text-shadow:0_6px_28px_rgba(10,24,38,0.4)]">
            Continue across Jharkhand
          </h2>
          <p className="mx-auto max-w-lg text-sm sm:text-base font-light leading-relaxed text-[#e0ecf5]/82">
            Explore all {JHARKHAND_PLACES.length} destinations or connect them directly on the interactive Jharkhand route map.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/destinations')}
              className="inline-flex items-center gap-2 rounded-full border border-[#fff6e6]/55 bg-[#fff8ed]/20 px-6 py-3 text-xs font-semibold tracking-[0.04em] text-[#fffdf8] backdrop-blur-md transition-all duration-300 hover:bg-[#fff8ed]/30 cursor-pointer"
              style={{
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.46), 0 12px 32px rgba(10,22,34,0.24)',
              }}
            >
              Explore all places
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/plan')}
              className="inline-flex items-center gap-2 rounded-full border border-white/28 bg-white/[0.08] px-6 py-3 text-xs font-medium tracking-[0.04em] text-[#eef5fa] backdrop-blur-md transition-all duration-300 hover:border-white/55 hover:bg-white/[0.15] cursor-pointer"
            >
              Open route map
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
