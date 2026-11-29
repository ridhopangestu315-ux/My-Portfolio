/**
 * Lightweight zero-dependency Web Audio API synthesizer for ORBIT Solar Navigation.
 * Produces refined, low-volume mechanical instrument ticks, magnetic detent locks,
 * waypoint confirmation chimes, and subtle core open/close cues.
 *
 * Guarantees:
 * - Zero autoplay: AudioContext is created/resumed strictly after user interaction.
 * - Anti-pileup debounce & snap suppression so fast spins never stack or double-click.
 * - Graceful no-op fallback if Web Audio is unavailable or blocked by browser policy.
 * - Automatic node disconnection & explicit dispose() to prevent memory leaks.
 */

export type OrbitSoundType = 'tick' | 'snap' | 'select' | 'open' | 'close';

const STORAGE_KEY = 'orbit-sound-enabled';
const MASTER_VOLUME = 0.99;
const MIN_TICK_INTERVAL_MS = 48;
const SNAP_SUPPRESS_AFTER_TICK_MS = 115;

type WindowWithWebkitAudio = Window & {
  webkitAudioContext?: typeof AudioContext;
};

function readInitialEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'false') return false;
    if (stored === 'true') return true;
  } catch {
    // Storage access blocked; default safely to enabled
  }
  return true;
}

class OrbitAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled: boolean = readInitialEnabled();
  private unlocked = false;
  private lastTickTimeMs = 0;
  private lastSnapTimeMs = 0;
  private lastOpenCloseTimeMs = 0;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? 'true' : 'false');
      } catch {
        // Ignore storage errors in private/restricted contexts
      }
    }
    if (this.masterGain && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(next ? MASTER_VOLUME : 0, now, 0.012);
      } catch {
        // Ignore audio scheduling errors
      }
    }
  }

  /**
   * Lazily initializes and resumes the AudioContext inside a direct user gesture.
   * Safe to call repeatedly; never throws even when blocked by browser autoplay policy.
   */
  public unlock(): boolean {
    if (typeof window === 'undefined') return false;

    try {
      const AudioCtor =
        window.AudioContext || (window as WindowWithWebkitAudio).webkitAudioContext;
      if (!AudioCtor) return false;

      if (!this.ctx || this.ctx.state === 'closed') {
        this.ctx = new AudioCtor();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.enabled ? MASTER_VOLUME : 0;
        this.masterGain.connect(this.ctx.destination);
        this.noiseBuffer = this.createClickNoiseBuffer(this.ctx);
      }

      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {
          // Browser policy blocked resume; navigation continues unaffected
        });
      }

      this.unlocked = true;
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Plays a synthesized precision mechanical cue if audio is enabled and unlocked.
   * Returns true if a sound was scheduled, false if muted, debounced, or unavailable.
   */
  public play(type: OrbitSoundType): boolean {
    if (!this.enabled) return false;
    if (!this.unlocked && !this.unlock()) return false;
    if (!this.ctx || !this.masterGain) return false;

    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();

    if (type === 'tick') {
      if (nowMs - this.lastTickTimeMs < MIN_TICK_INTERVAL_MS) {
        return false;
      }
      this.lastTickTimeMs = nowMs;
    } else if (type === 'snap') {
      // Avoid duplicate click if a station tick just sounded or another snap just fired
      if (
        nowMs - this.lastTickTimeMs < SNAP_SUPPRESS_AFTER_TICK_MS ||
        nowMs - this.lastSnapTimeMs < 140
      ) {
        return false;
      }
      this.lastSnapTimeMs = nowMs;
    } else if (type === 'open' || type === 'close') {
      if (nowMs - this.lastOpenCloseTimeMs < 90) {
        return false;
      }
      this.lastOpenCloseTimeMs = nowMs;
    }

    try {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      if (this.ctx.state === 'closed') {
        return false;
      }

      const t = this.ctx.currentTime + 0.002;
      switch (type) {
        case 'tick':
          this.synthTick(this.ctx, this.masterGain, t);
          break;
        case 'snap':
          this.synthSnap(this.ctx, this.masterGain, t);
          break;
        case 'select':
          this.synthSelect(this.ctx, this.masterGain, t);
          break;
        case 'open':
          this.synthOpen(this.ctx, this.masterGain, t);
          break;
        case 'close':
          this.synthClose(this.ctx, this.masterGain, t);
          break;
      }
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Releases Web Audio resources cleanly on unmount to avoid memory leaks.
   */
  public dispose(): void {
    if (!this.ctx) return;
    try {
      this.masterGain?.disconnect();
      if (this.ctx.state !== 'closed') {
        void this.ctx.close().catch(() => {});
      }
    } catch {
      // Ignore disposal errors
    } finally {
      this.ctx = null;
      this.masterGain = null;
      this.noiseBuffer = null;
      this.unlocked = false;
    }
  }

  private createClickNoiseBuffer(ctx: AudioContext): AudioBuffer | null {
    try {
      const length = Math.max(1, Math.floor(ctx.sampleRate * 0.014));
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        // Exponentially decayed transient burst for realistic micro-metallic click
        const decay = Math.exp((-i / length) * 7.5);
        data[i] = (Math.random() * 2 - 1) * decay;
      }
      return buffer;
    } catch {
      return null;
    }
  }

  private triggerNoiseClick(
    ctx: AudioContext,
    dest: AudioNode,
    time: number,
    frequency: number,
    q: number,
    gainLevel: number
  ): void {
    if (!this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(frequency, time);
    filter.Q.setValueAtTime(q, time);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(gainLevel, time + 0.0012);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.013);

    src.connect(filter);
    filter.connect(env);
    env.connect(dest);

    src.onended = () => {
      src.disconnect();
      filter.disconnect();
      env.disconnect();
    };

    src.start(time);
    src.stop(time + 0.015);
  }

  /**
   * 1. Precision instrument dial click (28ms) — station crossing / Prev / Next.
   */
  private synthTick(ctx: AudioContext, dest: AudioNode, t: number): void {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1240, t);
    osc.frequency.exponentialRampToValueAtTime(410, t + 0.02);

    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.24, t + 0.0018);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);

    osc.connect(env);
    env.connect(dest);
    osc.onended = () => {
      osc.disconnect();
      env.disconnect();
    };

    osc.start(t);
    osc.stop(t + 0.028);

    this.triggerNoiseClick(ctx, dest, t, 3500, 3.4, 0.16);
  }

  /**
   * 2. Magnetic snap detent lock (44ms) — slightly firmer mechanical seating click.
   */
  private synthSnap(ctx: AudioContext, dest: AudioNode, t: number): void {
    // Low-mid mechanical seat body
    const body = ctx.createOscillator();
    const bodyEnv = ctx.createGain();
    body.type = 'triangle';
    body.frequency.setValueAtTime(840, t);
    body.frequency.exponentialRampToValueAtTime(255, t + 0.028);

    bodyEnv.gain.setValueAtTime(0.0001, t);
    bodyEnv.gain.linearRampToValueAtTime(0.28, t + 0.002);
    bodyEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.036);

    body.connect(bodyEnv);
    bodyEnv.connect(dest);
    body.onended = () => {
      body.disconnect();
      bodyEnv.disconnect();
    };
    body.start(t);
    body.stop(t + 0.038);

    // Subtle precision metallic resonance ping
    const ping = ctx.createOscillator();
    const pingEnv = ctx.createGain();
    ping.type = 'sine';
    ping.frequency.setValueAtTime(1920, t);

    pingEnv.gain.setValueAtTime(0.0001, t);
    pingEnv.gain.linearRampToValueAtTime(0.075, t + 0.0025);
    pingEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.042);

    ping.connect(pingEnv);
    pingEnv.connect(dest);
    ping.onended = () => {
      ping.disconnect();
      pingEnv.disconnect();
    };
    ping.start(t);
    ping.stop(t + 0.045);

    this.triggerNoiseClick(ctx, dest, t, 2850, 2.8, 0.14);
  }

  /**
   * 3. Station confirmation click (96ms) — crisp detent + soft harmonic waypoint lock.
   */
  private synthSelect(ctx: AudioContext, dest: AudioNode, t: number): void {
    // Crisp initial detent impulse
    const click = ctx.createOscillator();
    const clickEnv = ctx.createGain();
    click.type = 'triangle';
    click.frequency.setValueAtTime(1120, t);
    click.frequency.exponentialRampToValueAtTime(480, t + 0.018);

    clickEnv.gain.setValueAtTime(0.0001, t);
    clickEnv.gain.linearRampToValueAtTime(0.2, t + 0.0018);
    clickEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);

    click.connect(clickEnv);
    clickEnv.connect(dest);
    click.onended = () => {
      click.disconnect();
      clickEnv.disconnect();
    };
    click.start(t);
    click.stop(t + 0.024);

    // Warm futuristic harmonic fifth (660 Hz + soft 990 Hz overtone)
    const tones: Array<{ freq: number; gain: number; offset: number; dur: number }> = [
      { freq: 660, gain: 0.11, offset: 0.014, dur: 0.08 },
      { freq: 990, gain: 0.055, offset: 0.02, dur: 0.075 },
    ];
    for (const tone of tones) {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      const start = t + tone.offset;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(tone.freq, start);

      env.gain.setValueAtTime(0.0001, start);
      env.gain.linearRampToValueAtTime(tone.gain, start + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, start + tone.dur);

      osc.connect(env);
      env.connect(dest);
      osc.onended = () => {
        osc.disconnect();
        env.disconnect();
      };
      osc.start(start);
      osc.stop(start + tone.dur + 0.004);
    }
  }

  /**
   * 4. Solar Navigation Core activation (125ms) — subtle mechanical release + gentle harmonic wake.
   */
  private synthOpen(ctx: AudioContext, dest: AudioNode, t: number): void {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(360, t);
    osc.frequency.exponentialRampToValueAtTime(540, t + 0.095);

    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.095, t + 0.014);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);

    osc.connect(env);
    env.connect(dest);
    osc.onended = () => {
      osc.disconnect();
      env.disconnect();
    };
    osc.start(t);
    osc.stop(t + 0.125);

    this.triggerNoiseClick(ctx, dest, t, 3100, 3.0, 0.1);
  }

  /**
   * 5. Solar Navigation Core disengage (105ms) — soft downward settle + subtle mechanical lock.
   */
  private synthClose(ctx: AudioContext, dest: AudioNode, t: number): void {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(490, t);
    osc.frequency.exponentialRampToValueAtTime(300, t + 0.08);

    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.085, t + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);

    osc.connect(env);
    env.connect(dest);
    osc.onended = () => {
      osc.disconnect();
      env.disconnect();
    };
    osc.start(t);
    osc.stop(t + 0.105);

    this.triggerNoiseClick(ctx, dest, t + 0.008, 2400, 2.8, 0.09);
  }
}

export const orbitAudio = new OrbitAudioEngine();
