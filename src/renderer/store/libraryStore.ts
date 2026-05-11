import { create } from 'zustand';
import type { Song } from '../../shared/types';

interface LibraryState {
  songs: Song[];
  selectedSong: Song | null;
  isScanning: boolean;
  scanMessage: string;
  loadSongs: () => Promise<void>;
  chooseAndScan: () => Promise<void>;
  selectSong: (song: Song) => void;
  toggleFavorite: (songId: string) => Promise<void>;
}

export const useLibraryStore = create<LibraryState>((set, get) => ({
  songs: [],
  selectedSong: null,
  isScanning: false,
  scanMessage: '',
  loadSongs: async () => {
    const songs = await window.glasswave.library.listSongs();
    set((state) => ({ songs, selectedSong: state.selectedSong ?? songs[0] ?? null }));
  },
  chooseAndScan: async () => {
    set({ isScanning: true, scanMessage: 'Scanning your local music folder...' });
    try {
      const result = await window.glasswave.library.chooseAndScanFolder();
      if (result) {
        set({ scanMessage: `Imported ${result.imported} tracks from ${result.scanned} files.` });
        await get().loadSongs();
      } else {
        set({ scanMessage: 'Scan canceled.' });
      }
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
        state.selectedSong?.id === songId ? { ...state.selectedSong, favorite } : state.selectedSong
    }));
  }
}));
