import type { AmbientSound } from '../../shared/types';

export class AmbientMixer {
  private source: AudioBufferSourceNode | null = null;
  private gain: GainNode | null = null;
  private sound: AmbientSound | null = null;
  private ownContext: AudioContext | null = null;

  constructor(private readonly getContext: () => AudioContext | null) {}

  start(sound: AmbientSound, volume: number): void {
    const context = this.getContext() ?? (this.ownContext ??= new AudioContext());
    void context.resume();
    this.stop();
    this.sound = sound;
    this.gain = context.createGain();
    this.gain.gain.value = volume;
    this.source = context.createBufferSource();
    this.source.buffer = this.createNoiseBuffer(context, sound);
    this.source.loop = true;
    this.source.connect(this.gain).connect(context.destination);
    this.source.start();
  }

  setVolume(volume: number): void {
    if (this.gain) this.gain.gain.value = volume;
  }

  stop(): void {
    this.source?.stop();
    this.source?.disconnect();
    this.gain?.disconnect();
    this.source = null;
    this.gain = null;
    this.sound = null;
  }

  get activeSound(): AmbientSound | null {
    return this.sound;
  }

  private createNoiseBuffer(context: AudioContext, sound: AmbientSound): AudioBuffer {
    const length = context.sampleRate * 3;
    const buffer = context.createBuffer(2, length, context.sampleRate);
    const color = sound === 'vinyl' || sound === 'fireplace' ? 0.72 : sound === 'rain' ? 0.46 : 0.58;

    for (let channel = 0; channel < buffer.numberOfChannels; channel += 1) {
      const data = buffer.getChannelData(channel);
      let last = 0;
      for (let i = 0; i < length; i += 1) {
        const white = Math.random() * 2 - 1;
        last = last * color + white * (1 - color);
        const pulse = sound === 'vinyl' && Math.random() > 0.996 ? Math.random() * 0.9 : 0;
        data[i] = Math.max(-1, Math.min(1, last * 0.45 + pulse));
      }
    }
    return buffer;
  }
}
