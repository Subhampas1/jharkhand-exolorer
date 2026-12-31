import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  Expand,
  Link2,
  MapPin,
  Navigation,
  X,
} from 'lucide-react';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { useTripPlan } from '../../hooks/useTripPlan';
import { JHARKHAND_PLACES } from '../home/data/previewContent';
import {
  getPlaceCollectionMeta,
  getPlaceDossier,
  getPlaceThemeConfig,
} from './placeArchive';
import { getPlaceGallery, getRealPlacePhoto } from './realPlacePhotos';
import { PlaceThemeBackdrop } from './components/PlaceThemeBackdrop';
import {
  FolkArtTileFrame,
  FolkChapterDivider,
  getFolkStyleForIndex,
} from '../home/components/JharkhandFolkArt';
import { cn } from '../../lib/utils';

interface DestinationDetailPageProps {
  slug: string;
  onNavigate: (to: string) => void;
}

export function DestinationDetailPage({ slug, onNavigate }: DestinationDetailPageProps) {
  const { hasStop, toggleStop } = useTripPlan();
  const [copied, setCopied] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [readProgress, setReadProgress] = useState(0);

  const gallery = useMemo(() => getPlaceGallery(slug), [slug]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setCopied(false);
    setLightboxIndex(null);
    setReadProgress(0);
  }, [slug]);

  // Subtle top reading-progress hairline (compositor scaleX only)
  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  useEffect(() => {
    if (lightboxIndex === null || gallery.length === 0) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % gallery.length));
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + gallery.length) % gallery.length,
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex, gallery.length]);

  const place = useMemo(
    () => JHARKHAND_PLACES.find((d) => d.slug === slug) ?? null,
    [slug],
  );

  const dossier = useMemo(
    () => (place ? getPlaceDossier(place) : null),
    [place],
  );

  const collectionPlaces = useMemo(() => {
    if (!dossier) return [];
    return JHARKHAND_PLACES.filter((p) => getPlaceDossier(p).group === dossier.group);
  }, [dossier]);

  const { prevPlace, nextPlace } = useMemo(() => {
    if (!place || collectionPlaces.length < 2) {
      return { prevPlace: null, nextPlace: null };
    }
    const idx = collectionPlaces.findIndex((p) => p.slug === place.slug);
    if (idx === -1) return { prevPlace: null, nextPlace: null };
    return {
      prevPlace: collectionPlaces[(idx - 1 + collectionPlaces.length) % collectionPlaces.length],
      nextPlace: collectionPlaces[(idx + 1) % collectionPlaces.length],
    };
  }, [place, collectionPlaces]);

  const related = useMemo(() => {
    if (!place || !dossier) return [];
    const excluded = new Set([slug, prevPlace?.slug, nextPlace?.slug].filter(Boolean));
    const sameDistrict = JHARKHAND_PLACES.filter(
      (d) => d.districtId === place.districtId && !excluded.has(d.slug),
    );
    const sameGroup = JHARKHAND_PLACES.filter(
      (d) =>
        !excluded.has(d.slug) &&
        d.districtId !== place.districtId &&
        getPlaceDossier(d).group === dossier.group,
    );
    return [...sameDistrict, ...sameGroup].slice(0, 3);
  }, [place, dossier, slug, prevPlace, nextPlace]);

  if (!place || !dossier) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-28">
        <EmptyState
          title="Place not found"
          description={slug}
          action={
            <Button variant="primary" onClick={() => onNavigate('/destinations')}>
              Browse all places
            </Button>
          }
        />
      </section>
    );
  }

  const theme = getPlaceThemeConfig(dossier.theme);
  const collectionMeta = getPlaceCollectionMeta(dossier.group);
  const saved = hasStop(slug);
  const osmUrl = `https://www.openstreetmap.org/?mlat=${place.latitude}&mlon=${place.longitude}#map=14/${place.latitude}/${place.longitude}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const displayFacts = [
    ...dossier.facts,
    { label: 'Best Season', value: dossier.bestTime },
    {
      label: 'Coordinates',
      value: `${place.latitude.toFixed(4)}°N, ${place.longitude.toFixed(4)}°E`,
    },
  ].slice(0, 6);

  return (
    <article className="relative z-10 pb-28">
      {/* Subtle Top Reading Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-white/5"
      >
        <div
          className="h-full origin-left transition-transform duration-100 ease-out"
          style={{
            backgroundColor: theme.accentHex,
            transform: `scaleX(${readProgress})`,
          }}
        />
      </div>

      {/* =================================================================
          01. FULL-BLEED CINEMATIC THEME HERO
          ================================================================= */}
      <header className="relative isolate flex min-h-[82vh] flex-col justify-end overflow-hidden">
        <EditorialImage
          src={getRealPlacePhoto(place.slug, place.imageSrc)}
          fallbackSrc={place.imageSrc}
          alt={place.imageAlt}
          loading="eager"
          fallbackLabel={place.name}
          className="hero-slow-zoom absolute inset-0 h-full w-full"
        />

        {/* Bespoke atmospheric theme effect matched to place history & terrain */}
        <PlaceThemeBackdrop themeId={dossier.theme} />

        {/* Subtle editorial breadcrumb bar at top of hero */}
        <div className="relative z-10 mx-auto mb-auto flex w-full max-w-7xl items-center justify-between px-4 pt-16 sm:px-6 md:px-8 lg:pl-24 lg:pr-10 lg:pt-10 2xl:px-10">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-warm-white/75"
          >
            <button
              type="button"
              onClick={() => onNavigate('/destinations')}
              className="hover:text-warm-white transition-colors cursor-pointer"
            >
              Places
            </button>
            <span aria-hidden="true" className="opacity-45">/</span>
            <button
              type="button"
              onClick={() =>
                onNavigate(`/destinations?group=${encodeURIComponent(collectionMeta.id)}`)
              }
              className="hover:text-warm-white transition-colors cursor-pointer"
            >
              {collectionMeta.shortLabel}
            </button>
            <span aria-hidden="true" className="opacity-45">/</span>
            <span className="text-warm-white font-medium">{place.name}</span>
          </nav>

          <button
            type="button"
            onClick={() =>
              onNavigate(`/destinations?group=${encodeURIComponent(collectionMeta.id)}`)
            }
            className="hidden sm:inline-flex items-center gap-1.5 text-xs text-warm-white/75 hover:text-warm-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All {collectionMeta.shortLabel.toLowerCase()}
          </button>
        </div>

        {/* Bottom Hero Title Composition */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-20 sm:px-6 md:px-8 md:pb-14 lg:pl-24 lg:pr-10 lg:pt-24 2xl:px-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p
                className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.08em]"
                style={{ color: theme.accentSoftHex }}
              >
                <span>{place.districtName}</span>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span>{place.division} Division</span>
                <span aria-hidden="true" className="opacity-45">·</span>
                <span>{dossier.era}</span>
              </p>

              <h1
                className="mt-3 font-display text-[clamp(2.7rem,6vw,5.2rem)] font-normal leading-[1.01] tracking-[-0.028em] text-warm-white [text-wrap:balance]"
                style={{ textShadow: '0 10px 40px rgba(4, 8, 12, 0.58)' }}
              >
                {place.name}
              </h1>

              <p
                className="mt-4 max-w-2xl text-xl italic leading-snug text-warm-white/90 md:text-2xl"
                style={{
                  fontFamily: '"Cormorant Garamond", "Fraunces", Georgia, serif',
                  textShadow: '0 2px 18px rgba(4, 8, 12, 0.55)',
                }}
              >
                {dossier.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={osmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#f6dfb8] via-[#e8be82] to-[#c9d9e2] px-6 text-sm font-semibold text-[#0c1419] shadow-[0_8px_24px_rgba(232,190,130,0.28)] hover:brightness-105 transition-all whitespace-nowrap"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Directions
              </a>

              <button
                type="button"
                onClick={() => toggleStop(slug)}
                className={cn(
                  'inline-flex h-11 items-center justify-center gap-2 rounded-full border px-5 text-sm font-medium backdrop-blur-xl transition-all cursor-pointer whitespace-nowrap',
                  saved
                    ? 'border-white/45 bg-white/18 text-warm-white'
                    : 'border-white/28 bg-white/10 text-warm-white/95 hover:bg-white/20 hover:border-white/48',
                )}
              >
                <Bookmark
                  className="h-4 w-4"
                  style={{ color: theme.accentHex }}
                  fill={saved ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                {saved ? 'Saved to plan' : 'Save stop'}
              </button>
            </div>
          </div>

          {/* Quiet section jump navigation inside bottom hero edge */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/14 pt-4 text-xs text-warm-white/70">
            <button
              type="button"
              onClick={() => scrollToSection('overview')}
              className="hover:text-warm-white transition-colors cursor-pointer"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('history')}
              className="hover:text-warm-white transition-colors cursor-pointer"
            >
              History
            </button>
            {gallery.length > 0 && (
              <button
                type="button"
                onClick={() => scrollToSection('gallery')}
                className="hover:text-warm-white transition-colors cursor-pointer"
              >
                Gallery ({gallery.length})
              </button>
            )}
            <button
              type="button"
              onClick={() => scrollToSection('explore-more')}
              className="hover:text-warm-white transition-colors cursor-pointer"
            >
              Explore more
            </button>
            <span className="ml-auto hidden sm:inline text-warm-white/55">
              {theme.moodLabel}
            </span>
          </div>
        </div>
      </header>

      {/* =================================================================
          02. FRAMELESS ACCESSION FACTS RIBBON
          ================================================================= */}
      <section aria-label="Quick facts" className="border-y border-white/18 bg-white/[0.06] backdrop-blur-2xl">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 md:px-8 md:py-7 lg:pl-24 lg:pr-10 2xl:px-10">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-white/10">
            {displayFacts.map((row, idx) => (
              <div
                key={row.label}
                className={cn('min-w-0', idx > 0 && 'lg:pl-7')}
              >
                <dt className="text-[11px] tracking-[0.06em] text-muted">{row.label}</dt>
                <dd className="mt-1.5 text-sm font-medium text-warm-white tabular-nums leading-snug">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-4 pb-28 pt-14 sm:space-y-24 sm:px-6 md:px-8 md:pt-18 lg:pl-24 lg:pr-10 lg:pb-16 lg:pt-20 2xl:px-10">
        {/* =================================================================
            03. ASYMMETRIC MAGAZINE READING CANVAS
            ================================================================= */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Primary Editorial Narrative (8 columns) */}
          <div className="space-y-14 lg:col-span-8">
            <section id="overview" aria-labelledby="famous-for-heading" className="scroll-mt-12 space-y-5">
              <p
                className="text-xs font-medium tracking-[0.12em]"
                style={{ color: theme.accentHex }}
              >
                01. What It Is Famous For
              </p>
              <h2
                id="famous-for-heading"
                className="font-display text-2xl font-normal leading-[1.32] tracking-[-0.015em] text-warm-white md:text-[2.1rem] [text-wrap:balance]"
              >
                {dossier.famousFor}
              </h2>
            </section>

            <div className="h-px w-full bg-white/10" aria-hidden="true" />

            <section id="history" aria-labelledby="history-heading" className="scroll-mt-12 space-y-6">
              <p
                className="text-xs font-medium tracking-[0.12em]"
                style={{ color: theme.accentHex }}
              >
                02. History &amp; Heritage
              </p>
              <p
                id="history-heading"
                className="max-w-[66ch] text-base leading-[1.9] text-warm-white/86 md:text-[1.08rem] first-letter:float-left first-letter:mr-3.5 first-letter:mt-1 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.88] first-letter:text-earth-beige"
              >
                {dossier.history}
              </p>
            </section>

            {/* Hairline Editorial Pull Quote */}
            <blockquote className="border-y border-white/10 py-9">
              <p
                className="text-2xl italic leading-relaxed text-warm-white/86 md:text-[1.85rem] [text-wrap:balance]"
                style={{ fontFamily: '"Cormorant Garamond", "Fraunces", Georgia, serif' }}
              >
                &ldquo;{dossier.tagline}&rdquo;
              </p>
              <footer className="mt-3 text-xs tracking-[0.04em] text-muted">
                {place.name} · {dossier.era} · {place.districtName}
              </footer>
            </blockquote>
          </div>

          {/* Minimal Frameless Sticky Highlights & Utility Rail (4 columns) */}
          <aside className="space-y-10 lg:col-span-4 lg:sticky lg:top-10 lg:border-l lg:border-white/10 lg:pl-10">
            <section className="space-y-4">
              <div className="space-y-1">
                <p
                  className="text-xs font-medium tracking-[0.12em]"
                  style={{ color: theme.accentHex }}
                >
                  Key Highlights
                </p>
                <p className="text-xs text-muted">{theme.effectDescription}</p>
              </div>

              <ol className="divide-y divide-white/10 border-t border-white/10">
                {dossier.highlights.map((item, index) => (
                  <li key={item} className="flex items-start gap-4 py-4">
                    <span
                      className="mt-0.5 text-xs font-medium tabular-nums shrink-0"
                      style={{ color: theme.accentHex }}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm leading-relaxed text-warm-white/88">{item}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="space-y-2 border-t border-white/10 pt-6">
              <p className="mb-3 text-xs font-medium tracking-[0.12em] text-muted">
                Quick Actions
              </p>

              <button
                type="button"
                onClick={() => onNavigate(`/districts/${place.districtId}`)}
                className="group flex w-full items-center justify-between border-b border-white/10 py-3 text-left text-sm text-warm-white/88 transition-colors hover:text-warm-white cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MapPin className="h-4 w-4" style={{ color: theme.accentHex }} aria-hidden="true" />
                  Explore {place.districtName}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-aqua" aria-hidden="true" />
              </button>

              <a
                href={osmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between border-b border-white/10 py-3 text-left text-sm text-warm-white/88 transition-colors hover:text-warm-white"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Navigation className="h-4 w-4" style={{ color: theme.accentHex }} aria-hidden="true" />
                  Directions on map
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-aqua" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyLink}
                className="group flex w-full items-center justify-between py-3 text-left text-sm text-warm-white/88 transition-colors hover:text-warm-white cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5">
                  {copied ? (
                    <Check className="h-4 w-4 text-success" aria-hidden="true" />
                  ) : (
                    <Link2 className="h-4 w-4" style={{ color: theme.accentHex }} aria-hidden="true" />
                  )}
                  {copied ? 'Page link copied' : 'Share this place'}
                </span>
                <span className="text-xs text-muted">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </section>
          </aside>
        </div>

        {/* =================================================================
            04. ASYMMETRIC EDITORIAL PHOTO GALLERY (Frameless)
            ================================================================= */}
        {gallery.length > 0 && (
          <section
            id="gallery"
            aria-labelledby="gallery-heading"
            className="scroll-mt-12 space-y-8 border-t border-white/10 pt-16"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-1.5">
                <p
                  className="text-xs font-medium tracking-[0.12em]"
                  style={{ color: theme.accentHex }}
                >
                  03. Visual Archive
                </p>
                <h2
                  id="gallery-heading"
                  className="font-display text-3xl font-normal tracking-[-0.02em] text-warm-white md:text-4xl"
                >
                  Views of {place.name}
                </h2>
              </div>
              <p className="text-xs text-muted tabular-nums">
                {gallery.length} photographs · Click any frame to expand
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((photo, idx) => {
                const isLead = idx === 0 && gallery.length >= 4;
                return (
                  <figure
                    key={photo.src}
                    className={cn('group flex flex-col', isLead && 'sm:col-span-2')}
                  >
                    <div className="relative w-full">
                      <FolkArtTileFrame
                        style={getFolkStyleForIndex(idx)}
                        aspectClass={isLead ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          aria-label={`Open full-screen photo: ${photo.caption}`}
                          className="block h-full w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
                        >
                          <EditorialImage
                            src={photo.src}
                            alt={photo.alt}
                            fallbackLabel={photo.caption}
                            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                          />
                        </button>
                      </FolkArtTileFrame>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
                      >
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                    <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                      <span className="text-sm text-warm-white/88">{photo.caption}</span>
                      <span className="text-[11px] text-muted tabular-nums shrink-0">
                        Fig. {String(idx + 1).padStart(2, '0')}
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </section>
        )}

        {/* =================================================================
            05. SEAMLESS VISUAL NEXT / PREVIOUS JOURNEY
            ================================================================= */}
        <section
          id="explore-more"
          aria-label="Continue your journey"
          className="scroll-mt-12 space-y-16 border-t border-white/10 pt-16"
        >
          {(prevPlace || nextPlace) && (
            <div className="space-y-6">
              <p className="text-xs font-medium tracking-[0.12em] text-muted">
                Continue in {collectionMeta.label}
              </p>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {prevPlace && (
                  <button
                    type="button"
                    onClick={() => onNavigate(`/destinations/${prevPlace.slug}`)}
                    className="group block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua rounded-3xl"
                  >
                    <FolkArtTileFrame style="sohrai" aspectClass="aspect-[16/8]">
                      <EditorialImage
                        src={getRealPlacePhoto(prevPlace.slug, prevPlace.imageSrc)}
                        fallbackSrc={prevPlace.imageSrc}
                        alt={prevPlace.imageAlt}
                        fallbackLabel={prevPlace.name}
                        className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-r from-[#1a3448]/86 via-[#1e3a50]/48 to-[#1e3a50]/20"
                      />
                      <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-7">
                        <span className="inline-flex items-center gap-2 text-xs text-warm-white/80">
                          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                          Previous
                        </span>
                        <div>
                          <p className="text-[11px] tracking-[0.05em] text-warm-white/75">
                            {prevPlace.districtName}
                          </p>
                          <p className="mt-0.5 font-display text-2xl font-normal text-warm-white group-hover:text-earth-beige transition-colors md:text-3xl">
                            {prevPlace.name}
                          </p>
                        </div>
                      </div>
                    </FolkArtTileFrame>
                  </button>
                )}

                {nextPlace && (
                  <button
                    type="button"
                    onClick={() => onNavigate(`/destinations/${nextPlace.slug}`)}
                    className="group block w-full text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua rounded-3xl md:col-start-2"
                  >
                    <FolkArtTileFrame style="kohvar" aspectClass="aspect-[16/8]">
                      <EditorialImage
                        src={getRealPlacePhoto(nextPlace.slug, nextPlace.imageSrc)}
                        fallbackSrc={nextPlace.imageSrc}
                        alt={nextPlace.imageAlt}
                        fallbackLabel={nextPlace.name}
                        className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-l from-[#1a3448]/86 via-[#1e3a50]/48 to-[#1e3a50]/20"
                      />
                      <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-7">
                        <span className="ml-auto inline-flex items-center gap-2 text-xs text-warm-white/80">
                          Next
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-[11px] tracking-[0.05em] text-warm-white/75">
                            {nextPlace.districtName}
                          </p>
                          <p className="mt-0.5 font-display text-2xl font-normal text-warm-white group-hover:text-earth-beige transition-colors md:text-3xl">
                            {nextPlace.name}
                          </p>
                        </div>
                      </div>
                    </FolkArtTileFrame>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Related Nearby & Same-Theme Frameless Gallery */}
          {related.length > 0 && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] text-aqua">
                    Nearby &amp; Related
                  </p>
                  <h2 className="mt-1.5 font-display text-3xl font-normal tracking-[-0.02em] text-warm-white">
                    More to Discover
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/destinations')}
                  className="inline-flex items-center gap-1.5 border-b border-white/25 pb-0.5 text-xs font-medium text-warm-white/85 transition-colors hover:border-aqua hover:text-aqua cursor-pointer whitespace-nowrap"
                >
                  All places
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-3">
                {related.map((item, idx) => {
                  const relDossier = getPlaceDossier(item);
                  const relTheme = getPlaceThemeConfig(relDossier.theme);
                  return (
                    <article key={item.slug} className="group flex flex-col">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/destinations/${item.slug}`)}
                        className="flex flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua rounded-2xl"
                      >
                        <FolkArtTileFrame style={getFolkStyleForIndex(idx)} aspectClass="aspect-[4/3]">
                          <EditorialImage
                            src={getRealPlacePhoto(item.slug, item.imageSrc)}
                            fallbackSrc={item.imageSrc}
                            alt={item.imageAlt}
                            fallbackLabel={item.name}
                            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                          />
                        </FolkArtTileFrame>

                        <p className="mt-3.5 flex flex-wrap items-center gap-1.5 text-[11px] tracking-[0.04em] text-muted">
                          <span style={{ color: relTheme.accentSoftHex }}>{item.districtName}</span>
                          <span aria-hidden="true" className="opacity-40">·</span>
                          <span>{relDossier.era}</span>
                        </p>

                        <div className="mt-1 flex w-full items-baseline justify-between gap-3">
                          <h3 className="font-display text-xl font-normal text-warm-white transition-colors group-hover:text-earth-beige">
                            {item.name}
                          </h3>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-muted/60 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-aqua"
                            aria-hidden="true"
                          />
                        </div>

                        <p className="mt-1.5 text-sm leading-relaxed text-muted/90 line-clamp-2">
                          {relDossier.tagline}
                        </p>
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
          <FolkChapterDivider />
        </section>
      </div>

      {/* Full-screen Photo Lightbox */}
      {lightboxIndex !== null && gallery[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={gallery[lightboxIndex].caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#183044]/82 p-4 backdrop-blur-2xl sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo viewer"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/24 bg-white/10 text-warm-white hover:bg-white/20 transition-colors cursor-pointer sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + gallery.length) % gallery.length);
                }}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/24 bg-white/10 text-warm-white hover:bg-white/20 transition-colors cursor-pointer sm:left-6"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % gallery.length);
                }}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/24 bg-white/10 text-warm-white hover:bg-white/20 transition-colors cursor-pointer sm:right-6"
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}

          <figure
            className="flex max-h-[88vh] max-w-5xl flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={gallery[lightboxIndex].src}
              alt={gallery[lightboxIndex].alt}
              className="max-h-[76vh] w-auto max-w-full rounded-2xl border border-white/16 object-contain shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
            />
            <figcaption className="flex items-center gap-3 text-center text-sm text-warm-white/90">
              <span>{gallery[lightboxIndex].caption}</span>
              <span aria-hidden="true" className="text-muted/60">·</span>
              <span className="text-xs text-muted tabular-nums">
                {lightboxIndex + 1} / {gallery.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </article>
  );
}
