import { useEffect, useRef, useState } from 'react';
import {
  Disc3,
  ExternalLink,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { youtubeAudioPlayer } from '../../lib/audio/youtubeAudioPlayer';
import { cn } from '../../lib/utils';

export interface JharkhandPlaylistTrack {
  id: string;
  shortLabel: string;
  title: string;
  artist: string;
  youtubeId: string;
  externalUrl: string;
}

/** Curated 2-song Jharkhand playlist requested by the user */
export const JHARKHAND_PLAYLIST: readonly JharkhandPlaylistTrack[] = [
  {
    id: 'hai-re-hamar-sona-jharkhand',
    shortLabel: 'Sona Jharkhand',
    title: 'Hai Re Hamar Sona Jharkhand',
    artist: 'Pawan Roy & Sunny Mandal',
    youtubeId: 'tEL6vsw9V4Q',
    externalUrl: 'https://music.youtube.com/watch?v=tEL6vsw9V4Q&si=YiOE5FVWufazZ3_5&drli=1',
  },
  {
    id: 'hey-dharti-aaba',
    shortLabel: 'Hey Dharti Aaba',
    title: 'Hey Dharti Aaba',
    artist: 'Pawan Roy & Jyoti Sahu',
    youtubeId: 'vz8uK1ChIts',
    externalUrl: 'https://music.youtube.com/watch?v=vz8uK1ChIts&si=pPuU0s7xJRhmwykw&drli=1',
  },
];

interface JharkhandMusicPlayerProps {
  /** Floating interactive liquid-glass deck at the bottom of the hero */
  variant?: 'hero-bar' | 'dock-popover';
  onClose?: () => void;
}

const MUSIC_SYNC_EVENT = 'jh_playlist_music_sync';

interface MusicState {
  trackIndex: number;
  isPlaying: boolean;
  muted: boolean;
  progress: number;
  currentTime: number;
  duration: number;
  ytError: boolean;
}

const sharedState: MusicState = {
  trackIndex: 0,
  isPlaying: false,
  muted: false,
  progress: 0,
  currentTime: 0,
  duration: 0,
  ytError: false,
};

let progressTimer: number | null = null;
let ytWired = false;

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function notify() {
  window.dispatchEvent(new CustomEvent(MUSIC_SYNC_EVENT));
}

function stopProgressTick() {
  if (progressTimer !== null) {
    window.clearInterval(progressTimer);
    progressTimer = null;
  }
}

function startProgressTick() {
  if (progressTimer !== null) return;
  progressTimer = window.setInterval(() => {
    const info = youtubeAudioPlayer.getTimeInfo();
    if (info.duration > 0) {
      sharedState.currentTime = info.currentTime;
      sharedState.duration = info.duration;
      sharedState.progress = info.progress;
      notify();
    }
  }, 400);
}

function startTrackAt(index: number) {
  const nextIdx =
    ((index % JHARKHAND_PLAYLIST.length) + JHARKHAND_PLAYLIST.length) %
    JHARKHAND_PLAYLIST.length;
  const track = JHARKHAND_PLAYLIST[nextIdx];
  sharedState.trackIndex = nextIdx;
  sharedState.progress = 0;
  sharedState.currentTime = 0;
  sharedState.duration = 0;
  sharedState.ytError = false;
  sharedState.isPlaying = true;

  youtubeAudioPlayer.setMuted(sharedState.muted);
  youtubeAudioPlayer.play(track.youtubeId);
  startProgressTick();
  notify();
}

function wireYouTubeCallbacks() {
  if (ytWired || typeof window === 'undefined') return;
  ytWired = true;

  youtubeAudioPlayer.setCallbacks({
    onStateChange: (ytState) => {
      if (ytState === 'playing') {
        sharedState.isPlaying = true;
        sharedState.ytError = false;
        startProgressTick();
        notify();
      } else if (ytState === 'paused') {
        sharedState.isPlaying = false;
        notify();
      } else if (ytState === 'ended') {
        startTrackAt(sharedState.trackIndex + 1);
      }
    },
    onError: () => {
      sharedState.ytError = true;
      sharedState.isPlaying = false;
      stopProgressTick();
      notify();
    },
  });
}

export function useJharkhandMusic() {
  const [state, setState] = useState<MusicState>({ ...sharedState });

  useEffect(() => {
    wireYouTubeCallbacks();
    youtubeAudioPlayer.preload(JHARKHAND_PLAYLIST[sharedState.trackIndex].youtubeId);
    const sync = () => setState({ ...sharedState });
    window.addEventListener(MUSIC_SYNC_EVENT, sync);
    return () => window.removeEventListener(MUSIC_SYNC_EVENT, sync);
  }, []);

  const currentTrack: JharkhandPlaylistTrack = JHARKHAND_PLAYLIST[state.trackIndex];

  const togglePlay = () => {
    const track = JHARKHAND_PLAYLIST[sharedState.trackIndex];
    if (sharedState.isPlaying) {
      sharedState.isPlaying = false;
      youtubeAudioPlayer.pause();
      stopProgressTick();
      notify();
      return;
    }

    sharedState.ytError = false;
    sharedState.isPlaying = true;
    youtubeAudioPlayer.setMuted(sharedState.muted);
    youtubeAudioPlayer.play(track.youtubeId);
    startProgressTick();
    notify();
  };

  const selectTrack = (index: number) => startTrackAt(index);
  const nextTrack = () => startTrackAt(sharedState.trackIndex + 1);
  const prevTrack = () => startTrackAt(sharedState.trackIndex - 1);

  const seekToRatio = (ratio: number) => {
    const clamped = Math.max(0, Math.min(1, ratio));
    youtubeAudioPlayer.seekToRatio(clamped);
    sharedState.progress = clamped;
    if (sharedState.duration > 0) {
      sharedState.currentTime = clamped * sharedState.duration;
    }
    notify();
  };

  const toggleMute = () => {
    sharedState.muted = !sharedState.muted;
    youtubeAudioPlayer.setMuted(sharedState.muted);
    notify();
  };

  return {
    ...state,
    currentTrack,
    tracks: JHARKHAND_PLAYLIST,
    togglePlay,
    selectTrack,
    nextTrack,
    prevTrack,
    seekToRatio,
    toggleMute,
  };
}

/** Animated warm golden soundbars reflecting playback state */
function RhythmBars({ active }: { active: boolean }) {
  return (
    <span className="inline-flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
      {[0.5, 1, 0.72, 0.42].map((h, idx) => (
        <span
          key={idx}
          className={cn(
            'w-[2px] rounded-full bg-[#f0cfa0] transition-all duration-300',
            active ? 'animate-pulse' : 'opacity-45',
          )}
          style={{
            height: active ? `${Math.round(h * 14)}px` : '4px',
            animationDelay: `${idx * 150}ms`,
          }}
        />
      ))}
    </span>
  );
}

export function JharkhandMusicPlayer({
  variant = 'hero-bar',
  onClose,
}: JharkhandMusicPlayerProps) {
  const {
    currentTrack,
    tracks,
    trackIndex,
    isPlaying,
    muted,
    progress,
    currentTime,
    duration,
    ytError,
    togglePlay,
    selectTrack,
    nextTrack,
    prevTrack,
    seekToRatio,
    toggleMute,
  } = useJharkhandMusic();

  // Interactive liquid-glass pointer refraction sheen
  const deckRef = useRef<HTMLDivElement>(null);
  const [sheen, setSheen] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });
  const [scrubHover, setScrubHover] = useState<number | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = deckRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSheen({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleScrubClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    seekToRatio((e.clientX - rect.left) / rect.width);
  };

  const handleScrubMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    setScrubHover(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
  };

  if (variant === 'dock-popover') {
    return (
      <div
        role="dialog"
        aria-label="Jharkhand music player"
        className="pointer-events-auto w-[286px] rounded-[26px] border border-white/32 bg-white/[0.10] p-4 text-white backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),inset_0_-1px_0_rgba(240,207,160,0.2),0_22px_54px_rgba(8,22,36,0.42)]"
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide text-[#f0cfa0]">
            <Music2 className="h-3.5 w-3.5" aria-hidden="true" />
            Jharkhand Songs
          </span>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close music player"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/24 bg-white/8 text-white/90 hover:bg-white/18 cursor-pointer"
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate font-display text-base leading-tight text-warm-white">
              {currentTrack.title}
            </p>
            <p className="truncate text-[11px] text-white/75">{currentTrack.artist}</p>
          </div>
          <RhythmBars active={isPlaying && !muted} />
        </div>

        {ytError && (
          <a
            href={currentTrack.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2.5 flex items-center justify-between rounded-xl border border-[#f0cfa0]/40 bg-[#f0cfa0]/14 px-2.5 py-1.5 text-[11px] text-[#f0cfa0] hover:bg-[#f0cfa0]/22"
          >
            <span>Open on YouTube Music</span>
            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
        )}

        {/* Clickable seek bar */}
        <div
          onClick={handleScrubClick}
          role="slider"
          aria-label="Seek song position"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          tabIndex={0}
          className="group relative mb-1.5 h-2 w-full cursor-pointer py-0.5"
        >
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#fff3d8] to-[#f0cfa0] transition-all duration-300"
              style={{ width: `${Math.min(100, progress * 100)}%` }}
            />
          </div>
        </div>
        <div className="mb-3 flex justify-between text-[10px] font-mono text-white/65 tabular-nums">
          <span>{formatTime(currentTime)}</span>
          <span>{duration > 0 ? formatTime(duration) : '--:--'}</span>
        </div>

        <div className="mb-3 flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={prevTrack}
            aria-label="Previous song"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/26 bg-white/10 text-white hover:bg-white/22 cursor-pointer"
          >
            <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause song' : 'Play song'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f0cfa0] text-[#142838] hover:scale-105 hover:bg-[#fff1d8] shadow-[0_6px_18px_rgba(240,207,160,0.45)] transition-transform cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" fill="currentColor" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4 ml-0.5" fill="currentColor" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={nextTrack}
            aria-label="Next song"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/26 bg-white/10 text-white hover:bg-white/22 cursor-pointer"
          >
            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/22 bg-white/8 text-white/85 hover:bg-white/20 cursor-pointer"
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        <ul className="space-y-1 border-t border-white/14 pt-2.5">
          {tracks.map((t, idx) => {
            const active = idx === trackIndex;
            return (
              <li key={t.id} className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => selectTrack(idx)}
                  className={cn(
                    'flex min-w-0 flex-1 items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition-colors cursor-pointer',
                    active
                      ? 'bg-white/18 border border-[#f0cfa0]/45 text-[#f0cfa0] font-semibold'
                      : 'border border-transparent text-white/85 hover:bg-white/12 hover:text-white',
                  )}
                >
                  <span className="truncate">{t.title}</span>
                </button>
                <a
                  href={t.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${t.title} on YouTube Music`}
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/70 hover:bg-white/14 hover:text-[#f0cfa0]"
                >
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  // Hero-bottom crystalline liquid-glass interactive audio deck
  return (
    <div
      ref={deckRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setSheen((s) => ({ ...s, active: false }))}
      className="pointer-events-auto relative w-full max-w-[760px] overflow-hidden rounded-[28px] border border-white/34 bg-[linear-gradient(135deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.06)_48%,rgba(24,49,69,0.22)_100%)] px-4 py-3 text-white backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.62),inset_0_-1px_0_rgba(240,207,160,0.26),0_22px_60px_rgba(8,22,36,0.34)] transition-shadow duration-500 hover:shadow-[inset_0_1.5px_0_rgba(255,255,255,0.75),inset_0_-1px_0_rgba(240,207,160,0.38),0_26px_70px_rgba(8,22,36,0.44)] sm:px-5 sm:py-3.5"
    >
      {/* Pointer-tracking liquid caustic highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: sheen.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${sheen.x}% ${sheen.y}%, rgba(255,255,255,0.22), rgba(240,207,160,0.08) 40%, transparent 72%)`,
        }}
      />

      {/* Top specular glass glint hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/75 to-transparent"
      />

      <div className="relative z-10 flex flex-col gap-3">
        {/* Main row: Spinning vinyl + full title/artist + transport controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Left: glowing disc + song metadata */}
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause song' : 'Play song'}
              className="group relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/38 bg-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_8px_22px_rgba(8,22,36,0.24)] transition-transform hover:scale-105 cursor-pointer"
            >
              <Disc3
                className={cn(
                  'h-6 w-6 text-[#f0cfa0] transition-opacity',
                  isPlaying && !muted && 'animate-[spin_6s_linear_infinite]',
                )}
                strokeWidth={1.65}
                aria-hidden="true"
              />
              {isPlaying && !muted && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-[#f0cfa0]/35 animate-ping"
                />
              )}
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate font-display text-[15px] sm:text-[17px] font-medium leading-tight text-white [text-shadow:0_1px_12px_rgba(8,22,36,0.45)]">
                  {currentTrack.title}
                </p>
                <RhythmBars active={isPlaying && !muted} />
              </div>
              <p className="mt-0.5 truncate text-[11px] font-medium tracking-[0.06em] text-[#f5dfb8]/92 uppercase [text-shadow:0_1px_8px_rgba(8,22,36,0.45)]">
                {currentTrack.artist}
              </p>
            </div>
          </div>

          {/* Right: glass transport controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={prevTrack}
              aria-label="Previous song"
              title="Previous"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/24 bg-white/10 text-white/92 transition-all hover:scale-105 hover:bg-white/22 hover:border-white/45 cursor-pointer"
            >
              <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause song' : 'Play song'}
              title={isPlaying ? 'Pause' : 'Play'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#fff4dc]/70 bg-[linear-gradient(145deg,#f9e4be_0%,#eab97d_100%)] text-[#142838] shadow-[inset_0_1px_0_rgba(255,255,255,0.72),0_8px_24px_rgba(240,207,160,0.48)] transition-transform hover:scale-108 active:scale-95 cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" fill="currentColor" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4 ml-0.5" fill="currentColor" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={nextTrack}
              aria-label="Next song"
              title="Next"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/24 bg-white/10 text-white/92 transition-all hover:scale-105 hover:bg-white/22 hover:border-white/45 cursor-pointer"
            >
              <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <span aria-hidden="true" className="mx-0.5 hidden h-5 w-px bg-white/22 sm:inline-block" />

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
              title={muted ? 'Unmute' : 'Mute'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white/88 transition-all hover:bg-white/20 hover:text-white cursor-pointer"
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <a
              href={currentTrack.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${currentTrack.title} on YouTube Music`}
              title="Open on YouTube Music"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white/85 transition-all hover:bg-white/20 hover:text-[#f0cfa0]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom row: interactive liquid scrubber + direct 2-track glass pills */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          {/* Interactive clickable progress scrubber */}
          <div className="flex flex-1 items-center gap-2.5">
            <span className="w-8 shrink-0 font-mono text-[10px] text-white/75 tabular-nums">
              {formatTime(currentTime)}
            </span>
            <div
              onClick={handleScrubClick}
              onMouseMove={handleScrubMove}
              onMouseLeave={() => setScrubHover(null)}
              role="slider"
              aria-label="Seek song position"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') seekToRatio(progress + 0.05);
                if (e.key === 'ArrowLeft') seekToRatio(progress - 0.05);
              }}
              className="group relative flex h-4 flex-1 cursor-pointer items-center"
            >
              <div className="relative h-[4px] w-full overflow-hidden rounded-full bg-white/22 shadow-[inset_0_1px_2px_rgba(8,22,36,0.28)]">
                {scrubHover !== null && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 bg-white/30"
                    style={{ width: `${scrubHover * 100}%` }}
                  />
                )}
                <div
                  className="relative h-full rounded-full bg-gradient-to-r from-[#fff6e2] via-[#f0cfa0] to-[#dfa76c] transition-all duration-200"
                  style={{ width: `${Math.min(100, progress * 100)}%` }}
                />
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 rounded-full border border-white/90 bg-[#f7dfb9] opacity-0 shadow-[0_0_10px_rgba(240,207,160,0.85)] transition-opacity group-hover:opacity-100"
                style={{ left: `${Math.min(100, Math.max(0, progress * 100))}%` }}
              />
            </div>
            <span className="w-8 shrink-0 text-right font-mono text-[10px] text-white/70 tabular-nums">
              {duration > 0 ? formatTime(duration) : '--:--'}
            </span>
          </div>

          {/* Direct 2-song glass switcher */}
          <div
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/18 bg-white/[0.06] p-0.5 backdrop-blur-md"
            role="group"
            aria-label="Choose song"
          >
            {tracks.map((t, idx) => {
              const active = idx === trackIndex;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => selectTrack(idx)}
                  aria-pressed={active}
                  className={cn(
                    'flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-medium transition-all cursor-pointer whitespace-nowrap',
                    active
                      ? 'bg-white/22 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.48),0_2px_10px_rgba(8,22,36,0.22)] border border-white/32'
                      : 'border border-transparent text-white/72 hover:bg-white/10 hover:text-white',
                  )}
                >
                  <span className={cn('font-mono text-[9px]', active ? 'text-[#f0cfa0]' : 'text-white/50')}>
                    0{idx + 1}
                  </span>
                  <span>{t.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {ytError && (
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#f0cfa0]/38 bg-[#183145]/35 px-3 py-1.5 text-[11px] text-[#f5dfb8]">
            <span>Embedding is restricted for this track.</span>
            <a
              href={currentTrack.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-white underline underline-offset-2 hover:text-[#f0cfa0]"
            >
              Open on YouTube Music
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
