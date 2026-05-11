import { create } from 'zustand';
import { moodProfiles } from '../../shared/moods';
import type { AppSettings, MoodId, ThemeSettings } from '../../shared/types';

interface ThemeState {
  themes: ThemeSettings[];
  activeTheme: ThemeSettings | null;
  activeMoodId: MoodId;
  settings: AppSettings | null;
  load: () => Promise<void>;
  saveTheme: (theme: ThemeSettings) => Promise<void>;
  setMood: (moodId: MoodId) => Promise<void>;
  applyLiveTheme: (theme: ThemeSettings) => void;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  themes: [],
  activeTheme: null,
  activeMoodId: 'chill',
  settings: null,
  load: async () => {
    const [themes, settings] = await Promise.all([
      window.glasswave.themes.list(),
      window.glasswave.settings.get()
    ]);
    set({
      themes,
      settings,
      activeMoodId: settings.activeMoodId,
      activeTheme: themes.find((theme) => theme.id === settings.activeThemeId) ?? themes[0] ?? null
    });
  },
  saveTheme: async (theme) => {
    const saved = await window.glasswave.themes.save(theme);
    const settings = await window.glasswave.settings.update({ activeThemeId: saved.id });
    set((state) => ({
      settings,
      activeTheme: saved,
      themes: [saved, ...state.themes.filter((item) => item.id !== saved.id)]
    }));
  },
  setMood: async (moodId) => {
    const settings = await window.glasswave.settings.update({ activeMoodId: moodId });
    const mood = moodProfiles.find((item) => item.id === moodId);
    const activeTheme = get().activeTheme;
    set({
      settings,
      activeMoodId: moodId,
      activeTheme:
        mood && activeTheme
          ? {
              ...activeTheme,
              accentColor: mood.accentColor,
              visualizerType: mood.visualizerType,
              animationSpeed: mood.animationSpeed,
              layoutDensity: mood.layoutDensity
            }
          : activeTheme
    });
  },
  applyLiveTheme: (theme) => set({ activeTheme: theme })
}));
