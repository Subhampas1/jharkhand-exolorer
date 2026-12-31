/**
 * Authentic Jharkhand Traditional Folk Music Engine (Web Audio API).
 * Synthesizes expressive bamboo flute (bansuri / tiriya), terracotta madal/tumda
 * percussion, jhanjh chimes, and a warm tanpura drone with procedural valley reverb.
 *
 * Zero external audio URLs -> instant playback, zero CORS/Safari .ogg errors, works offline.
 */

export interface JharkhandTrack {
  id: string;
  title: string;
  tradition: string;
  region: string;
  bpm: number;
  rootHz: number;
  /** Scale intervals in semitones above root */
  scale: readonly number[];
  /** Melody pattern: index into scale (or -1 for rest), duration in beats */
  melody: ReadonlyArray<readonly [number, number]>;
  /** Madal pattern per bar (length matches beats * 2 eighth-notes): 'D'=deep dha, 'T'=crisp tin, 't'=soft ta, '.'=rest */
  madalPattern: readonly string[];
  /** Optional subtle jhanjh shimmer beats */
  chimeBeats: readonly number[];
  /** Atmospheric flute breath softness */
  breathGain: number;
  durationSec: number;
}

export const JHARKHAND_FOLK_TRACKS: readonly JharkhandTrack[] = [
  {
    id: 'johar-bansuri',
    title: 'Johar Bansuri',
    tradition: 'Chotanagpur Dawn Flute',
    region: 'Ranchi & Parasnath',
    bpm: 78,
    rootHz: 293.66, // D4
    scale: [0, 2, 4, 7, 9, 12, 14, 16], // Bhupali / Pahadi pentatonic
    melody: [
      [0, 1.5], [1, 0.5], [2, 2], [3, 1.5], [2, 0.5], [1, 2],
      [3, 1], [4, 1], [5, 2], [4, 1], [3, 0.5], [2, 0.5], [1, 2],
      [2, 1.5], [3, 0.5], [4, 1.5], [5, 0.5], [6, 2], [5, 1], [4, 1],
      [3, 1.5], [2, 0.5], [1, 1], [0, 3],
    ],
    madalPattern: ['D', '.', '.', '.', 't', '.', '.', '.', 'D', '.', 't', '.', '.', '.', 'T', '.'],
    chimeBeats: [0, 4, 8, 12],
    breathGain: 0.045,
    durationSec: 185,
  },
  {
    id: 'karma-akhara',
    title: 'Karma Akhara',
    tradition: 'Karma Harvest Dance',
    region: 'Hazaribagh & Giridih',
    bpm: 112,
    rootHz: 261.63, // C4
    scale: [0, 2, 4, 5, 7, 9, 11, 12], // Joyful Bilawal folk
    melody: [
      [4, 0.5], [4, 0.5], [5, 0.5], [4, 0.5], [2, 1], [4, 1],
      [3, 0.5], [3, 0.5], [4, 0.5], [2, 0.5], [0, 1.5], [-1, 0.5],
      [2, 0.5], [4, 0.5], [5, 1], [7, 1], [5, 0.5], [4, 0.5],
      [2, 1], [1, 0.5], [0, 0.5], [0, 2],
    ],
    madalPattern: ['D', '.', 't', 'T', 'D', '.', 'T', '.', 'D', 't', 'D', '.', 't', 'T', 't', '.'],
    chimeBeats: [0, 2, 4, 6, 8, 10, 12, 14],
    breathGain: 0.028,
    durationSec: 162,
  },
  {
    id: 'santhali-tiriya',
    title: 'Santhali Tiriya',
    tradition: 'Santhal Pargana Breeze',
    region: 'Dumka & Deoghar',
    bpm: 92,
    rootHz: 329.63, // E4
    scale: [0, 3, 5, 7, 10, 12, 15], // Pentatonic minor-sweet forest air
    melody: [
      [0, 1], [2, 1], [3, 1.5], [2, 0.5], [1, 1], [0, 1],
      [3, 1], [4, 1], [5, 2], [4, 1], [3, 1],
      [2, 1], [3, 0.5], [4, 0.5], [3, 1], [2, 1],
      [1, 1.5], [0, 0.5], [0, 2], [-1, 1],
    ],
    madalPattern: ['D', '.', '.', 't', 'D', '.', 'T', '.', 'D', '.', 't', '.', 'T', '.', 't', '.'],
    chimeBeats: [0, 4, 8, 12],
    breathGain: 0.042,
    durationSec: 174,
  },
  {
    id: 'nagpuri-jhumar',
    title: 'Nagpuri Jhumar',
    tradition: 'Jhumar Courtyard Rhythm',
    region: 'Gumla & Khunti',
    bpm: 118,
    rootHz: 293.66, // D4
    scale: [0, 2, 4, 7, 9, 10, 12, 14], // Khamaj-tinged folk dance
    melody: [
      [0, 0.5], [2, 0.5], [3, 1], [4, 0.5], [3, 0.5], [2, 1],
      [4, 0.5], [5, 0.5], [6, 1], [4, 1], [3, 1],
      [2, 0.5], [3, 0.5], [4, 0.5], [6, 0.5], [4, 1], [3, 1],
      [2, 1], [1, 0.5], [0, 0.5], [0, 1.5], [-1, 0.5],
    ],
    madalPattern: ['D', 't', 'T', '.', 'D', '.', 't', 'T', 'D', 't', 'D', 't', 'T', '.', 't', '.'],
    chimeBeats: [0, 2, 4, 6, 8, 10, 12, 14],
    breathGain: 0.025,
    durationSec: 158,
  },
  {
    id: 'sohrai-geet',
    title: 'Sohrai Geet',
    tradition: 'Harvest Mural Chant',
    region: 'Hazaribagh & Koderma',
    bpm: 84,
    rootHz: 246.94, // B3
    scale: [0, 2, 4, 7, 9, 12, 14], // Warm resonant harvest mode
    melody: [
      [0, 2], [2, 1], [3, 1], [4, 2], [3, 1], [2, 1],
      [1, 1.5], [2, 0.5], [3, 2], [2, 1], [0, 1],
      [4, 1.5], [5, 0.5], [6, 2], [5, 1], [4, 1],
      [3, 1], [2, 1], [1, 1], [0, 3],
    ],
    madalPattern: ['D', '.', '.', '.', 'T', '.', 't', '.', 'D', '.', 't', '.', 'T', '.', '.', '.'],
    chimeBeats: [0, 6, 8, 12],
    breathGain: 0.038,
    durationSec: 192,
  },
];

