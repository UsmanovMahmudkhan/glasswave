import { create } from 'zustand';
import type { LibraryStats, Song } from '../../shared/types';

interface LibraryState {
  songs: Song[];
  stats: LibraryStats;
  selectedSong: Song | null;
  isScanning: boolean;
  isLoading: boolean;
  scanMessage: string;
  error: string;
  loadSongs: () => Promise<void>;
  loadStats: () => Promise<void>;
  chooseAndScan: () => Promise<void>;
  selectSong: (song: Song) => void;
  toggleFavorite: (songId: string) => Promise<void>;
}

const emptyStats: LibraryStats = {
  songCount: 0,
  favoriteCount: 0,
  folderCount: 0,
  totalBytes: 0,
  totalDuration: 0
};

export const useLibraryStore = create<LibraryState>((set, get) => ({
  songs: [],
  stats: emptyStats,
  selectedSong: null,
  isScanning: false,
  isLoading: false,
  scanMessage: '',
  error: '',
  loadSongs: async () => {
    set({ isLoading: true, error: '' });
    try {
      const [songs, stats] = await Promise.all([
        window.glasswave.library.listSongs(),
        window.glasswave.library.getStats()
      ]);
      set((state) => ({
        songs,
        stats,
        selectedSong: state.selectedSong
          ? songs.find((song) => song.id === state.selectedSong?.id) ?? songs[0] ?? null
          : songs[0] ?? null
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unable to load the local music library.' });
    } finally {
      set({ isLoading: false });
    }
  },
  loadStats: async () => {
    const stats = await window.glasswave.library.getStats();
    set({ stats });
  },
  chooseAndScan: async () => {
    set({ isScanning: true, scanMessage: 'Scanning your local music folder...', error: '' });
    try {
      const result = await window.glasswave.library.chooseAndScanFolder();
      if (result) {
        const failedCopy = result.failed.length ? ` ${result.failed.length} files could not be imported.` : '';
        set({ scanMessage: `Imported ${result.imported} tracks from ${result.scanned} files.${failedCopy}` });
        await get().loadSongs();
      } else {
        set({ scanMessage: 'Scan canceled.' });
      }
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Folder scan failed.' });
    } finally {
      set({ isScanning: false });
    }
  },
  selectSong: (song) => set({ selectedSong: song }),
  toggleFavorite: async (songId) => {
    const favorite = await window.glasswave.library.toggleFavorite(songId);
    set((state) => ({
      songs: state.songs.map((song) => (song.id === songId ? { ...song, favorite } : song)),
      selectedSong:
        state.selectedSong?.id === songId ? { ...state.selectedSong, favorite } : state.selectedSong,
      stats: {
        ...state.stats,
        favoriteCount: Math.max(0, state.stats.favoriteCount + (favorite ? 1 : -1))
      }
    }));
  }
}));
