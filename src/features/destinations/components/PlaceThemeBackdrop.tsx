import { PLACE_THEMES, type PlaceThemeId } from '../placeThemes';

interface PlaceThemeBackdropProps {
  themeId: PlaceThemeId;
}

const PARTICLE_SEEDS = [
  { left: '12%', bottom: '18%', delay: '0s', duration: '7.4s', size: 3 },
  { left: '24%', bottom: '12%', delay: '1.8s', duration: '8.8s', size: 2.5 },
  { left: '38%', bottom: '22%', delay: '0.9s', duration: '6.9s', size: 3.5 },
  { left: '54%', bottom: '14%', delay: '2.6s', duration: '8.2s', size: 2.5 },
  { left: '68%', bottom: '26%', delay: '1.2s', duration: '7.8s', size: 3 },
  { left: '81%', bottom: '16%', delay: '3.1s', duration: '9.2s', size: 2.5 },
  { left: '90%', bottom: '24%', delay: '0.4s', duration: '7.1s', size: 2 },
  { left: '46%', bottom: '32%', delay: '4.1s', duration: '8.6s', size: 2 },
  { left: '18%', bottom: '40%', delay: '2.2s', duration: '9.4s', size: 2.5 },
  { left: '74%', bottom: '38%', delay: '1.5s', duration: '8.0s', size: 3 },
] as const;

/**
 * Pure GPU-compositor atmospheric hero effect tailored to each place's
 * historical and natural theme (cascading mist, sunrise shafts, lake ripples,
 * forest sunbeams & fireflies, sacred diya embers & incense, archival dust,
 * citadel torchlight, or prehistoric ochre glow).
 */
