import { AmbientAudioId, GameSettings } from './types';

class NarrativeAudioManager {
  private ctx: AudioContext | null = null;
  private masterAmbient: GainNode | null = null;
  private currentOscs: OscillatorNode[] = [];
  private currentAmbient: AmbientAudioId = 'silence';
  private settings: GameSettings = {
    audioEnabled: true,
    ambientVolume: 0.45,
    sfxVolume: 0.5,
    textSpeed: 'normal',
    fontSize: 'standard',
    reducedMotion: false,
  };

  private unlocked = false;

  public unlock(): void {
    this.unlocked = true;
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined' || !this.unlocked) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public updateSettings(next: GameSettings): void {
    this.settings = next;
    if (this.masterAmbient && this.ctx) {
      const target = next.audioEnabled ? next.ambientVolume * 0.08 : 0;
      this.masterAmbient.gain.setTargetAtTime(target, this.ctx.currentTime, 0.25);
    }
    if (!next.audioEnabled) {
      this.stopAmbient();
    }
  }

  public stopAmbient(): void {
    for (const osc of this.currentOscs) {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already stopped oscillator
      }
    }
    this.currentOscs = [];
    this.currentAmbient = 'silence';
  }

  public setAmbient(id: AmbientAudioId): void {
    if (!this.settings.audioEnabled || id === 'silence') {
      this.stopAmbient();
      return;
    }
    if (id === this.currentAmbient) return;

    const ctx = this.ensureContext();
    if (!ctx) return;

    this.stopAmbient();
    this.currentAmbient = id;

    const master = ctx.createGain();
    master.gain.value = 0.0001;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = id === 'threshold_drone' ? 240 : id === 'dusk_tension' ? 320 : 420;
    filter.connect(master);
    master.connect(ctx.destination);
    this.masterAmbient = master;

    const chords: Record<AmbientAudioId, number[]> = {
      silence: [],
      morning_breeze: [196, 293.66],
      corridor_murmur: [174.61, 220],
      dusk_tension: [130.81, 155.56, 196],
      night_hum: [110, 164.81],
      rain_window: [146.83, 220, 261.63],
      threshold_drone: [98, 146.83],
      horizon_warm: [164.81, 246.94, 329.63],
    };

    const freqs = chords[id] ?? [146.83, 220];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = idx === 0 ? 0.6 : 0.25;
      osc.connect(g);
      g.connect(filter);
      osc.start();
      this.currentOscs.push(osc);
    });

    master.gain.setTargetAtTime(this.settings.ambientVolume * 0.075, ctx.currentTime, 0.8);
  }

  public playSfx(kind: 'advance' | 'choice' | 'memory' | 'chapter'): void {
    if (!this.settings.audioEnabled || this.settings.sfxVolume <= 0) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const vol = this.settings.sfxVolume * 0.06;
    if (kind === 'advance') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.06);
      gain.gain.setValueAtTime(vol * 0.6, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (kind === 'choice') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(293.66, now);
      osc.frequency.exponentialRampToValueAtTime(392, now + 0.14);
      gain.gain.setValueAtTime(vol * 0.85, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.19);
    } else if (kind === 'memory') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.28);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
      osc.start(now);
      osc.stop(now + 0.45);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(329.63, now + 0.35);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      osc.start(now);
      osc.stop(now + 0.58);
    }
  }
}

export const audioManager = new NarrativeAudioManager();
