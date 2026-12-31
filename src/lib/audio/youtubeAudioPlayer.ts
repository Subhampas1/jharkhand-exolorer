/**
 * Lightweight singleton wrapper around the YouTube IFrame Player API
 * for playing a YouTube / YouTube Music song from a custom glass player UI.
 *
 * Mounts a 1x1 visually transparent iframe (never display:none so browsers
 * don't throttle audio playback) and preloads on demand for instant Play clicks.
 */

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (vol: number) => void;
  loadVideoById: (videoId: string) => void;
  cueVideoById: (videoId: string) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTPlayerOptions {
  height: string;
  width: string;
  videoId: string;
  playerVars?: Record<string, string | number>;
  events?: {
    onReady?: () => void;
    onStateChange?: (event: { data: number }) => void;
    onError?: (event: { data: number }) => void;
  };
}

interface YTNamespace {
  Player: new (element: HTMLElement | string, options: YTPlayerOptions) => YTPlayerInstance;
  PlayerState: {
    UNSTARTED: number;
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export interface YouTubePlayerCallbacks {
  onStateChange?: (state: 'playing' | 'paused' | 'ended' | 'buffering') => void;
  onError?: (code: number) => void;
}

const API_SCRIPT_SRC = 'https://www.youtube.com/iframe_api';
const HOST_ID = 'jh-yt-audio-host';

class YouTubeAudioPlayer {
  private player: YTPlayerInstance | null = null;
  private ready = false;
  private initializing = false;
  private currentVideoId: string | null = null;
  private pendingPlayVideoId: string | null = null;
  private pendingMuted = false;
  private callbacks: YouTubePlayerCallbacks = {};
  private apiLoadStarted = false;

  setCallbacks(callbacks: YouTubePlayerCallbacks) {
    this.callbacks = callbacks;
  }

  private ensureHostElement(): HTMLElement {
    let host = document.getElementById(HOST_ID);
    if (!host) {
      host = document.createElement('div');
      host.id = HOST_ID;
      host.setAttribute('aria-hidden', 'true');
      host.style.position = 'fixed';
      host.style.left = '-8px';
      host.style.bottom = '-8px';
      host.style.width = '1px';
      host.style.height = '1px';
      host.style.opacity = '0.001';
      host.style.overflow = 'hidden';
      host.style.pointerEvents = 'none';
      host.style.zIndex = '-1';
      document.body.appendChild(host);
    }
    return host;
  }

  private loadApiScript(onLoaded: () => void) {
    if (window.YT && typeof window.YT.Player === 'function') {
      onLoaded();
      return;
    }

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevReady?.();
      onLoaded();
    };

    if (this.apiLoadStarted || document.querySelector(`script[src="${API_SCRIPT_SRC}"]`)) {
      return;
    }
    this.apiLoadStarted = true;
    const script = document.createElement('script');
    script.src = API_SCRIPT_SRC;
    script.async = true;
    document.head.appendChild(script);
  }

  preload(videoId: string) {
    if (typeof window === 'undefined') return;
    if (this.player || this.initializing) return;

    this.initializing = true;
    this.currentVideoId = videoId;

    this.loadApiScript(() => {
      if (!window.YT || typeof window.YT.Player !== 'function') {
        this.initializing = false;
        return;
      }

      const host = this.ensureHostElement();
      const target = document.createElement('div');
      host.appendChild(target);

      this.player = new window.YT.Player(target, {
        width: '200',
        height: '200',
        videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          enablejsapi: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: () => {
            this.ready = true;
            this.initializing = false;
            this.player?.setVolume(85);
            if (this.pendingMuted) {
              this.player?.mute();
            } else {
              this.player?.unMute();
            }
            if (this.pendingPlayVideoId) {
              const targetId = this.pendingPlayVideoId;
              this.pendingPlayVideoId = null;
              if (this.currentVideoId !== targetId) {
                this.currentVideoId = targetId;
                this.player?.loadVideoById(targetId);
              } else {
                this.player?.playVideo();
              }
            }
          },
          onStateChange: (event) => {
            const ps = window.YT?.PlayerState;
            if (!ps) return;
            if (event.data === ps.PLAYING) {
              this.callbacks.onStateChange?.('playing');
            } else if (event.data === ps.PAUSED) {
              this.callbacks.onStateChange?.('paused');
            } else if (event.data === ps.ENDED) {
              this.callbacks.onStateChange?.('ended');
            } else if (event.data === ps.BUFFERING) {
              this.callbacks.onStateChange?.('buffering');
            }
          },
          onError: (event) => {
            this.pendingPlayVideoId = null;
            this.callbacks.onError?.(event.data);
          },
        },
      });
    });
  }

  play(videoId: string) {
    if (this.ready && this.player) {
      if (this.currentVideoId !== videoId) {
        this.currentVideoId = videoId;
        this.player.loadVideoById(videoId);
      } else {
        this.player.playVideo();
      }
      return;
    }

    this.pendingPlayVideoId = videoId;
    this.preload(videoId);
  }

  pause() {
    this.pendingPlayVideoId = null;
    if (this.ready && this.player) {
      this.player.pauseVideo();
    }
  }

  stop() {
    this.pendingPlayVideoId = null;
    if (this.ready && this.player) {
      this.player.pauseVideo();
    }
  }

  setMuted(muted: boolean) {
    this.pendingMuted = muted;
    if (!this.ready || !this.player) return;
    if (muted) {
      this.player.mute();
    } else {
      this.player.unMute();
      this.player.setVolume(85);
    }
  }

  getProgress(): number {
    if (!this.ready || !this.player) return 0;
    const duration = this.player.getDuration();
    if (!Number.isFinite(duration) || duration <= 0) return 0;
    const current = this.player.getCurrentTime();
    if (!Number.isFinite(current) || current < 0) return 0;
    return Math.min(1, current / duration);
  }

  getTimeInfo(): { currentTime: number; duration: number; progress: number } {
    if (!this.ready || !this.player) {
      return { currentTime: 0, duration: 0, progress: 0 };
    }
    const duration = this.player.getDuration();
    const currentTime = this.player.getCurrentTime();
    const safeDuration = Number.isFinite(duration) && duration > 0 ? duration : 0;
    const safeCurrent = Number.isFinite(currentTime) && currentTime > 0 ? currentTime : 0;
    return {
      currentTime: safeCurrent,
      duration: safeDuration,
      progress: safeDuration > 0 ? Math.min(1, safeCurrent / safeDuration) : 0,
    };
  }

  seekToRatio(ratio: number) {
    if (!this.ready || !this.player) return;
    const duration = this.player.getDuration();
    if (!Number.isFinite(duration) || duration <= 0) return;
    const clamped = Math.max(0, Math.min(1, ratio));
    this.player.seekTo(clamped * duration, true);
  }
}

export const youtubeAudioPlayer = new YouTubeAudioPlayer();
