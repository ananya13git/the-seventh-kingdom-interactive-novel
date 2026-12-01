// Pure Web Audio API ethereal medieval D-Dorian ambient soundscape.
// Requires zero external audio assets and starts only on explicit user action.

class AmbientSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private chimeTimer: number | null = null;
  private stopTimer: number | null = null;
  private sessionToken = 0;
  private isPlaying = false;

  public start(): void {
    if (this.isPlaying) return;
    if (typeof window === 'undefined') return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (this.stopTimer !== null) {
      window.clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }

    this.cleanupOscillators();
    this.sessionToken += 1;
    const currentToken = this.sessionToken;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const ctx = this.ctx;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.075, ctx.currentTime + 2.0);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(600, ctx.currentTime);

    filter.connect(master);
    master.connect(ctx.destination);
    this.masterGain = master;

    // Gentle D-Dorian warm drone (D3, A3, F4)
    const freqs = [146.83, 220.0, 349.23];
    this.oscillators = freqs.map((freq, index) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = index === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.detune.setValueAtTime(index === 1 ? 3 : -2, ctx.currentTime);
      oscGain.gain.setValueAtTime(index === 0 ? 0.45 : 0.16, ctx.currentTime);
      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start();
      return osc;
    });

    this.isPlaying = true;
    this.scheduleChime(currentToken);
  }

  private scheduleChime(token: number): void {
    if (!this.isPlaying || token !== this.sessionToken || !this.ctx || !this.masterGain) return;

    const scale = [293.66, 329.63, 349.23, 440.0, 523.25, 587.33];
    const delayMs = 3400 + Math.random() * 3800;

    this.chimeTimer = window.setTimeout(() => {
      if (!this.isPlaying || token !== this.sessionToken || !this.ctx || !this.masterGain) return;
      const ctx = this.ctx;
      const now = ctx.currentTime;
      const note = scale[Math.floor(Math.random() * scale.length)];

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.13, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 3.5);

      this.scheduleChime(token);
    }, delayMs);
  }

  private cleanupOscillators(): void {
    const oldOscs = [...this.oscillators];
    this.oscillators = [];
    oldOscs.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already stopped oscillators
      }
    });
  }

  public stop(): void {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    this.sessionToken += 1;

    if (this.chimeTimer !== null) {
      window.clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      try {
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0005), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      } catch {
        // Ignore fade ramp errors
      }
      const tokenAtStop = this.sessionToken;
      this.stopTimer = window.setTimeout(() => {
        if (this.sessionToken === tokenAtStop) {
          this.cleanupOscillators();
        }
      }, 500);
    } else {
      this.cleanupOscillators();
    }
  }
}

export const ambientSoundscape = new AmbientSoundscape();