export function PlaceThemeBackdrop({ themeId }: PlaceThemeBackdropProps) {
  const theme = PLACE_THEMES[themeId];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
    >
      {/* Theme atmospheric colour wash */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{ background: theme.heroGlowCss }}
      />

      {/* WATERFALL: vertical falling mist ribbons + upward spray */}
      {themeId === 'waterfall' && (
        <>
          <div
            className="theme-waterfall-ribbon absolute left-[18%] top-0 h-[85%] w-40 rounded-full blur-3xl"
            style={{
              background:
                'linear-gradient(180deg, rgba(196, 240, 248, 0.28) 0%, rgba(128, 210, 224, 0.14) 55%, transparent 100%)',
            }}
          />
          <div
            className="theme-waterfall-ribbon absolute left-[34%] top-0 h-[92%] w-52 rounded-full blur-3xl"
            style={{
              animationDelay: '3.2s',
              background:
                'linear-gradient(180deg, rgba(220, 248, 252, 0.24) 0%, rgba(114, 198, 214, 0.12) 60%, transparent 100%)',
            }}
          />
          <div
            className="theme-spray-mote absolute bottom-8 left-[22%] h-52 w-[26rem] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(212, 244, 248, 0.34), transparent 72%)',
            }}
          />
          <div
            className="theme-spray-mote absolute bottom-10 left-[44%] h-44 w-[22rem] rounded-full blur-3xl"
            style={{
              animationDelay: '3.6s',
              background:
                'radial-gradient(ellipse at center, rgba(164, 228, 232, 0.26), transparent 72%)',
            }}
          />
        </>
      )}

      {/* HILL / RIDGE: dawn sun shafts + rolling alpine ridge mist */}
      {themeId === 'hill' && (
        <>
          <div
            className="theme-canopy-ray absolute -top-24 left-[8%] h-[135%] w-56 blur-2xl"
            style={{
              background:
                'linear-gradient(180deg, rgba(252, 214, 148, 0.24) 0%, rgba(232, 190, 130, 0.06) 65%, transparent 100%)',
            }}
          />
          <div
            className="ambient-dawn-glow absolute -left-24 top-12 h-[34rem] w-[34rem] rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(244, 202, 132, 0.22), transparent 68%)',
            }}
          />
          <div
            className="ambient-ridge-mist absolute inset-x-[-12%] bottom-16 h-56 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(214, 228, 240, 0.22), transparent 72%)',
            }}
          />
        </>
      )}

      {/* LAKE / RESERVOIR: horizontal blue-hour shimmer & low skimming mist */}
      {themeId === 'lake' && (
        <>
          <div
            className="theme-lake-shimmer absolute bottom-[22%] left-[8%] h-10 w-[56%] rounded-full blur-2xl"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(176, 220, 246, 0.28), rgba(244, 206, 148, 0.2), transparent)',
            }}
          />
          <div
            className="theme-lake-shimmer absolute bottom-[12%] right-[6%] h-14 w-[62%] rounded-full blur-2xl"
            style={{
              animationDelay: '4.4s',
              background:
                'linear-gradient(90deg, transparent, rgba(138, 198, 232, 0.26), rgba(232, 190, 130, 0.16), transparent)',
            }}
          />
          <div
            className="ambient-mist-veil absolute inset-x-[-8%] bottom-12 h-40 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(214, 232, 246, 0.18), transparent 70%)',
            }}
          />
        </>
      )}

      {/* WILDLIFE / FOREST: slanted golden canopy sunbeams + fireflies */}
      {themeId === 'wildlife' && (
        <>
          <div
            className="theme-canopy-ray absolute -top-28 left-[18%] h-[140%] w-36 blur-xl"
            style={{
              background:
                'linear-gradient(180deg, rgba(244, 222, 152, 0.24) 0%, rgba(164, 212, 156, 0.08) 65%, transparent 100%)',
            }}
          />
          <div
            className="theme-canopy-ray absolute -top-28 left-[40%] h-[140%] w-48 blur-2xl"
            style={{
              animationDelay: '4.8s',
              background:
                'linear-gradient(180deg, rgba(248, 226, 162, 0.2) 0%, rgba(122, 190, 132, 0.06) 65%, transparent 100%)',
            }}
          />
          {PARTICLE_SEEDS.map((p, i) => (
            <span
              key={i}
              className="theme-firefly absolute rounded-full"
              style={{
                left: p.left,
                bottom: p.bottom,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDelay: p.delay,
                animationDuration: p.duration,
                backgroundColor: i % 2 === 0 ? '#f4df9a' : '#bfe2a8',
                boxShadow: '0 0 12px 2px rgba(244, 223, 154, 0.65)',
              }}
            />
          ))}
        </>
      )}

      {/* TEMPLE / PILGRIMAGE: sacred golden halo + curling incense + rising diya embers */}
      {themeId === 'temple' && (
        <>
          <div
            className="theme-halo-breath absolute right-[16%] top-[14%] h-[28rem] w-[28rem] rounded-full border border-[#f5c782]/25 blur-[1px]"
            style={{
              background:
                'radial-gradient(circle, rgba(248, 194, 108, 0.16), transparent 64%)',
            }}
          />
          <div
            className="theme-incense-curl absolute bottom-6 left-[34%] h-72 w-72 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(252, 224, 182, 0.24), transparent 72%)',
            }}
          />
          <div
            className="theme-incense-curl absolute bottom-12 right-[22%] h-64 w-64 rounded-full blur-3xl"
            style={{
              animationDelay: '5.5s',
              background:
                'radial-gradient(circle, rgba(246, 198, 128, 0.2), transparent 72%)',
            }}
          />
          {PARTICLE_SEEDS.slice(0, 8).map((p, i) => (
            <span
              key={i}
              className="theme-ember-rise absolute rounded-full"
              style={{
                left: p.left,
                bottom: p.bottom,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDelay: p.delay,
                animationDuration: p.duration,
                backgroundColor: '#f7c982',
                boxShadow: '0 0 10px 2px rgba(245, 182, 92, 0.72)',
              }}
            />
          ))}
        </>
      )}

      {/* HERITAGE / ROYAL: archival warm dusk glow + drifting golden sandstone dust */}
      {(themeId === 'heritage' || themeId === 'royal') && (
        <>
          <div
            className="ambient-dawn-glow absolute -left-24 top-8 h-[32rem] w-[32rem] rounded-full blur-3xl"
            style={{
              background:
                themeId === 'royal'
                  ? 'radial-gradient(circle, rgba(232, 174, 88, 0.24), transparent 68%)'
                  : 'radial-gradient(circle, rgba(226, 152, 96, 0.22), transparent 68%)',
            }}
          />
          <div
            className="theme-incense-curl absolute bottom-4 right-[18%] h-72 w-96 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(218, 162, 108, 0.16), transparent 72%)',
            }}
          />
          {PARTICLE_SEEDS.map((p, i) => (
            <span
              key={i}
              className="theme-ember-rise absolute rounded-full"
              style={{
                left: p.left,
                bottom: p.bottom,
                width: `${Math.max(2, p.size - 0.5)}px`,
                height: `${Math.max(2, p.size - 0.5)}px`,
                animationDelay: p.delay,
                animationDuration: `${parseFloat(p.duration) + 2}s`,
                backgroundColor: theme.accentSoftHex,
                boxShadow: `0 0 8px 1px ${theme.accentHex}`,
              }}
            />
          ))}
        </>
      )}

      {/* PREHISTORIC: warm ochre hearth radiance + mineral dust motes */}
      {themeId === 'prehistoric' && (
        <>
          <div
            className="theme-halo-breath absolute bottom-[10%] left-[24%] h-[30rem] w-[30rem] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(216, 128, 72, 0.24), transparent 66%)',
            }}
          />
          {PARTICLE_SEEDS.slice(0, 7).map((p, i) => (
            <span
              key={i}
              className="theme-firefly absolute rounded-full"
              style={{
                left: p.left,
                bottom: p.bottom,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDelay: p.delay,
                animationDuration: `${parseFloat(p.duration) + 1.8}s`,
                backgroundColor: '#e9b082',
                boxShadow: '0 0 10px 1px rgba(216, 140, 82, 0.58)',
              }}
            />
          ))}
        </>
      )}

      {/* Contrast scrim ensuring crisp WCAG AA legibility for hero title & metadata */}
      <div
        className="absolute inset-0"
        style={{ background: theme.scrimGradientCss }}
      />
    </div>
  );
}
