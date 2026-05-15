import { contextBridge, ipcRenderer } from 'electron';
import type {
  AppSettings,
  GlassWaveApi,
  LibraryFilters,
  MiniPlayerMode,
  SaveFocusSessionInput,
  SaveLyricsInput,
  SavePlaylistInput,
  SaveThemeInput,
  SongId,
  ThemeId
} from '../shared/types';

const invoke = <T>(channel: string, payload?: unknown): Promise<T> =>
  ipcRenderer.invoke(channel, payload) as Promise<T>;

const api: GlassWaveApi = {
  library: {
    chooseAndScanFolder: () => invoke('library:choose-and-scan-folder'),
    scanFolder: (folderPath: string) => invoke('library:scan-folder', { folderPath }),
    listSongs: (filters?: LibraryFilters) => invoke('library:list-songs', filters ?? {}),
    getStats: () => invoke('library:get-stats'),
    getSong: (songId: SongId) => invoke('library:get-song', { songId }),
    toggleFavorite: (songId: SongId) => invoke('library:toggle-favorite', { songId }),
    markPlayed: (songId: SongId) => invoke('library:mark-played', { songId })
  },
  media: {
    urlForSong: (songId: SongId) => invoke('media:url-for-song', { songId })
  },
  playlists: {
    list: () => invoke('playlists:list'),
    get: (playlistId: string) => invoke('playlists:get', { playlistId }),
    save: (playlist: SavePlaylistInput) => invoke('playlists:save', playlist),
    remove: (playlistId: string) => invoke('playlists:remove', { playlistId })
  },
  themes: {
    list: () => invoke('themes:list'),
    save: (theme: SaveThemeInput) => invoke('themes:save', theme),
    remove: (themeId: ThemeId) => invoke('themes:remove', { themeId })
  },
  lyrics: {
    get: (songId: SongId) => invoke('lyrics:get', { songId }),
    save: (input: SaveLyricsInput) => invoke('lyrics:save', input),
    importFile: (songId: SongId) => invoke('lyrics:import-file', { songId })
  },
  settings: {
    get: () => invoke('settings:get'),
    update: (settings: Partial<AppSettings>) => invoke('settings:update', settings)
  },
  focus: {
    list: () => invoke('focus:list'),
    save: (session: SaveFocusSessionInput) => invoke('focus:save', session)
  },
  window: {
    setMiniPlayer: (mode: MiniPlayerMode) => invoke('window:set-mini-player', { mode }),
    setAlwaysOnTop: (enabled: boolean) => invoke('window:set-always-on-top', { enabled }),
    minimize: () => invoke('window:minimize'),
    toggleMaximize: () => invoke('window:toggle-maximize'),
    close: () => invoke('window:close')
  }
};

contextBridge.exposeInMainWorld('glasswave', api);
