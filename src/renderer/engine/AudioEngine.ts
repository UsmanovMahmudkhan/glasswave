import type { EqualizerPreset, Song, VisualizerType } from '../../shared/types';

export class AudioEngine {
  readonly audio = new Audio();
  readonly analyserData = new Uint8Array(128);

  private context: AudioContext | null = null;
  private source: MediaElementAudioSourceNode | null = null;
  private analyser: AnalyserNode | null = null;
  private lowShelf: BiquadFilterNode | null = null;
  private mid: BiquadFilterNode | null = null;
  private highShelf: BiquadFilterNode | null = null;
  private currentSong: Song | null = null;

  constructor() {
    this.audio.crossOrigin = 'anonymous';
    this.audio.preload = 'metadata';
  }

  get song(): Song | null {
    return this.currentSong;
  }

  get currentTime(): number {
    return this.audio.currentTime;
  }

  get duration(): number {
    return this.audio.duration || this.currentSong?.duration || 0;
  }

  get paused(): boolean {
    return this.audio.paused;
  }

  async load(song: Song): Promise<void> {
    this.currentSong = song;
    this.audio.src = await window.glasswave.media.urlForSong(song.id);
    this.audio.load();
  }

  async play(song?: Song): Promise<void> {
    if (song && song.id !== this.currentSong?.id) await this.load(song);
    await this.ensureGraph();
    await this.context?.resume();
    await this.audio.play();
  }

  pause(): void {
    this.audio.pause();
  }

  seek(value: number): void {
    this.audio.currentTime = value;
  }

  setVolume(value: number): void {
    this.audio.volume = Math.min(1, Math.max(0, value));
  }

  applyEq(preset: EqualizerPreset): void {
    if (!this.lowShelf || !this.mid || !this.highShelf) return;
    this.lowShelf.gain.value = preset.lowShelfGain;
    this.mid.gain.value = preset.midGain;
    this.highShelf.gain.value = preset.highShelfGain;
  }

  readFrequencyData(): Uint8Array {
    if (!this.analyser) return this.analyserData;
    this.analyser.getByteFrequencyData(this.analyserData);
    return this.analyserData;
  }

  getAudioContext(): AudioContext | null {
    return this.context;
  }

  private async ensureGraph(): Promise<void> {
    if (this.context) return;
    this.context = new AudioContext();
    this.source = this.context.createMediaElementSource(this.audio);
    this.lowShelf = this.context.createBiquadFilter();
    this.mid = this.context.createBiquadFilter();
    this.highShelf = this.context.createBiquadFilter();
    this.analyser = this.context.createAnalyser();

    this.lowShelf.type = 'lowshelf';
    this.lowShelf.frequency.value = 160;
    this.mid.type = 'peaking';
    this.mid.frequency.value = 1100;
    this.mid.Q.value = 1.2;
    this.highShelf.type = 'highshelf';
    this.highShelf.frequency.value = 5200;
    this.analyser.fftSize = 256;
    this.analyser.smoothingTimeConstant = 0.82;

    this.source
      .connect(this.lowShelf)
      .connect(this.mid)
      .connect(this.highShelf)
      .connect(this.analyser)
      .connect(this.context.destination);
  }
}

export const visualizerLabels: Record<VisualizerType, string> = {
  'glass-bars': 'Glass Bars',
  'circular-orbit': 'Circular Orbit',
  'liquid-wave': 'Liquid Wave',
  'particle-field': 'Particle Field',
  'retro-cassette': 'Retro Cassette Meter',
  'minimal-pulse': 'Minimal Pulse',
  'space-spectrum': 'Space Spectrum',
  'rain-ripple': 'Rain Ripple'
};
