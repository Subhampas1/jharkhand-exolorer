import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  PARASNATH_HERO_PHOTO,
  getCloudMood,
  type CloudMoodId,
} from '../parasnath/parasnathTypes';

const ParasnathCloudCanvas = lazy(() => import('./ParasnathCloudCanvas'));

interface HeroSectionProps {
  moodId: CloudMoodId;
}

/** Both the cloud-sculpted Parasnath title and tagline cycle across major Indian languages */
const LOCALES: ReadonlyArray<{
  lang: string;
  title: string;
  tagline: string;
  titleFont: string;
  taglineFont?: string;
  isEnglish?: boolean;
}> = [
  {
    lang: 'English',
    title: 'Parasnath',
    tagline: 'The highest peak of Jharkhand',
    titleFont: '"Cormorant Garamond", "Fraunces", Georgia, serif',
    isEnglish: true,
  },
  {
    lang: 'हिन्दी',
    title: 'पारसनाथ',
    tagline: 'झारखंड की सबसे ऊँची चोटी',
    titleFont: '"Noto Sans Devanagari", sans-serif',
    taglineFont: '"Noto Sans Devanagari", sans-serif',
  },
  {
    lang: 'ᱥᱟᱱᱛᱟᱲᱤ',
    title: 'ᱯᱟᱨᱚᱥᱱᱟᱛᱷ',
    tagline: 'ᱡᱷᱟᱨᱠᱷᱚᱸᱰ ᱨᱮᱱᱟᱜ ᱡᱚᱛᱚ ᱠᱷᱚᱱ ᱩᱥᱩᱞ ᱪᱚᱴ',
    titleFont: '"Noto Sans Ol Chiki", sans-serif',
    taglineFont: '"Noto Sans Ol Chiki", sans-serif',
  },
  {
    lang: 'বাংলা',
    title: 'পারসনাথ',
    tagline: 'ঝাড়খণ্ডের সর্বোচ্চ শৃঙ্গ',
    titleFont: '"Noto Sans Bengali", sans-serif',
    taglineFont: '"Noto Sans Bengali", sans-serif',
  },
  {
    lang: 'ଓଡ଼ିଆ',
    title: 'ପାରସନାଥ',
    tagline: 'ଝାଡ଼ଖଣ୍ଡର ସର୍ବୋଚ୍ଚ ଶିଖର',
    titleFont: '"Noto Sans Oriya", sans-serif',
    taglineFont: '"Noto Sans Oriya", sans-serif',
  },
  {
    lang: 'मराठी',
    title: 'पारसनाथ',
    tagline: 'झारखंडचे सर्वात उंच शिखर',
    titleFont: '"Noto Sans Devanagari", sans-serif',
    taglineFont: '"Noto Sans Devanagari", sans-serif',
  },
  {
    lang: 'ગુજરાતી',
    title: 'પારસનાથ',
    tagline: 'ઝારખંડનું સૌથી ઊંચું શિખર',
    titleFont: '"Noto Sans Gujarati", sans-serif',
    taglineFont: '"Noto Sans Gujarati", sans-serif',
  },
  {
    lang: 'தமிழ்',
    title: 'பாரஸ்நாத்',
    tagline: 'ஜார்க்கண்டின் உயர்ந்த சிகரம்',
    titleFont: '"Noto Sans Tamil", sans-serif',
    taglineFont: '"Noto Sans Tamil", sans-serif',
  },
  {
    lang: 'తెలుగు',
    title: 'పారస్నాథ్',
    tagline: 'జార్ఖండ్ యొక్క ఎత్తైన శిఖరం',
    titleFont: '"Noto Sans Telugu", sans-serif',
    taglineFont: '"Noto Sans Telugu", sans-serif',
  },
  {
    lang: 'ಕನ್ನಡ',
    title: 'ಪಾರಸ್ನಾಥ್',
    tagline: 'ಜಾರ್ಖಂಡ್‌ನ ಅತ್ಯುನ್ನਤ ಶಿಖರ',
    titleFont: '"Noto Sans Kannada", sans-serif',
    taglineFont: '"Noto Sans Kannada", sans-serif',
  },
  {
    lang: 'മലയാളം',
    title: 'പാരസ്നാഥ്',
    tagline: 'ജാർഖണ്ഡിലെ ഏറ്റവും ഉയർന്ന കൊടുമുടി',
    titleFont: '"Noto Sans Malayalam", sans-serif',
    taglineFont: '"Noto Sans Malayalam", sans-serif',
  },
  {
    lang: 'ਪੰਜਾਬੀ',
    title: 'ਪਾਰਸਨਾਥ',
    tagline: 'ਝਾਰਖੰਡ ਦੀ ਸਭ ਤੋਂ ਉੱਚੀ ਚੋਟੀ',
    titleFont: '"Noto Sans Gurmukhi", sans-serif',
    taglineFont: '"Noto Sans Gurmukhi", sans-serif',
  },
];

