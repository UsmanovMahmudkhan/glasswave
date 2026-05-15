import { Heart, ListMusic, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Playlist, PlaylistDetails, Song } from '../../shared/types';
import fallbackAlbum from '../assets/fallback-album-room.png';

export const Playlists = ({ songs, onPlay }: { songs: Song[]; onPlay: (song: Song) => void }) => {
  const [showComposer, setShowComposer] = useState(false);
  const [playlistName, setPlaylistName] = useState('');
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [selectedPlaylist, setSelectedPlaylist] = useState<PlaylistDetails | null>(null);
  const [isLoading, setLoading] = useState(true);
  const [isSaving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [saveError, setSaveError] = useState('');
  const favorites = songs.filter((song) => song.favorite);
  const recent = songs.filter((song) => song.lastPlayedAt).slice(0, 8);
  const displaySongs = favorites.length ? favorites : recent.length ? recent : songs.slice(0, 8);

  useEffect(() => {
    window.glasswave.playlists
      .list()
      .then(setPlaylists)
      .catch((error: unknown) => setSaveError(error instanceof Error ? error.message : 'Unable to load playlists.'))
      .finally(() => setLoading(false));
  }, []);

  const savePlaylist = async () => {
    setMessage('');
    setSaveError('');
    const name = playlistName.trim();
    if (!name) {
      setSaveError('Playlist name is required.');
      return;
    }
    if (!displaySongs.length) {
      setSaveError('Scan tracks before creating a playlist.');
      return;
    }
    setSaving(true);
    try {
      const saved = await window.glasswave.playlists.save({
        name,
        songIds: displaySongs.map((song) => song.id)
      });
      setPlaylists((items) => [saved, ...items.filter((item) => item.id !== saved.id)]);
      setPlaylistName('');
      setShowComposer(false);
      setMessage(`Saved "${saved.name}" with ${saved.songCount} tracks.`);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Failed to save playlist.');
    } finally {
      setSaving(false);
    }
  };

  const openPlaylist = async (playlistId: string) => {
    setMessage('');
    setSaveError('');
    try {
      const details = await window.glasswave.playlists.get(playlistId);
      setSelectedPlaylist(details);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Unable to open playlist.');
    }
  };

  const deletePlaylist = async (playlistId: string) => {
    setMessage('');
    setSaveError('');
    try {
      await window.glasswave.playlists.remove(playlistId);
      setPlaylists((items) => items.filter((item) => item.id !== playlistId));
      setSelectedPlaylist((current) => (current?.id === playlistId ? null : current));
      setMessage('Playlist deleted.');
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Unable to delete playlist.');
    }
  };

  return (
    <main className="playlist-page">
      <section className="glass-panel playlist-hero">
        <div>
          <p className="eyebrow">Private playlists</p>
          <h2>Playlists</h2>
          <p>Build listening sets without accounts, uploads, or external services.</p>
        </div>
        <button className="primary-button" type="button" onClick={() => setShowComposer((value) => !value)}>
          <Plus size={17} />
          New playlist
        </button>
      </section>

      {showComposer ? (
        <section className="glass-panel playlist-composer">
          <label className="field">
            <span>Playlist name</span>
            <input
              value={playlistName}
              onChange={(event) => setPlaylistName(event.currentTarget.value)}
              aria-label="Playlist name"
              disabled={isSaving}
            />
          </label>
          <button
            className="primary-button"
            type="button"
            onClick={() => void savePlaylist()}
            disabled={isSaving || !displaySongs.length}
          >
            {isSaving ? 'Saving...' : 'Save with visible tracks'}
          </button>
          {saveError ? <p className="status-copy error-copy">{saveError}</p> : null}
        </section>
      ) : null}
      {message ? <p className="status-copy">{message}</p> : null}
      {isLoading ? <p className="status-copy">Loading playlists...</p> : null}

      <section className="playlist-grid">
        <article className="glass-panel playlist-card">
          <Heart size={24} />
          <h3>Favorites</h3>
          <p>{favorites.length} saved tracks</p>
        </article>
        <article className="glass-panel playlist-card">
          <ListMusic size={24} />
          <h3>Recently Played</h3>
          <p>{recent.length} recent tracks</p>
        </article>
      </section>

      {playlists.length ? (
        <section className="glass-panel playlist-list saved-playlists">
          <header>
            <h3>Saved Playlists</h3>
            <span>{playlists.length} lists</span>
          </header>
          <div className="playlist-rows">
            {playlists.map((playlist) => (
              <button
                key={playlist.id}
                type="button"
                className="playlist-row"
                onClick={() => void openPlaylist(playlist.id)}
              >
                <ListMusic size={20} />
                <span>{playlist.name}</span>
                <small>{playlist.songCount} tracks</small>
                <time>{new Date(playlist.updatedAt).toLocaleDateString()}</time>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {selectedPlaylist ? (
        <section className="glass-panel playlist-list saved-playlists">
          <header>
            <h3>{selectedPlaylist.name}</h3>
            <button
              type="button"
              className="secondary-button"
              onClick={() => void deletePlaylist(selectedPlaylist.id)}
            >
              <Trash2 size={16} />
              Delete
            </button>
          </header>
          {selectedPlaylist.songs.length ? (
            <div className="playlist-rows">
              {selectedPlaylist.songs.map((song) => (
                <button key={song.id} type="button" className="playlist-row" onClick={() => onPlay(song)}>
                  <img src={song.coverDataUrl ?? fallbackAlbum} alt="" />
                  <span>{song.title}</span>
                  <small>{song.artist}</small>
                  <time>{format(song.duration)}</time>
                </button>
              ))}
            </div>
          ) : (
            <div className="empty-state compact">This playlist has no tracks.</div>
          )}
        </section>
      ) : null}

      <section className="glass-panel playlist-list">
        <header>
          <h3>{favorites.length ? 'Favorite Songs' : 'Starter Queue'}</h3>
          <span>{displaySongs.length} tracks</span>
        </header>
        {displaySongs.length ? (
          <div className="playlist-rows">
            {displaySongs.map((song) => (
              <button key={song.id} type="button" className="playlist-row" onClick={() => onPlay(song)}>
                <img src={song.coverDataUrl ?? fallbackAlbum} alt="" />
                <span>{song.title}</span>
                <small>{song.artist}</small>
                <time>{format(song.duration)}</time>
              </button>
            ))}
          </div>
        ) : (
          <div className="empty-state compact">
            <ListMusic size={34} />
            <h3>No playlist tracks yet</h3>
            <p>Scan a folder and favorite songs to populate this view.</p>
          </div>
        )}
      </section>
    </main>
  );
};

const format = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60)
    .toString()
    .padStart(2, '0')}`;
