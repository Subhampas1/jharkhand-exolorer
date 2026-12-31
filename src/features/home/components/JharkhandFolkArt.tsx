import { useId } from 'react';

export type FolkArtStyle = 'sohrai' | 'kohvar' | 'paitkar';

interface FolkPaintingFrameProps {
  style: FolkArtStyle;
  /** Scroll-linked reveal progress from 0 (hidden in clouds) to 1 (fully painted & unveiled) */
  progress: number;
  accentHex: string;
  children: React.ReactNode;
}

/**
 * Hand-crafted Jharkhand traditional painting frames inspired by:
 * - Sohrai (Hazaribagh/Giridih harvest murals: diamond vine, ochre & chalk stippling)
 * - Kohvar (ceremonial combed arches: scalloped lotus dome, bamboo leaf symmetry)
 * - Paitkar (Amadubi scroll art: flowing double wave scroll, sun-disc corners)
 *
 * Uses scroll-linked SVG stroke-dashoffset drawing + organic clipPath unveiling
 * so each destination feels painted live through parting valley clouds.
 */
export function FolkPaintingFrame({
  style,
  progress,
  accentHex,
  children,
}: FolkPaintingFrameProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `folk-clip-${uid}`;
  const maskId = `folk-brush-${uid}`;
  const cloudFilterId = `folk-cloud-${uid}`;

  // Brush stroke draws slightly ahead of the photo reveal
  const strokeDraw = Math.min(1, progress * 1.18);
  const dashOffset = (1 - strokeDraw) * 1650;
  // Photo gently expands from the painted center
  const innerReveal = Math.max(0.02, Math.min(1, (progress - 0.06) / 0.88));
  // Cloud banks part sideways smoothly as progress rises from 0 → 1
  const cloudPart = Math.min(1, Math.max(0, (progress - 0.04) / 0.92));
  const leftCloudTx = -cloudPart * 112;
  const rightCloudTx = cloudPart * 112;
  const cloudOpacity = Math.max(0, 1 - Math.pow(cloudPart, 1.35));

  // Choose authentic organic mural silhouette path (viewBox 0 0 600 440)
  const clipPathD =
    style === 'kohvar'
      ? // Ceremonial scalloped lotus arch (Kohvar courtyard shrine silhouette)
        'M300,26 C400,26 488,68 534,132 C558,166 566,208 566,262 L566,374 C566,400 544,414 512,414 L88,414 C56,414 34,400 34,374 L34,262 C34,208 42,166 66,132 C112,68 200,26 300,26 Z'
      : style === 'sohrai'
        ? // Sohrai scalloped hand-plastered mural medallion
          'M72,38 Q186,18 300,28 Q414,18 528,38 Q568,54 570,118 Q582,220 570,322 Q568,386 528,402 Q414,422 300,412 Q186,422 72,402 Q32,386 30,322 Q18,220 30,118 Q32,54 72,38 Z'
        : // Paitkar scroll painting with gentle curved banner shoulders
          'M48,54 Q174,30 300,42 Q426,30 552,54 L568,108 Q554,220 568,332 L552,386 Q426,410 300,398 Q174,410 48,386 L32,332 Q46,220 32,108 Z';

  // Decorative outer painted double border
  const outerBorderD =
    style === 'kohvar'
      ? 'M300,12 C408,12 502,58 550,126 C574,162 582,206 582,262 L582,382 C582,412 556,426 518,426 L82,426 C44,426 18,412 18,382 L18,262 C18,206 26,162 50,126 C98,58 192,12 300,12 Z'
      : style === 'sohrai'
        ? 'M64,26 Q182,4 300,16 Q418,4 536,26 Q580,44 584,116 Q594,220 584,324 Q580,396 536,414 Q418,436 300,424 Q182,436 64,414 Q20,396 16,324 Q6,220 16,116 Q20,44 64,26 Z'
        : 'M36,40 Q168,14 300,28 Q432,14 564,40 L584,104 Q568,220 584,336 L564,400 Q432,426 300,412 Q168,426 36,400 L16,336 Q32,220 16,104 Z';

  // Ochre terracotta + chalk white (classic Sohrai / Kohvar mineral pigment palette)
  const chalkStroke = 'rgba(248, 242, 228, 0.88)';
  const ochreStroke = '#e8b67a';
  const terracottaStroke = '#d4825b';

  return (
    <div className="relative w-full aspect-[600/440]">
      {/* Shared SVG defs: hand-painted organic brush clipPath & wispy cloud blur filter */}
      <svg
        viewBox="0 0 600 440"
        className="pointer-events-none absolute h-0 w-0 overflow-hidden"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path
              d={clipPathD}
              transform="scale(0.0016667, 0.0022727)"
            />
          </clipPath>
          <filter id={cloudFilterId} x="-30%" y="-30%" width="160%" height="160%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015 0.025"
              numOctaves="3"
              seed={style === 'sohrai' ? 5 : style === 'kohvar' ? 11 : 19}
              result="turb"
            />
            <feDisplacementMap in="SourceGraphic" in2="turb" scale="28" />
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <radialGradient id={maskId} cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.96)" />
            <stop offset="68%" stopColor="rgba(218,232,244,0.78)" />
            <stop offset="100%" stopColor="rgba(160,192,216,0)" />
          </radialGradient>
        </defs>
      </svg>

      {/* Painted photo aperture (clipped to authentic folk mural silhouette — ZERO rectangular box) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          clipPath: `url(#${clipId})`,
          WebkitClipPath: `url(#${clipId})`,
          opacity: 0.14 + 0.86 * innerReveal,
          transform: `scale(${0.92 + 0.08 * innerReveal})`,
          transition: 'opacity 120ms linear',
          willChange: 'transform, opacity',
        }}
      >
        {children}

        {/* Subtle warm mineral-pigment wash dissolving as cloud clears */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at center, transparent 42%, ${accentHex}26 100%)`,
            opacity: 0.45 * (1 - innerReveal) + 0.18,
          }}
        />
      </div>

      {/* Parting Luminous Cloud Curtains (literally unveil the painting from mist as you scroll) */}
      <svg
        viewBox="0 0 600 440"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
        style={{
          opacity: cloudOpacity,
          willChange: 'opacity',
        }}
      >
        {/* Left drifting cloud bank */}
        <g
          filter={`url(#${cloudFilterId})`}
          style={{
            transform: `translate3d(${leftCloudTx}%, 0, 0)`,
            willChange: 'transform',
          }}
        >
          <ellipse cx="195" cy="190" rx="185" ry="125" fill="rgba(222, 234, 244, 0.92)" />
          <ellipse cx="135" cy="285" rx="170" ry="110" fill="rgba(182, 208, 228, 0.86)" />
          <ellipse cx="255" cy="240" rx="150" ry="95" fill="rgba(248, 242, 230, 0.72)" />
        </g>

        {/* Right drifting cloud bank */}
        <g
          filter={`url(#${cloudFilterId})`}
          style={{
            transform: `translate3d(${rightCloudTx}%, 0, 0)`,
            willChange: 'transform',
          }}
        >
          <ellipse cx="405" cy="200" rx="185" ry="128" fill="rgba(222, 234, 244, 0.92)" />
          <ellipse cx="465" cy="290" rx="170" ry="112" fill="rgba(176, 204, 226, 0.86)" />
          <ellipse cx="345" cy="150" rx="145" ry="90" fill="rgba(248, 242, 230, 0.68)" />
        </g>
      </svg>

      {/* Hand-painted animated Sohrai / Kohvar / Paitkar folk-art border & motifs */}
      <svg
        viewBox="0 0 600 440"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        {/* Outer ochre mineral line drawing itself smoothly around the mural */}
        <path
          d={outerBorderD}
          fill="none"
          stroke={ochreStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1650"
          strokeDashoffset={dashOffset}
          opacity={0.78}
        />

        {/* Inner chalk-white painted outline */}
        <path
          d={clipPathD}
          fill="none"
          stroke={chalkStroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1600"
          strokeDashoffset={Math.max(0, dashOffset * 0.92)}
          opacity={0.92}
        />

        {/* Dotted stipple contour echoing Sohrai rice-paste dots */}
        <path
          d={outerBorderD}
          fill="none"
          stroke={chalkStroke}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeDasharray="1 18"
          opacity={strokeDraw * 0.55}
        />

        {/* Authentic crown crest motif centered above the mural */}
        <g
          transform="translate(300, 18)"
          style={{
            opacity: Math.min(1, progress * 1.4),
            transformOrigin: 'center',
          }}
        >
          {style === 'kohvar' && (
            <>
              {/* Kohvar sacred lotus & twin curved bamboo leaves */}
              <path
                d="M0,-24 C-10,-8 -10,4 0,10 C10,4 10,-8 0,-24 Z"
                fill={terracottaStroke}
                fillOpacity="0.72"
                stroke={chalkStroke}
                strokeWidth="1.5"
              />
              <path
                d="M-4,4 C-18,-10 -34,-12 -46,-2 C-30,6 -16,10 -4,4 Z"
                fill={ochreStroke}
                fillOpacity="0.6"
                stroke={chalkStroke}
                strokeWidth="1.3"
              />
              <path
                d="M4,4 C18,-10 34,-12 46,-2 C30,6 16,10 4,4 Z"
                fill={ochreStroke}
                fillOpacity="0.6"
                stroke={chalkStroke}
                strokeWidth="1.3"
              />
              <circle cx="0" cy="-6" r="2.8" fill="#fff8ea" />
              <circle cx="-56" cy="2" r="2.2" fill={chalkStroke} opacity="0.8" />
              <circle cx="56" cy="2" r="2.2" fill={chalkStroke} opacity="0.8" />
            </>
          )}

          {style === 'sohrai' && (
            <>
              {/* Sohrai harvest sun-diamond & flanking folk fronds */}
              <polygon
                points="0,-16 12,-2 0,12 -12,-2"
                fill={terracottaStroke}
                fillOpacity="0.78"
                stroke={chalkStroke}
                strokeWidth="1.5"
              />
              <circle cx="0" cy="-2" r="3.2" fill="#fff8ea" />
              <path
                d="M-18,-2 L-56,-2 M-28,-9 L-36,-2 L-28,5 M-42,-8 L-49,-2 L-42,4"
                fill="none"
                stroke={chalkStroke}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18,-2 L56,-2 M28,-9 L36,-2 L28,5 M42,-8 L49,-2 L42,4"
                fill="none"
                stroke={chalkStroke}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          )}

          {style === 'paitkar' && (
            <>
              {/* Paitkar scroll sun-disc & twin undulating wave scrolls */}
              <circle cx="0" cy="4" r="10" fill={ochreStroke} fillOpacity="0.72" stroke={chalkStroke} strokeWidth="1.5" />
              <circle cx="0" cy="4" r="3.4" fill="#fff8ea" />
              <path
                d="M-16,4 Q-30,-8 -44,4 Q-58,14 -72,2"
                fill="none"
                stroke={chalkStroke}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M16,4 Q30,-8 44,4 Q58,14 72,2"
                fill="none"
                stroke={chalkStroke}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </>
          )}
        </g>

        {/* Bottom tribal comb-tooth & diamond seal */}
        <g transform="translate(300, 424)" opacity={Math.min(1, progress * 1.25)}>
          <path
            d="M-64,0 L-16,0 M16,0 L64,0"
            stroke={ochreStroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <polygon
            points="0,-7 8,0 0,7 -8,0"
            fill={chalkStroke}
            fillOpacity="0.88"
          />
          <circle cx="-26" cy="0" r="2.2" fill={chalkStroke} />
          <circle cx="26" cy="0" r="2.2" fill={chalkStroke} />
          <circle cx="-44" cy="0" r="1.6" fill={terracottaStroke} />
          <circle cx="44" cy="0" r="1.6" fill={terracottaStroke} />
        </g>

        {/* Side vertical painted bird/leaf flourishes */}
        <g opacity={Math.max(0, (progress - 0.18) * 1.15)}>
          {/* Left vertical chevron accent */}
          <path
            d="M8,180 L0,192 L8,204 L0,216 L8,228 L0,240 L8,252"
            fill="none"
            stroke={chalkStroke}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.7"
          />
          {/* Right vertical chevron accent */}
          <path
            d="M592,180 L600,192 L592,204 L600,216 L592,228 L600,240 L592,252"
            fill="none"
            stroke={chalkStroke}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.7"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * Delicate floating Sohrai divider motif separating storytelling chapters
 * without drawing any harsh horizontal line or box border.
 */
export function FolkChapterDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex items-center justify-center gap-4 py-4 opacity-55"
    >
      <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#f3e6cf]/65" />
      <svg viewBox="0 0 88 22" className="h-5 w-20 text-[#f3e6cf]" fill="none">
        <path
          d="M2,11 Q16,2 28,11 Q16,20 2,11 Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="rgba(232,182,122,0.28)"
        />
        <polygon
          points="44,3 52,11 44,19 36,11"
          stroke="#e8b67a"
          strokeWidth="1.3"
          fill="rgba(212,130,91,0.42)"
        />
        <circle cx="44" cy="11" r="2" fill="#fff8ea" />
        <path
          d="M86,11 Q72,2 60,11 Q72,20 86,11 Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="rgba(232,182,122,0.28)"
        />
      </svg>
      <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#f3e6cf]/65" />
    </div>
  );
}

const FOLK_STYLE_CYCLE: readonly FolkArtStyle[] = ['kohvar', 'sohrai', 'paitkar'];

export function getFolkStyleForIndex(index: number): FolkArtStyle {
  return FOLK_STYLE_CYCLE[index % FOLK_STYLE_CYCLE.length];
}

interface FolkArtTileFrameProps {
  style: FolkArtStyle;
  aspectClass?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Lightweight Jharkhand traditional painting frame (Sohrai / Kohvar / Paitkar)
 * for directory grids, district cards, and visual archives — replaces boxy
 * rectangular cards with painted organic silhouettes and translucent mist glow.
 */
export function FolkArtTileFrame({
  style,
  aspectClass = 'aspect-[4/3]',
  className,
  children,
}: FolkArtTileFrameProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `tile-folk-${uid}`;

  const clipD =
    style === 'kohvar'
      ? 'M300,18 C406,18 494,58 540,122 C564,156 572,198 572,254 L572,380 C572,406 550,420 518,420 L82,420 C50,420 28,406 28,380 L28,254 C28,198 36,156 60,122 C106,58 194,18 300,18 Z'
      : style === 'sohrai'
        ? 'M64,30 Q182,12 300,22 Q418,12 536,30 Q574,48 576,118 Q588,220 576,322 Q574,392 536,410 Q418,428 300,418 Q182,428 64,410 Q26,392 24,322 Q12,220 24,118 Q26,48 64,30 Z'
        : 'M40,42 Q170,20 300,32 Q430,20 560,42 L576,108 Q562,220 576,332 L560,398 Q430,420 300,408 Q170,420 40,398 L24,332 Q38,220 24,108 Z';

  return (
    <div className={`relative w-full ${aspectClass} ${className ?? ''}`}>
      <svg
        viewBox="0 0 600 440"
        className="pointer-events-none absolute h-0 w-0 overflow-hidden"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={clipD} transform="scale(0.0016667, 0.0022727)" />
          </clipPath>
        </defs>
      </svg>

      {/* Painted photo aperture */}
      <div
        className="absolute inset-0 overflow-hidden bg-[#1b3549]/60"
        style={{
          clipPath: `url(#${clipId})`,
          WebkitClipPath: `url(#${clipId})`,
        }}
      >
        {children}
      </div>

      {/* Delicate chalk-white & ochre painted outline */}
      <svg
        viewBox="0 0 600 440"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible transition-opacity duration-500"
        aria-hidden="true"
      >
        <path
          d={clipD}
          fill="none"
          stroke="rgba(248, 240, 224, 0.56)"
          strokeWidth="2.4"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />
        <path
          d={clipD}
          fill="none"
          stroke="rgba(232, 182, 122, 0.42)"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
          strokeDasharray="2 10"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

