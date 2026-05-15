import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { AmbientSound, MoodId, ThemeSettings } from '../shared/types';
import { moodProfiles } from '../shared/moods';
import { GlassShell } from './components/GlassShell';
import type { ScreenId } from './components/Sidebar';
import { usePlayer } from './engine/usePlayer';
import { Home } from './pages/Home';
import { Library } from './pages/Library';
import { MoodRooms } from './pages/MoodRooms';
import { Lyrics } from './pages/Lyrics';
import { ThemeEditor } from './pages/ThemeEditor';
import { Focus } from './pages/Focus';
import { Settings } from './pages/Settings';
import { Playlists } from './pages/Playlists';
import { useLibraryStore } from './store/libraryStore';
import { useThemeStore } from './store/themeStore';

export const App = () => {
  const [screen, setScreen] = useState<ScreenId>('home');
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const { songs, stats, selectedSong, isScanning, isLoading, scanMessage, error, loadSongs, chooseAndScan, selectSong, toggleFavorite } =
    useLibraryStore();
  const { activeTheme, activeMoodId, settings, load, setMood, applyLiveTheme, saveTheme } = useThemeStore();
  const player = usePlayer(activeMoodId);

  useEffect(() => {
    load();
    loadSongs();
  }, [load, loadSongs]);

  const mood = useMemo(
    () => moodProfiles.find((profile) => profile.id === activeMoodId) ?? moodProfiles[0],
    [activeMoodId]
  );
  const displayTheme: ThemeSettings = useMemo(
    () =>
      activeTheme ?? {
        id: 'renderer-reference-fallback',
        name: 'GlassWave Reference',
        accentColor: '#72edff',
        backgroundA: '#06111a',
        backgroundB: '#09283a',
        backgroundC: '#0a3142',
        glassBlur: 24,
        glassOpacity: 0.18,
        borderGlow: 0.6,
        shadowIntensity: 0.72,
        animationSpeed: 0.85,
        cornerRadius: 18,
        visualizerType: 'circular-orbit',
        layoutDensity: 'comfortable',
        fontSize: 15,
        colorPreference: 'dark',
        createdAt: new Date(0).toISOString(),
        updatedAt: new Date(0).toISOString()
      },
    [activeTheme]
  );

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent', displayTheme.accentColor);
    root.style.setProperty('--bg-a', displayTheme.backgroundA);
    root.style.setProperty('--bg-b', displayTheme.backgroundB);
    root.style.setProperty('--bg-c', displayTheme.backgroundC);
    root.style.setProperty('--glass-blur', `${displayTheme.glassBlur}px`);
    root.style.setProperty('--glass-opacity', String(displayTheme.glassOpacity));
    root.style.setProperty('--border-glow', String(displayTheme.borderGlow));
    root.style.setProperty('--shadow-strength', String(displayTheme.shadowIntensity));
    root.style.setProperty('--corner-radius', `${displayTheme.cornerRadius}px`);
    root.style.setProperty('--ui-font-size', `${displayTheme.fontSize}px`);
    root.dataset.reducedMotion = settings?.reducedMotion ? 'true' : 'false';
  }, [displayTheme, settings?.reducedMotion]);

  const playSong = async (song = selectedSong) => {
    if (!song) return;
    selectSong(song);
    await player.play(song);
  };

  const playAtOffset = async (offset: 1 | -1) => {
    const queue = songs.length ? songs : selectedSong ? [selectedSong] : [];
    if (!queue.length) return;
    const currentIndex = Math.max(
      0,
      queue.findIndex((song) => song.id === selectedSong?.id)
    );
    const nextIndex = shuffle
      ? Math.floor(Math.random() * queue.length)
      : (currentIndex + offset + queue.length) % queue.length;
    await playSong(queue[nextIndex]);
  };

  useEffect(() => {
    const handleEnded = () => {
      if (repeat) {
        player.seek(0);
        void player.play();
        return;
      }
      void playAtOffset(1);
    };
    player.engine.audio.addEventListener('ended', handleEnded);
    return () => player.engine.audio.removeEventListener('ended', handleEnded);
  }, [player.engine.audio, repeat, shuffle, songs, selectedSong]);

  const togglePlay = async () => {
    if (!selectedSong) return;
    if (player.isPlaying) player.pause();
    else await playSong();
  };

  const updateMood = async (nextMood: MoodId) => {
    await setMood(nextMood);
  };

  const setAmbient = (sound: AmbientSound | null) => {
    if (!sound) player.ambient.stop();
    else player.ambient.start(sound, mood.ambientVolume);
  };

  const setWindowMode = async (mode: 'full' | 'mini') => {
    await window.glasswave.window.setMiniPlayer(mode);
    if (mode === 'mini') document.documentElement.dataset.windowMode = 'mini';
    else delete document.documentElement.dataset.windowMode;
  };

  return (
    <GlassShell
      active={screen}
      onChange={setScreen}
      searchQuery={globalSearch}
      onSearchQuery={setGlobalSearch}
      onSearchSubmit={() => setScreen('library')}
      stats={stats}
      song={selectedSong}
      playing={player.isPlaying}
      time={player.time}
      duration={player.duration || selectedSong?.duration || 0}
      onPlayPause={togglePlay}
      onSeek={player.seek}
      onNext={() => void playAtOffset(1)}
      onPrevious={() => void playAtOffset(-1)}
      onExpand={() => void setWindowMode('full')}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.99 }}
          transition={{ duration: settings?.reducedMotion ? 0.01 : 0.22 }}
          className="h-full"
        >
          {screen === 'home' && (
            <Home
              song={selectedSong}
              songs={songs}
              stats={stats}
              theme={displayTheme}
              activeMoodId={activeMoodId}
              playing={player.isPlaying}
              time={player.time}
              duration={player.duration || selectedSong?.duration || 0}
              volume={player.volume}
              engine={player.engine}
              onPlay={playSong}
              onPlayPause={togglePlay}
              onSeek={player.seek}
              onVolume={player.setVolume}
              onFavorite={() => {
                if (selectedSong) void toggleFavorite(selectedSong.id);
              }}
              onNext={() => void playAtOffset(1)}
              onPrevious={() => void playAtOffset(-1)}
              onShuffle={() => setShuffle((value) => !value)}
              onRepeat={() => setRepeat((value) => !value)}
              shuffle={shuffle}
              repeat={repeat}
              onMood={updateMood}
              onEditLyrics={() => setScreen('lyrics')}
            />
          )}
          {screen === 'library' && (
            <Library
              songs={songs}
              stats={stats}
              isLoading={isLoading}
              isScanning={isScanning}
              scanMessage={scanMessage}
              error={error}
              onScan={chooseAndScan}
              onPlay={playSong}
              query={globalSearch}
              onQueryChange={setGlobalSearch}
            />
          )}
          {screen === 'playlists' && (
            <Playlists songs={songs} onPlay={playSong} />
          )}
          {screen === 'moods' && <MoodRooms activeMoodId={activeMoodId} onMood={updateMood} />}
          {screen === 'lyrics' && <Lyrics song={selectedSong} time={player.time} />}
          {screen === 'theme' && (
            <ThemeEditor theme={displayTheme} onChange={applyLiveTheme} onSave={saveTheme} />
          )}
          {screen === 'focus' && (
            <Focus onAmbient={setAmbient} onAmbientVolume={(volume) => player.ambient.setVolume(volume)} />
          )}
          {screen === 'settings' && <Settings onWindowMode={(mode) => void setWindowMode(mode)} />}
        </motion.div>
      </AnimatePresence>
    </GlassShell>
  );
};
