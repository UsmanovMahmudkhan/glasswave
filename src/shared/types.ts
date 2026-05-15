export type SongId = string;
export type ThemeId = string;
export type MoodId =
  | 'chill'
  | 'focus'
  | 'night'
  | 'energy'
  | 'retro'
  | 'deep-work'
  | 'rain-room'
  | 'space-room';

export type VisualizerType =
  | 'glass-bars'
  | 'circular-orbit'
  | 'liquid-wave'
  | 'particle-field'
  | 'retro-cassette'
  | 'minimal-pulse'
  | 'space-spectrum'
  | 'rain-ripple';

export type LayoutDensity = 'compact' | 'comfortable' | 'cinematic';

export interface Song {
  id: SongId;
  title: string;
  artist: string;
  album: string;
  duration: number;
  fileSize: number;
  fileFormat: string;
  filePath: string;
  folderPath: string;
  coverDataUrl?: string;
  trackNo?: number;
  year?: number;
  mood?: MoodId;
  favorite: boolean;
  playCount: number;
  lastPlayedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  songCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface PlaylistDetails extends Playlist {
  songs: Song[];
}

export interface ThemeSettings {
  id: ThemeId;
  name: string;
  accentColor: string;
  backgroundA: string;
  backgroundB: string;
  backgroundC: string;
  glassBlur: number;
  glassOpacity: number;
  borderGlow: number;
  shadowIntensity: number;
  animationSpeed: number;
  cornerRadius: number;
  visualizerType: VisualizerType;
  layoutDensity: LayoutDensity;
  fontSize: number;
  colorPreference: 'dark' | 'light' | 'system';
  isDefault?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MoodProfile {
  id: MoodId;
  name: string;
  background: string;
  accentColor: string;
  glassIntensity: number;
  visualizerType: VisualizerType;
  animationSpeed: number;
  layoutDensity: LayoutDensity;
  eqPreset: EqualizerPreset;
  ambientSound?: AmbientSound;
  ambientVolume: number;
}

export interface EqualizerPreset {
  lowShelfGain: number;
  midGain: number;
  highShelfGain: number;
}

export type AmbientSound =
  | 'rain'
  | 'cafe'
  | 'ocean'
  | 'forest'
  | 'fireplace'
  | 'vinyl'
  | 'white-noise';

export interface LyricsLine {
  time: number | null;
  text: string;
}

export interface LyricsRecord {
  id: string;
  songId: SongId;
  source: 'manual' | 'lrc-file';
  rawText: string;
  parsedLines: LyricsLine[];
  createdAt: string;
  updatedAt: string;
}

export interface FocusSession {
  id: string;
  startedAt: string;
  endedAt?: string;
  plannedMinutes: number;
  completedMinutes: number;
  mode: 'pomodoro' | 'deep-work';
  breakFadeEnabled: boolean;
}

export interface ScanResult {
  folderPath: string;
  scanned: number;
  imported: number;
  skipped: number;
  failed: Array<{ filePath: string; reason: string }>;
}

export interface LibraryStats {
  songCount: number;
  favoriteCount: number;
  folderCount: number;
  totalBytes: number;
  totalDuration: number;
}

export interface LibraryFilters {
  query?: string;
  artist?: string;
  album?: string;
  mood?: MoodId;
  favorite?: boolean;
  recentlyPlayed?: boolean;
}

export interface AppSettings {
  libraryFolders: string[];
  alwaysOnTopMiniPlayer: boolean;
  reducedMotion: boolean;
  privacyStatementAccepted: boolean;
  activeThemeId: ThemeId;
  activeMoodId: MoodId;
}

export interface SaveLyricsInput {
  songId: SongId;
  rawText: string;
  source: 'manual' | 'lrc-file';
}

export interface SaveThemeInput
  extends Omit<ThemeSettings, 'id' | 'createdAt' | 'updatedAt' | 'isDefault'> {
  id?: ThemeId;
}

export interface SavePlaylistInput {
  id?: string;
  name: string;
  description?: string;
  songIds: SongId[];
}

export interface SaveFocusSessionInput {
  startedAt: string;
  endedAt: string;
  plannedMinutes: number;
  completedMinutes: number;
  mode: FocusSession['mode'];
  breakFadeEnabled: boolean;
}

export type MiniPlayerMode = 'full' | 'mini';

export interface GlassWaveApi {
  library: {
    chooseAndScanFolder: () => Promise<ScanResult | null>;
    scanFolder: (folderPath: string) => Promise<ScanResult>;
    listSongs: (filters?: LibraryFilters) => Promise<Song[]>;
    getStats: () => Promise<LibraryStats>;
    getSong: (songId: SongId) => Promise<Song | null>;
    toggleFavorite: (songId: SongId) => Promise<boolean>;
    markPlayed: (songId: SongId) => Promise<void>;
  };
  media: {
    urlForSong: (songId: SongId) => Promise<string>;
  };
  playlists: {
    list: () => Promise<Playlist[]>;
    get: (playlistId: string) => Promise<PlaylistDetails | null>;
    save: (playlist: SavePlaylistInput) => Promise<Playlist>;
    remove: (playlistId: string) => Promise<void>;
  };
  themes: {
    list: () => Promise<ThemeSettings[]>;
    save: (theme: SaveThemeInput) => Promise<ThemeSettings>;
    remove: (themeId: ThemeId) => Promise<void>;
  };
  lyrics: {
    get: (songId: SongId) => Promise<LyricsRecord | null>;
    save: (input: SaveLyricsInput) => Promise<LyricsRecord>;
    importFile: (songId: SongId) => Promise<LyricsRecord | null>;
  };
  settings: {
    get: () => Promise<AppSettings>;
    update: (settings: Partial<AppSettings>) => Promise<AppSettings>;
  };
  focus: {
    list: () => Promise<FocusSession[]>;
    save: (session: SaveFocusSessionInput) => Promise<FocusSession>;
  };
  window: {
    setMiniPlayer: (mode: MiniPlayerMode) => Promise<void>;
    setAlwaysOnTop: (enabled: boolean) => Promise<void>;
    minimize: () => Promise<void>;
    toggleMaximize: () => Promise<void>;
    close: () => Promise<void>;
  };
}