export function HeroSection({ moodId }: HeroSectionProps) {
  const mood = getCloudMood(moodId);
  const [localeIndex, setLocaleIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [photoReady, setPhotoReady] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Sync hero photo, clouds, and title together once the hero image is loaded & decoded
  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    let cancelled = false;

    const markReady = () => {
      if (!cancelled) setPhotoReady(true);
    };

    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().then(markReady, markReady);
      } else {
        markReady();
      }
    }

    // Safety fallback so a slow/blocked image never leaves the hero hidden indefinitely
    const fallbackTimer = window.setTimeout(markReady, 4500);
    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  const handleHeroImageLoad = () => {
    const img = imgRef.current;
    if (img && typeof img.decode === 'function') {
      img.decode().then(
        () => setPhotoReady(true),
        () => setPhotoReady(true),
      );
    } else {
      setPhotoReady(true);
    }
  };

  useEffect(() => {
    if (!photoReady) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let swapTimer = 0;
    const interval = window.setInterval(() => {
      setVisible(false);
      swapTimer = window.setTimeout(() => {
        setLocaleIndex((prev) => (prev + 1) % LOCALES.length);
        setVisible(true);
      }, 1150);
    }, 7500);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(swapTimer);
    };
  }, [photoReady]);

  const current = LOCALES[localeIndex];

  return (
    <section
      id="home"
      aria-label="Parasnath Hill aerial cloud view"
      className="relative isolate flex h-screen min-h-[680px] w-full flex-col justify-end overflow-hidden bg-[linear-gradient(180deg,#2d4e68_0%,#244259_55%,#1f3b52_100%)]"
    >
      {/* Inline SVG vapor displacement filter giving lettering organic cloud-formed edges & halo */}
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
        <defs>
          <filter id="parasnath-cloud-vapor" x="-20%" y="-25%" width="140%" height="150%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.018 0.036"
              numOctaves="4"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="3.2"
              xChannelSelector="R"
              yChannelSelector="G"
              result="wisped"
            />
            <feGaussianBlur in="wisped" stdDeviation="2.6" result="softGlow" />
            <feColorMatrix
              in="softGlow"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.55 0"
              result="halo"
            />
            <feMerge>
              <feMergeNode in="halo" />
              <feMergeNode in="wisped" />
            </feMerge>
          </filter>

          <filter id="parasnath-cloud-bloom" x="-30%" y="-40%" width="160%" height="180%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.024"
              numOctaves="3"
              seed="14"
              result="puffNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="puffNoise"
              scale="7"
              xChannelSelector="R"
              yChannelSelector="G"
              result="puffed"
            />
            <feGaussianBlur in="puffed" stdDeviation="9" />
          </filter>
        </defs>
      </svg>

      {/* Layer 0: Base stationary high-res 1672x941 Parasnath Hill sunrise photo */}
      <img
        ref={imgRef}
        src={PARASNATH_HERO_PHOTO}
        alt="Golden sunrise aerial view of Parasnath Hill (Sammed Shikharji) with the white marble temple spire, winding stone stairway, glowing sun on the left, and flowing valley mist"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        onLoad={handleHeroImageLoad}
        onError={() => setPhotoReady(true)}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center select-none transition-all duration-700 ease-out"
        style={{
          opacity: photoReady ? 1 : 0,
          transform: photoReady ? 'scale(1)' : 'scale(1.025)',
        }}
      />

      {/* Layer 1: Subtle lighting mode tint (Natural Dawn keeps the photo 100% pure) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] transition-all duration-700"
        style={{
          backgroundColor: mood.photoOverlayCss,
          opacity: photoReady ? 1 : 0,
        }}
      />

      {/* Layer 2: Cloud-sculpted Parasnath title + tagline floating just above the temple spire */}
      <div
        aria-hidden="false"
        className="pointer-events-none absolute inset-x-0 bottom-[71.2%] sm:bottom-[71.8%] md:bottom-[72.2%] z-[3] flex flex-col items-center px-4 text-center select-none transition-opacity ease-in-out"
        style={{
          opacity: photoReady && visible ? 1 : 0,
          transitionDuration: photoReady ? '900ms' : '700ms',
        }}
      >
        <p
          className="mb-1.5 sm:mb-2 text-[10px] sm:text-[11px] md:text-xs font-medium tracking-[0.22em] text-white/90 [text-shadow:0_2px_18px_rgba(9,16,19,0.58)]"
          style={{
            fontFamily: current.taglineFont,
            textTransform: current.isEnglish ? 'uppercase' : 'none',
          }}
        >
          {current.tagline}
        </p>

        {/* Layered soft cloud-vapor echo + sunlit sculpted letterforms */}
        <div className="relative inline-block">
          {/* Diffused volumetric mist halo shaped around the exact word */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 block select-none leading-[0.98]"
            style={{
              fontFamily: current.titleFont,
              fontStyle: current.isEnglish ? 'italic' : 'normal',
              fontWeight: current.isEnglish ? 600 : 700,
              fontSize: current.isEnglish
                ? 'clamp(3.2rem, 8.6vw, 7.6rem)'
                : 'clamp(2.75rem, 7.5vw, 6.6rem)',
              letterSpacing: current.isEnglish ? '0.06em' : '0.02em',
              color: 'rgba(255, 249, 238, 0.62)',
              filter: 'url(#parasnath-cloud-bloom)',
              paddingInline: '0.18em',
              paddingBottom: '0.08em',
            }}
          >
            {current.title}
          </span>

          {/* Crisp sunlit vapor-formed lettering dissolving softly into the mist below */}
          <h1
            className="relative m-0 leading-[0.98] bg-clip-text text-transparent"
            style={{
              fontFamily: current.titleFont,
              fontStyle: current.isEnglish ? 'italic' : 'normal',
              fontWeight: current.isEnglish ? 600 : 700,
              fontSize: current.isEnglish
                ? 'clamp(3.2rem, 8.6vw, 7.6rem)'
                : 'clamp(2.75rem, 7.5vw, 6.6rem)',
              letterSpacing: current.isEnglish ? '0.06em' : '0.02em',
              backgroundImage:
                'linear-gradient(178deg, rgba(255, 254, 250, 0.98) 0%, rgba(253, 242, 224, 0.92) 40%, rgba(226, 236, 245, 0.72) 76%, rgba(255, 255, 255, 0.34) 100%)',
              filter: 'url(#parasnath-cloud-vapor) drop-shadow(0 8px 26px rgba(10, 18, 26, 0.32))',
              paddingInline: '0.18em',
              paddingBottom: '0.08em',
            }}
          >
            {current.title}
          </h1>
        </div>
      </div>

      {/* Layer 3: Slow breathing 3D volumetric clouds drifting across valleys and temple */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] transition-opacity duration-700 ease-out"
        style={{ opacity: photoReady ? 1 : 0 }}
      >
        <Suspense fallback={null}>
          <ParasnathCloudCanvas moodId={moodId} />
        </Suspense>
      </div>
    </section>
  );
}
