import { useState } from 'react';
import { AlignJustify, AudioLines } from 'lucide-react';
import fallbackAlbum from '../assets/fallback-album-room.png';
import type { Song } from '../../shared/types';

export const QueueCard = ({ songs, onPlay }: { songs: Song[]; onPlay: (song: Song) => void }) => {
  const [cleared, setCleared] = useState(false);
  const availableSongs = cleared ? [] : songs;
  const visibleSongs = availableSongs.slice(0, 5);
  return (
    <section className="queue-card glass-panel">
      <header>
        <h3>Queue ({availableSongs.length})</h3>
        <button type="button" onClick={() => setCleared(true)} disabled={!availableSongs.length}>
          Clear
        </button>
      </header>
      <div className="queue-list">
        {visibleSongs.length
          ? visibleSongs.map((song, index) => (
              <button key={song.id} type="button" className="queue-row" onClick={() => onPlay(song)}>
                <img src={song.coverDataUrl ?? fallbackAlbum} alt="" />
                <span className="queue-title">{song.title}</span>
                <span className="queue-artist">{song.artist}</span>
                {index === 0 ? <AudioLines size={17} className="text-[var(--cyan)]" /> : <span>{format(song.duration)}</span>}
                <AlignJustify size={16} className="text-white/44" />
              </button>
            ))
          : <div className="queue-empty">{cleared ? 'Queue cleared for this session.' : 'No scanned tracks are queued yet.'}</div>}
      </div>
    </section>
  );
};

const format = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60)
    .toString()
    .padStart(2, '0')}`;