function semitoneToHz(rootHz: number, semis: number): number {
  return rootHz * Math.pow(2, semis / 12);
}

class JharkhandFolkSynthEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private droneOscs: OscillatorNode[] = [];
  private droneGain: GainNode | null = null;

  private isPlaying = false;
  private currentTrack: JharkhandTrack = JHARKHAND_FOLK_TRACKS[0];
  private stepTimer: number | null = null;
  private melodyTimer: number | null = null;
  private drumStep = 0;
  private melodyIdx = 0;
  private volume = 0.65;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      const ctx = new AudioCtx();
      this.ctx = ctx;

      const master = ctx.createGain();
      master.gain.value = this.volume * 0.62;
      master.connect(ctx.destination);
      this.masterGain = master;

      // Soft valley reverb impulse response
      const irLen = Math.floor(ctx.sampleRate * 2.2);
      const ir = ctx.createBuffer(2, irLen, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch += 1) {
        const data = ir.getChannelData(ch);
        for (let i = 0; i < irLen; i += 1) {
          const decay = Math.pow(1 - i / irLen, 2.4);
          data[i] = (Math.random() * 2 - 1) * decay * 0.42;
        }
      }
      const convolver = ctx.createConvolver();
      convolver.buffer = ir;
      const reverbGain = ctx.createGain();
      reverbGain.gain.value = 0.28;
      convolver.connect(reverbGain);
      reverbGain.connect(master);
      this.reverbNode = convolver;

      // Shared soft noise buffer for breathy bansuri & drum skin attack
      const nLen = ctx.sampleRate * 2;
      const nBuf = ctx.createBuffer(1, nLen, ctx.sampleRate);
      const nd = nBuf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < nLen; i += 1) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.04 * white) / 1.04;
        nd[i] = lastOut * 2.8;
      }
      this.noiseBuffer = nBuf;
    }
    return this.ctx;
  }

  private startDrone(track: JharkhandTrack) {
    this.stopDrone();
    const ctx = this.ctx;
    if (!ctx || !this.masterGain) return;

    const dGain = ctx.createGain();
    dGain.gain.setValueAtTime(0.001, ctx.currentTime);
    dGain.gain.exponentialRampToValueAtTime(0.075, ctx.currentTime + 1.2);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    dGain.connect(filter);
    filter.connect(this.masterGain);
    if (this.reverbNode) filter.connect(this.reverbNode);

    const droneNotes = [track.rootHz / 2, (track.rootHz / 2) * 1.498, track.rootHz];
    this.droneOscs = droneNotes.map((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 1 ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      osc.detune.value = (idx - 1) * 3;
      const subGain = ctx.createGain();
      subGain.gain.value = idx === 0 ? 0.52 : idx === 1 ? 0.28 : 0.16;
      osc.connect(subGain);
      subGain.connect(dGain);
      osc.start();
      return osc;
    });
    this.droneGain = dGain;
  }

  private stopDrone() {
    if (this.droneGain && this.ctx) {
      try {
        const g = this.droneGain;
        const now = this.ctx.currentTime;
        g.gain.cancelScheduledValues(now);
        g.gain.setValueAtTime(Math.max(0.001, g.gain.value), now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      } catch {
        // ignore
      }
    }
    const oldOscs = this.droneOscs;
    this.droneOscs = [];
    window.setTimeout(() => {
      oldOscs.forEach((o) => {
        try {
          o.stop();
          o.disconnect();
        } catch {
          // ignore
        }
      });
    }, 380);
  }

  private playFluteNote(freq: number, durationSec: number, breathGain: number) {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || !this.isPlaying) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    // Gentle upward grace-note ornament (meend)
    osc.frequency.setValueAtTime(freq * 0.985, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.08);

    const harmonic = ctx.createOscillator();
    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);
    const hGain = ctx.createGain();
    hGain.gain.value = 0.065;

    // Natural breath vibrato
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 5.1;
    lfoGain.gain.setValueAtTime(0, now);
    lfoGain.gain.linearRampToValueAtTime(freq * 0.011, now + Math.min(0.35, durationSec * 0.5));
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.24, now + 0.09);
    env.gain.setValueAtTime(0.20, now + Math.max(0.11, durationSec * 0.65));
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.22);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = Math.min(2800, freq * 3.8);

    osc.connect(lp);
    harmonic.connect(hGain);
    hGain.connect(lp);

    // Subtle airy bamboo breath layer
    let breathSrc: AudioBufferSourceNode | null = null;
    if (this.noiseBuffer && breathGain > 0) {
      breathSrc = ctx.createBufferSource();
      breathSrc.buffer = this.noiseBuffer;
      breathSrc.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = freq * 1.9;
      bp.Q.value = 2.6;
      const bGain = ctx.createGain();
      bGain.gain.value = breathGain;
      breathSrc.connect(bp);
      bp.connect(bGain);
      bGain.connect(lp);
    }

    lp.connect(env);
    env.connect(this.masterGain);
    if (this.reverbNode) env.connect(this.reverbNode);

    osc.start(now);
    harmonic.start(now);
    lfo.start(now);
    breathSrc?.start(now);

    const stopAt = now + durationSec + 0.26;
    osc.stop(stopAt);
    harmonic.stop(stopAt);
    lfo.stop(stopAt);
    breathSrc?.stop(stopAt);
  }

  private playMadal(hit: string) {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || !this.isPlaying) return;
    const now = ctx.currentTime;

    if (hit === 'D') {
      // Deep resonant terracotta bass head (Dha)
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(128, now);
      osc.frequency.exponentialRampToValueAtTime(64, now + 0.22);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.32, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.38);
    } else if (hit === 'T' || hit === 't') {
      // Crisp right-hand drum slap (Tin / Ta)
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(hit === 'T' ? 340 : 275, now);
      osc.frequency.exponentialRampToValueAtTime(hit === 'T' ? 175 : 155, now + 0.09);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(hit === 'T' ? 0.16 : 0.09, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

      osc.connect(gain);
      gain.connect(this.masterGain);
      if (this.reverbNode) gain.connect(this.reverbNode);
      osc.start(now);
      osc.stop(now + 0.16);
    }
  }

  private playChime() {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || !this.noiseBuffer || !this.isPlaying) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 5200;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

    src.connect(hp);
    hp.connect(gain);
    gain.connect(this.masterGain);
    if (this.reverbNode) gain.connect(this.reverbNode);
    src.start(now);
    src.stop(now + 0.18);
  }

  private scheduleMelody() {
    if (!this.isPlaying) return;
    const track = this.currentTrack;
    const beatSec = 60 / track.bpm;
    const [noteIdx, beats] = track.melody[this.melodyIdx % track.melody.length];
    const durSec = beats * beatSec;

    if (noteIdx >= 0 && noteIdx < track.scale.length) {
      const freq = semitoneToHz(track.rootHz, track.scale[noteIdx]);
      this.playFluteNote(freq, durSec * 0.94, track.breathGain);
    }
    this.melodyIdx = (this.melodyIdx + 1) % track.melody.length;

    this.melodyTimer = window.setTimeout(() => this.scheduleMelody(), Math.max(120, durSec * 1000));
  }

  private startPercussion() {
    const track = this.currentTrack;
    const eighthMs = (60 / track.bpm / 2) * 1000;
    this.drumStep = 0;
    this.stepTimer = window.setInterval(() => {
      if (!this.isPlaying) return;
      const step = this.drumStep % track.madalPattern.length;
      const hit = track.madalPattern[step];
      if (hit !== '.') {
        this.playMadal(hit);
      }
      if (track.chimeBeats.includes(step)) {
        this.playChime();
      }
      this.drumStep += 1;
    }, eighthMs);
  }

  private clearTimers() {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.melodyTimer !== null) {
      window.clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
  }

  public async play(track: JharkhandTrack) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    this.clearTimers();
    this.currentTrack = track;
    this.isPlaying = true;
    this.melodyIdx = 0;
    this.startDrone(track);
    this.startPercussion();
    this.scheduleMelody();
  }

  public pause() {
    this.isPlaying = false;
    this.clearTimers();
    this.stopDrone();
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.62, this.ctx.currentTime, 0.06);
    }
  }
}

export const jharkhandFolkAudio = new JharkhandFolkSynthEngine();
