import { z } from 'zod';

export const songIdPayload = z.object({ songId: z.string().min(1).max(128) });
export const themeIdPayload = z.object({ themeId: z.string().min(1).max(128) });
export const folderPayload = z.object({ folderPath: z.string().min(1).max(4096) });
export const miniPlayerPayload = z.object({ mode: z.enum(['full', 'mini']) });
export const alwaysOnTopPayload = z.object({ enabled: z.boolean() });
export const libraryFiltersPayload = z
  .object({
    query: z.string().max(200).optional(),
    artist: z.string().max(300).optional(),
    album: z.string().max(300).optional(),
    mood: z
      .enum(['chill', 'focus', 'night', 'energy', 'retro', 'deep-work', 'rain-room', 'space-room'])
      .optional(),
    favorite: z.boolean().optional(),
    recentlyPlayed: z.boolean().optional()
  })
  .default({});

export const saveLyricsPayload = z.object({
  songId: z.string().min(1).max(128),
  rawText: z.string().max(150_000),
  source: z.enum(['manual', 'lrc-file'])
});

export const savePlaylistPayload = z.object({
  id: z.string().min(1).max(128).optional(),
  name: z.string().min(1).max(120),
  description: z.string().max(500).optional(),
  songIds: z.array(z.string().min(1).max(128)).max(2000)
});

export const saveThemePayload = z.object({
  id: z.string().min(1).max(128).optional(),
  name: z.string().min(1).max(80),
  accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  backgroundA: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  backgroundB: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  backgroundC: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  glassBlur: z.number().min(0).max(60),
  glassOpacity: z.number().min(0.05).max(0.9),
  borderGlow: z.number().min(0).max(1),
  shadowIntensity: z.number().min(0).max(1),
  animationSpeed: z.number().min(0.1).max(2),
  cornerRadius: z.number().min(6).max(40),
  visualizerType: z.enum([
    'glass-bars',
    'circular-orbit',
    'liquid-wave',
    'particle-field',
    'retro-cassette',
    'minimal-pulse',
    'space-spectrum',
    'rain-ripple'
  ]),
  layoutDensity: z.enum(['compact', 'comfortable', 'cinematic']),
  fontSize: z.number().min(12).max(20),
  colorPreference: z.enum(['dark', 'light', 'system'])
});
