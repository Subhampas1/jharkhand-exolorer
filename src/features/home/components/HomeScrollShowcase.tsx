import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, MapPin, Plus } from 'lucide-react';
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
  const [progress, setProgress] = useState(0);
  const [parallax, setParallax] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const imageOnLeft = index % 2 === 0;
  const dossier = useMemo(() => getPlaceDossier(place), [place]);
  const theme = PLACE_THEMES[dossier.theme];
  const photoSrc = getRealPlacePhoto(place.slug, place.imageSrc);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      setParallax(0);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = rowRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      // Slowly paint the mural and part the clouds as the chapter rises into view
      const rawEnter = (vh * 0.96 - rect.top) / (vh * 0.72);
      const eased = easeOutCubic(clamp01(rawEnter));
      setProgress(eased);

      const centerRatio = (rect.top + rect.height / 2 - vh / 2) / vh;
      setParallax(Math.max(-1, Math.min(1, centerRatio)));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const inv = 1 - progress;
  const slidePx = isMobile ? 26 : 84;
  const artTx = (imageOnLeft ? -slidePx : slidePx) * inv;
  const textTx = (imageOnLeft ? slidePx * 0.85 : -slidePx * 0.85) * inv;
  const textTy = 26 * inv;
  const artTy = 30 * inv;
  const innerShiftY = parallax * -20;

  return (
    <article
      ref={rowRef}
      className="relative mx-auto w-full max-w-[1320px] py-14 sm:py-22 lg:py-28"
      aria-label={place.name}
    >
      {/* Subtle misty halo drifting directly behind the painting (no box!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 h-[30rem] w-[30rem] rounded-full blur-[120px]"
        style={{
          background: `radial-gradient(circle, rgba(226, 238, 248, 0.22) 0%, ${theme.accentHex}1e 48%, transparent 72%)`,
          top: '14%',
          left: imageOnLeft ? '4%' : 'auto',
          right: imageOnLeft ? 'auto' : '4%',
          opacity: 0.35 + 0.55 * progress,
        }}
      />

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Animated Jharkhand Traditional Painting Aperture unveiling the place through clouds */}
        <div
          className={cn(
            'lg:col-span-7',
            imageOnLeft ? 'lg:order-1' : 'lg:order-2',
          )}
          style={{
            transform: `translate3d(${artTx.toFixed(2)}px, ${artTy.toFixed(2)}px, 0)`,
            opacity: 0.16 + 0.84 * progress,
            willChange: 'transform, opacity',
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
              progress={progress}
              accentHex={theme.accentHex}
            >
              <div
                className="h-full w-full"
                style={{
                  transform: `translate3d(0, ${innerShiftY.toFixed(2)}px, 0) scale(1.10)`,
                  willChange: 'transform',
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
              className="mt-4 flex items-center justify-between gap-4 px-4 sm:px-8 text-[11px] tracking-[0.14em] uppercase text-[#eef4f8]/80"
              style={{
                opacity: Math.max(0, (progress - 0.25) / 0.75),
              }}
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
          className={cn(
            'lg:col-span-5',
            imageOnLeft ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4',
          )}
          style={{
            transform: `translate3d(${textTx.toFixed(2)}px, ${textTy.toFixed(2)}px, 0)`,
            opacity: 0.08 + 0.92 * progress,
            willChange: 'transform, opacity',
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
        className="pointer-events-none absolute inset-x-[-10%] top-0 z-[1] h-[340px] sm:h-[420px] overflow-hidden"
      >
        <div
          className="ambient-mist-veil absolute left-[-6%] top-12 h-[220px] w-[58%] rounded-full blur-[54px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(226, 232, 236, 0.42) 0%, rgba(164, 190, 208, 0.28) 48%, transparent 74%)',
          }}
        />
        <div
          className="ambient-ridge-mist absolute right-[-8%] top-20 h-[230px] w-[56%] rounded-full blur-[60px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(212, 224, 234, 0.36) 0%, rgba(130, 166, 192, 0.26) 52%, transparent 76%)',
          }}
        />
        <div
          className="ambient-dawn-glow absolute left-[18%] top-24 h-[210px] w-[62%] rounded-full blur-[64px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(242, 222, 190, 0.22) 0%, rgba(154, 184, 206, 0.26) 45%, transparent 74%)',
          }}
        />
      </div>

      {/* Continuous drifting cloud atmosphere along the full blue sky journey */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        <div
          className="ambient-mist-veil absolute -left-32 top-[16%] h-[34rem] w-[46rem] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(164, 198, 222, 0.22), transparent 68%)' }}
        />
        <div
          className="ambient-ridge-mist absolute -right-32 top-[34%] h-[38rem] w-[48rem] rounded-full blur-[125px]"
          style={{ background: 'radial-gradient(circle, rgba(228, 208, 178, 0.16), transparent 68%)' }}
        />
        <div
          className="ambient-dawn-glow absolute left-[10%] top-[56%] h-[36rem] w-[50rem] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(146, 188, 214, 0.20), transparent 68%)' }}
        />
        <div
          className="ambient-mist-veil absolute -right-28 top-[76%] h-[34rem] w-[46rem] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(212, 228, 240, 0.18), transparent 68%)' }}
        />
      </div>

      {/* Content floating cleanly over the seamless misty blue sky (clears left circular dock) */}
      <div className="relative z-10 pl-16 pr-5 sm:pl-24 sm:pr-10 lg:pl-28 lg:pr-14">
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
            Eight iconic places of Jharkhand revealed slowly in traditional Sohrai, Kohvar &amp; Paitkar folk-art forms as the valley clouds part.
          </p>

          <FolkChapterDivider />
        </div>

        {/* Cardless alternating folk-art + cloud-parting place chapters */}
        <div>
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
