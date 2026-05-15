import { Music2, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { LibraryStats, Song } from '../../shared/types';

export const Library = ({
  songs,
  stats,
  isLoading,
  isScanning,
  scanMessage,
  error,
  onScan,
  onPlay,
  query,
  onQueryChange
}: {
  songs: Song[];
  stats: LibraryStats;
  isLoading: boolean;
  isScanning: boolean;
  scanMessage: string;
  error: string;
  onScan: () => void;
  onPlay: (song: Song) => void;
  query?: string;
  onQueryChange?: (query: string) => void;
}) => {
  const [localQuery, setLocalQuery] = useState('');
  const activeQuery = query ?? localQuery;
  const setActiveQuery = onQueryChange ?? setLocalQuery;
  const filteredSongs = useMemo(() => {
    const normalized = activeQuery.trim().toLowerCase();
    if (!normalized) return songs;
    return songs.filter((song) =>
      [song.title, song.artist, song.album].some((value) => value.toLowerCase().includes(normalized))
    );
  }, [activeQuery, songs]);

  return (
    <main className="glass-panel page-panel">
      <div className="page-head">
        <div>
          <h2>Library</h2>
          <p>{stats.songCount} local tracks indexed from {stats.folderCount} folders</p>
        </div>
        <button className="primary-button" type="button" onClick={onScan} disabled={isScanning}>
          {isScanning ? 'Scanning...' : 'Scan folder'}
        </button>
      </div>
      <label className="search-box">
        <Search size={18} />
        <input
          value={activeQuery}
          aria-label="Search local songs, artists, albums"
          onChange={(event) => setActiveQuery(event.currentTarget.value)}
        />
      </label>
      {isLoading ? <p className="status-copy">Loading local library...</p> : null}
      {scanMessage ? <p className="status-copy">{scanMessage}</p> : null}
      {error ? <p className="status-copy error-copy">{error}</p> : null}
      <div className="library-table-wrap">
        {filteredSongs.length ? (
          <table className="library-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Artist</th>
                <th>Album</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              {filteredSongs.map((song) => (
                <tr
                  key={song.id}
                  className="track-table-row"
                  tabIndex={0}
                  onClick={() => onPlay(song)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') onPlay(song);
                  }}
                >
                  <td>{song.title}</td>
                  <td>{song.artist}</td>
                  <td>{song.album}</td>
                  <td>{format(song.duration)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <Music2 size={42} />
            <h3>{songs.length ? 'No songs match that search' : 'No local music scanned yet'}</h3>
            <p>
              {songs.length
                ? 'Try a different title, artist, or album.'
                : 'Choose a music folder to build your private local library.'}
            </p>
            {!songs.length ? (
              <button className="primary-button" type="button" onClick={onScan} disabled={isScanning}>
                Scan folder
              </button>
            ) : null}
          </div>
        )}
      </div>
    </main>
  );
};

const format = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60)
    .toString()
    .padStart(2, '0')}`;
