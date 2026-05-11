import type { MoodProfile } from './types';

export const moodProfiles: MoodProfile[] = [
  {
    id: 'chill',
    name: 'Chill Mode',
    background: 'linear-gradient(135deg, #0e2a33 0%, #223b53 45%, #f08f7a 100%)',
    accentColor: '#72f0dc',
    glassIntensity: 0.52,
    visualizerType: 'liquid-wave',
    animationSpeed: 0.75,
    layoutDensity: 'comfortable',
    eqPreset: { lowShelfGain: 2, midGain: -1, highShelfGain: 0 },
    ambientSound: 'ocean',
    ambientVolume: 0.12
  },
  {
    id: 'focus',
    name: 'Focus Mode',
    background: 'linear-gradient(135deg, #101820 0%, #1b3a3f 58%, #89a7a7 100%)',
    accentColor: '#9fffe0',
    glassIntensity: 0.38,
    visualizerType: 'minimal-pulse',
    animationSpeed: 0.45,
    layoutDensity: 'compact',
    eqPreset: { lowShelfGain: -1, midGain: 1.5, highShelfGain: -1 },
    ambientSound: 'white-noise',
    ambientVolume: 0.08
  },
  {
    id: 'night',
    name: 'Night Mode',
    background: 'linear-gradient(135deg, #05070d 0%, #13203b 52%, #34445e 100%)',
    accentColor: '#8ab4ff',
    glassIntensity: 0.46,
    visualizerType: 'space-spectrum',
    animationSpeed: 0.55,
    layoutDensity: 'comfortable',
    eqPreset: { lowShelfGain: 1, midGain: -1, highShelfGain: -2 },
    ambientSound: 'rain',
    ambientVolume: 0.14
  },
  {
    id: 'energy',
    name: 'Energy Mode',
    background: 'linear-gradient(135deg, #17101c 0%, #1f6f78 42%, #ff6f61 100%)',
    accentColor: '#ffdf6e',
    glassIntensity: 0.62,
    visualizerType: 'glass-bars',
    animationSpeed: 1.25,
    layoutDensity: 'cinematic',
    eqPreset: { lowShelfGain: 3, midGain: 1, highShelfGain: 2 },
    ambientVolume: 0
  },
  {
    id: 'retro',
    name: 'Retro Mode',
    background: 'linear-gradient(135deg, #201513 0%, #743d32 48%, #f7b267 100%)',
    accentColor: '#ffb35c',
    glassIntensity: 0.5,
    visualizerType: 'retro-cassette',
    animationSpeed: 0.9,
    layoutDensity: 'comfortable',
    eqPreset: { lowShelfGain: 2, midGain: 0, highShelfGain: -1 },
    ambientSound: 'vinyl',
    ambientVolume: 0.1
  },
  {
    id: 'deep-work',
    name: 'Deep Work Mode',
    background: 'linear-gradient(135deg, #061311 0%, #18322f 45%, #2d5c59 100%)',
    accentColor: '#64ffda',
    glassIntensity: 0.32,
    visualizerType: 'minimal-pulse',
    animationSpeed: 0.35,
    layoutDensity: 'compact',
    eqPreset: { lowShelfGain: -2, midGain: 1, highShelfGain: -2 },
    ambientSound: 'forest',
    ambientVolume: 0.1
  },
  {
    id: 'rain-room',
    name: 'Rain Room Mode',
    background: 'linear-gradient(135deg, #071417 0%, #1e3a44 52%, #7ea6af 100%)',
    accentColor: '#9dd8ff',
    glassIntensity: 0.58,
    visualizerType: 'rain-ripple',
    animationSpeed: 0.6,
    layoutDensity: 'comfortable',
    eqPreset: { lowShelfGain: 0, midGain: 0, highShelfGain: -1 },
    ambientSound: 'rain',
    ambientVolume: 0.18
  },
  {
    id: 'space-room',
    name: 'Space Room Mode',
    background: 'linear-gradient(135deg, #030411 0%, #142058 48%, #5d9cec 100%)',
    accentColor: '#b5ecff',
    glassIntensity: 0.48,
    visualizerType: 'circular-orbit',
    animationSpeed: 0.72,
    layoutDensity: 'cinematic',
    eqPreset: { lowShelfGain: 1, midGain: -0.5, highShelfGain: 2 },
    ambientSound: 'white-noise',
    ambientVolume: 0.07
  }
];
