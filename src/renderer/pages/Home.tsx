import type { LibraryStats, MoodId, Song, ThemeSettings } from '../../shared/types';
import { AudioEngine } from '../engine/AudioEngine';
import { LyricsCard } from '../components/LyricsCard';
import { MoodRoomPanel } from '../components/MoodRoomPanel';
import { OrbitalNowPlaying } from '../components/OrbitalNowPlaying';
import { QueueCard } from '../components/QueueCard';
import { RoomHeader } from '../components/RoomHeader';

export const Home = ({
  song,
  songs,
  stats,
  theme,
  activeMoodId,
  playing,
  time,
  duration,
  volume,
  engine,
  onPlay,
  onPlayPause,
  onSeek,
  onVolume,
  onFavorite,
  onNext,
  onPrevious,
  onShuffle,
  onRepeat,
  shuffle,
  repeat,
  onMood,
  onEditLyrics
}: {
  song: Song | null;
  songs: Song[];
  stats: LibraryStats;
  theme: ThemeSettings | null;
  activeMoodId: MoodId;
  playing: boolean;
  time: number;
  duration: number;
  volume: number;
  engine: AudioEngine;
  onPlay: (song: Song) => void;
  onPlayPause: () => void;
  onSeek: (value: number) => void;
  onVolume: (value: number) => void;
  onFavorite: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onShuffle: () => void;
  onRepeat: () => void;
  shuffle: boolean;
  repeat: boolean;
  onMood: (mood: MoodId) => void;
  onEditLyrics: () => void;
}) => (
  <main className="home-dashboard">
    <section className="room-panel glass-panel">
      <RoomHeader stats={stats} />
      <OrbitalNowPlaying
        song={song}
        theme={theme}
        playing={playing}
        time={time}
        duration={duration}
        engine={engine}
        onPlayPause={onPlayPause}
        onSeek={onSeek}
        onFavorite={onFavorite}
        onNext={onNext}
        onPrevious={onPrevious}
        onShuffle={onShuffle}
        onRepeat={onRepeat}
        shuffle={shuffle}
        repeat={repeat}
        onEditLyrics={onEditLyrics}
      />
      <LyricsCard song={song} time={time} />
    </section>
    <div className="bottom-deck">
      <QueueCard songs={songs} onPlay={onPlay} />
      <MoodRoomPanel activeMoodId={activeMoodId} onMood={onMood} volume={volume} onVolume={onVolume} />
    </div>
  </main>
);
