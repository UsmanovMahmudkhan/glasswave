import { app } from 'electron';
import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { nanoid } from 'nanoid';
import { moodProfiles } from '../../shared/moods';
import type {
  AppSettings,
  FocusSession,
  LibraryFilters,
  LibraryStats,
  LyricsRecord,
  Playlist,
  PlaylistDetails,
  SaveFocusSessionInput,
  SaveLyricsInput,
  SavePlaylistInput,
  SaveThemeInput,
  Song,
  SongId,
  ThemeSettings
} from '../../shared/types';
import { parseLyrics } from './lyricsParser';

const now = () => new Date().toISOString();

let db: Database.Database | null = null;

export const getDb = (): Database.Database => {
  if (!db) {
    const dataDir = join(app.getPath('userData'), 'data');
    mkdirSync(dataDir, { recursive: true });
    db = new Database(join(dataDir, 'glasswave.sqlite'));
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    migrate(db);
    seedDefaults(db);
  }
  return db;
};

const migrate = (database: Database.Database): void => {
  database.exec(`
    CREATE TABLE IF NOT EXISTS artists (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS albums (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      artist_id TEXT,
      year INTEGER,
      cover_data_url TEXT,
      created_at TEXT NOT NULL,
      UNIQUE(title, artist_id),
      FOREIGN KEY (artist_id) REFERENCES artists(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS songs (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      artist_id TEXT,
      album_id TEXT,
      duration REAL NOT NULL DEFAULT 0,
      file_size INTEGER NOT NULL DEFAULT 0,
      file_format TEXT NOT NULL DEFAULT '',
      file_path TEXT NOT NULL UNIQUE,
      folder_path TEXT NOT NULL,
      cover_data_url TEXT,
      track_no INTEGER,
      year INTEGER,
      mood TEXT,
      favorite INTEGER NOT NULL DEFAULT 0,
      play_count INTEGER NOT NULL DEFAULT 0,
      last_played_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (artist_id) REFERENCES artists(id) ON DELETE SET NULL,
      FOREIGN KEY (album_id) REFERENCES albums(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS playlists (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS playlist_songs (
      playlist_id TEXT NOT NULL,
      song_id TEXT NOT NULL,
      position INTEGER NOT NULL,
      added_at TEXT NOT NULL,
      PRIMARY KEY (playlist_id, song_id),
      FOREIGN KEY (playlist_id) REFERENCES playlists(id) ON DELETE CASCADE,
      FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS recently_played (
      id TEXT PRIMARY KEY,
      song_id TEXT NOT NULL,
      played_at TEXT NOT NULL,
      FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS lyrics (
      id TEXT PRIMARY KEY,
      song_id TEXT NOT NULL UNIQUE,
      source TEXT NOT NULL,
      raw_text TEXT NOT NULL,
      parsed_json TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS themes (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      accent_color TEXT NOT NULL,
      background_a TEXT NOT NULL,
      background_b TEXT NOT NULL,
      background_c TEXT NOT NULL,
      glass_blur REAL NOT NULL,
      glass_opacity REAL NOT NULL,
      border_glow REAL NOT NULL,
      shadow_intensity REAL NOT NULL,
      animation_speed REAL NOT NULL,
      corner_radius REAL NOT NULL,
      visualizer_type TEXT NOT NULL,
      layout_density TEXT NOT NULL,
      font_size REAL NOT NULL,
      color_preference TEXT NOT NULL,
      is_default INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS mood_profiles (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      profile_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS focus_sessions (
      id TEXT PRIMARY KEY,
      started_at TEXT NOT NULL,
      ended_at TEXT,
      planned_minutes INTEGER NOT NULL,
      completed_minutes INTEGER NOT NULL DEFAULT 0,
      mode TEXT NOT NULL,
      break_fade_enabled INTEGER NOT NULL DEFAULT 1
    );

    CREATE INDEX IF NOT EXISTS idx_songs_title ON songs(title);
    CREATE INDEX IF NOT EXISTS idx_songs_file_path ON songs(file_path);
    CREATE INDEX IF NOT EXISTS idx_recently_played_song ON recently_played(song_id, played_at);
  `);

  const columns = new Set(
    database
      .prepare('PRAGMA table_info(songs)')
      .all()
      .map((column) => String((column as Record<string, unknown>).name))
  );
  if (!columns.has('file_size')) {
    database.exec('ALTER TABLE songs ADD COLUMN file_size INTEGER NOT NULL DEFAULT 0');
  }
  if (!columns.has('file_format')) {
    database.exec("ALTER TABLE songs ADD COLUMN file_format TEXT NOT NULL DEFAULT ''");
  }
};

const seedDefaults = (database: Database.Database): void => {
  const defaultTheme: ThemeSettings = {
    id: 'default-glasswave',
    name: 'GlassWave Aurora',
    accentColor: '#72f0dc',
    backgroundA: '#071417',
    backgroundB: '#123340',
    backgroundC: '#ff7f6e',
    glassBlur: 24,
    glassOpacity: 0.36,
    borderGlow: 0.42,
    shadowIntensity: 0.58,
    animationSpeed: 0.85,
    cornerRadius: 22,
    visualizerType: 'circular-orbit',
    layoutDensity: 'comfortable',
    fontSize: 15,
    colorPreference: 'dark',
    isDefault: true,
    createdAt: now(),
    updatedAt: now()
  };

  if (!database.prepare('SELECT id FROM themes WHERE id = ?').get(defaultTheme.id)) {
    database
      .prepare(
        `INSERT INTO themes VALUES (
          @id, @name, @accentColor, @backgroundA, @backgroundB, @backgroundC,
          @glassBlur, @glassOpacity, @borderGlow, @shadowIntensity, @animationSpeed,
          @cornerRadius, @visualizerType, @layoutDensity, @fontSize, @colorPreference,
          @isDefault, @createdAt, @updatedAt
        )`
      )
      .run({ ...defaultTheme, isDefault: 1 });
  }

  const insertMood = database.prepare(
    'INSERT OR REPLACE INTO mood_profiles (id, name, profile_json, updated_at) VALUES (?, ?, ?, ?)'
  );
  for (const mood of moodProfiles) insertMood.run(mood.id, mood.name, JSON.stringify(mood), now());

  const defaults: AppSettings = {
    libraryFolders: [],
    alwaysOnTopMiniPlayer: false,
    reducedMotion: false,
    privacyStatementAccepted: false,
    activeThemeId: defaultTheme.id,
    activeMoodId: 'chill'
  };
  const insertSetting = database.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)');
  for (const [key, value] of Object.entries(defaults)) {
    insertSetting.run(key, JSON.stringify(value));
  }
};

const mapSong = (row: Record<string, unknown>): Song => ({
  id: String(row.id),
  title: String(row.title),
  artist: String(row.artist ?? 'Unknown Artist'),
  album: String(row.album ?? 'Unknown Album'),
  duration: Number(row.duration ?? 0),
  fileSize: Number(row.file_size ?? 0),
  fileFormat: String(row.file_format ?? ''),
  filePath: String(row.file_path),
  folderPath: String(row.folder_path),
  coverDataUrl: row.cover_data_url ? String(row.cover_data_url) : undefined,
  trackNo: row.track_no ? Number(row.track_no) : undefined,
  year: row.year ? Number(row.year) : undefined,
  mood: row.mood ? (String(row.mood) as Song['mood']) : undefined,
  favorite: Number(row.favorite) === 1,
  playCount: Number(row.play_count ?? 0),
  lastPlayedAt: row.last_played_at ? String(row.last_played_at) : undefined,
  createdAt: String(row.created_at),
  updatedAt: String(row.updated_at)
});

export const upsertSong = (song: {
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
}): SongId => {
  const database = getDb();
  const timestamp = now();
  const artistId = upsertArtist(song.artist);
  const albumId = upsertAlbum(song.album, artistId, song.year, song.coverDataUrl);
  const existing = database.prepare('SELECT id FROM songs WHERE file_path = ?').get(song.filePath) as
    | { id: string }
    | undefined;
  const id = existing?.id ?? nanoid();

  database
    .prepare(
      `INSERT INTO songs (
        id, title, artist_id, album_id, duration, file_size, file_format, file_path, folder_path, cover_data_url,
        track_no, year, created_at, updated_at
      ) VALUES (
        @id, @title, @artistId, @albumId, @duration, @fileSize, @fileFormat, @filePath, @folderPath, @coverDataUrl,
        @trackNo, @year, @createdAt, @updatedAt
      )
      ON CONFLICT(file_path) DO UPDATE SET
        title = excluded.title,
        artist_id = excluded.artist_id,
        album_id = excluded.album_id,
        duration = excluded.duration,
        file_size = excluded.file_size,
        file_format = excluded.file_format,
        cover_data_url = excluded.cover_data_url,
        track_no = excluded.track_no,
        year = excluded.year,
        updated_at = excluded.updated_at`
    )
    .run({
      id,
      title: song.title,
      artistId,
      albumId,
      duration: song.duration,
      fileSize: song.fileSize,
      fileFormat: song.fileFormat,
      filePath: song.filePath,
      folderPath: song.folderPath,
      coverDataUrl: song.coverDataUrl ?? null,
      trackNo: song.trackNo ?? null,
      year: song.year ?? null,
      createdAt: timestamp,
      updatedAt: timestamp
    });

  return id;
};

const upsertArtist = (name: string): string => {
  const database = getDb();
  const normalized = name.trim() || 'Unknown Artist';
  const row = database.prepare('SELECT id FROM artists WHERE name = ?').get(normalized) as
    | { id: string }
    | undefined;
  if (row) return row.id;
  const id = nanoid();
  database.prepare('INSERT INTO artists (id, name, created_at) VALUES (?, ?, ?)').run(id, normalized, now());
  return id;
};

const upsertAlbum = (title: string, artistId: string, year?: number, coverDataUrl?: string): string => {
  const database = getDb();
  const normalized = title.trim() || 'Unknown Album';
  const row = database
    .prepare('SELECT id FROM albums WHERE title = ? AND artist_id = ?')
    .get(normalized, artistId) as { id: string } | undefined;
  if (row) return row.id;
  const id = nanoid();
  database
    .prepare(
      'INSERT INTO albums (id, title, artist_id, year, cover_data_url, created_at) VALUES (?, ?, ?, ?, ?, ?)'
    )
    .run(id, normalized, artistId, year ?? null, coverDataUrl ?? null, now());
  return id;
};

export const listSongs = (filters: LibraryFilters = {}): Song[] => {
  const database = getDb();
  const where: string[] = [];
  const params: Record<string, unknown> = {};

  if (filters.query) {
    where.push('(songs.title LIKE @query OR artists.name LIKE @query OR albums.title LIKE @query)');
    params.query = `%${filters.query}%`;
  }
  if (filters.artist) {
    where.push('artists.name = @artist');
    params.artist = filters.artist;
  }
  if (filters.album) {
    where.push('albums.title = @album');
    params.album = filters.album;
  }
  if (filters.mood) {
    where.push('songs.mood = @mood');
    params.mood = filters.mood;
  }
  if (filters.favorite) where.push('songs.favorite = 1');
  if (filters.recentlyPlayed) where.push('songs.last_played_at IS NOT NULL');

  const sql = `
    SELECT songs.*, artists.name AS artist, albums.title AS album
    FROM songs
    LEFT JOIN artists ON songs.artist_id = artists.id
    LEFT JOIN albums ON songs.album_id = albums.id
    ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
    ORDER BY COALESCE(songs.last_played_at, songs.updated_at) DESC
    LIMIT 500
  `;
  return database.prepare(sql).all(params).map((row) => mapSong(row as Record<string, unknown>));
};

export const getLibraryStats = (): LibraryStats => {
  const row = getDb()
    .prepare(
      `SELECT
        COUNT(*) AS song_count,
        COALESCE(SUM(favorite), 0) AS favorite_count,
        COUNT(DISTINCT folder_path) AS folder_count,
        COALESCE(SUM(file_size), 0) AS total_bytes,
        COALESCE(SUM(duration), 0) AS total_duration
       FROM songs`
    )
    .get() as Record<string, unknown>;
  return {
    songCount: Number(row.song_count ?? 0),
    favoriteCount: Number(row.favorite_count ?? 0),
    folderCount: Number(row.folder_count ?? 0),
    totalBytes: Number(row.total_bytes ?? 0),
    totalDuration: Number(row.total_duration ?? 0)
  };
};

export const getSong = (songId: SongId): Song | null => {
  const row = getDb()
    .prepare(
      `SELECT songs.*, artists.name AS artist, albums.title AS album
       FROM songs
       LEFT JOIN artists ON songs.artist_id = artists.id
       LEFT JOIN albums ON songs.album_id = albums.id
       WHERE songs.id = ?`
    )
    .get(songId) as Record<string, unknown> | undefined;
  return row ? mapSong(row) : null;
};

export const toggleFavorite = (songId: SongId): boolean => {
  const song = getSong(songId);
  if (!song) throw new Error('Song not found');
  const next = song.favorite ? 0 : 1;
  getDb().prepare('UPDATE songs SET favorite = ?, updated_at = ? WHERE id = ?').run(next, now(), songId);
  return next === 1;
};

export const markPlayed = (songId: SongId): void => {
  const timestamp = now();
  const database = getDb();
  database.prepare('UPDATE songs SET play_count = play_count + 1, last_played_at = ? WHERE id = ?').run(timestamp, songId);
  database
    .prepare('INSERT INTO recently_played (id, song_id, played_at) VALUES (?, ?, ?)')
    .run(nanoid(), songId, timestamp);
};

export const listPlaylists = (): Playlist[] =>
  getDb()
    .prepare(
      `SELECT playlists.*, COUNT(playlist_songs.song_id) AS song_count
       FROM playlists
       LEFT JOIN playlist_songs ON playlists.id = playlist_songs.playlist_id
       GROUP BY playlists.id
       ORDER BY playlists.updated_at DESC`
    )
    .all()
    .map((row) => ({
      id: String((row as Record<string, unknown>).id),
      name: String((row as Record<string, unknown>).name),
      description: (row as Record<string, unknown>).description
        ? String((row as Record<string, unknown>).description)
        : undefined,
      songCount: Number((row as Record<string, unknown>).song_count ?? 0),
      createdAt: String((row as Record<string, unknown>).created_at),
      updatedAt: String((row as Record<string, unknown>).updated_at)
    }));

export const getPlaylist = (playlistId: string): PlaylistDetails | null => {
  const playlist = listPlaylists().find((item) => item.id === playlistId);
  if (!playlist) return null;
  const songs = getDb()
    .prepare(
      `SELECT songs.*, artists.name AS artist, albums.title AS album
       FROM playlist_songs
       INNER JOIN songs ON songs.id = playlist_songs.song_id
       LEFT JOIN artists ON songs.artist_id = artists.id
       LEFT JOIN albums ON songs.album_id = albums.id
       WHERE playlist_songs.playlist_id = ?
       ORDER BY playlist_songs.position ASC`
    )
    .all(playlistId)
    .map((row) => mapSong(row as Record<string, unknown>));
  return { ...playlist, songs };
};

export const savePlaylist = (input: SavePlaylistInput): Playlist => {
  const database = getDb();
  const id = input.id ?? nanoid();
  const timestamp = now();
  database
    .prepare(
      `INSERT INTO playlists (id, name, description, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET name = excluded.name, description = excluded.description, updated_at = excluded.updated_at`
    )
    .run(id, input.name, input.description ?? null, timestamp, timestamp);
  database.prepare('DELETE FROM playlist_songs WHERE playlist_id = ?').run(id);
  const insert = database.prepare(
    'INSERT INTO playlist_songs (playlist_id, song_id, position, added_at) VALUES (?, ?, ?, ?)'
  );
  [...new Set(input.songIds)].forEach((songId, index) => insert.run(id, songId, index, timestamp));
  return listPlaylists().find((playlist) => playlist.id === id)!;
};

export const removePlaylist = (playlistId: string): void => {
  getDb().prepare('DELETE FROM playlists WHERE id = ?').run(playlistId);
};

export const getLyrics = (songId: SongId): LyricsRecord | null => {
  const row = getDb().prepare('SELECT * FROM lyrics WHERE song_id = ?').get(songId) as
    | Record<string, unknown>
    | undefined;
  if (!row) return null;
  return {
    id: String(row.id),
    songId: String(row.song_id),
    source: row.source as LyricsRecord['source'],
    rawText: String(row.raw_text),
    parsedLines: JSON.parse(String(row.parsed_json)),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at)
  };
};

export const saveLyrics = (input: SaveLyricsInput): LyricsRecord => {
  const database = getDb();
  const existing = getLyrics(input.songId);
  const id = existing?.id ?? nanoid();
  const timestamp = now();
  const parsed = parseLyrics(input.rawText);
  database
    .prepare(
      `INSERT INTO lyrics (id, song_id, source, raw_text, parsed_json, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(song_id) DO UPDATE SET
         source = excluded.source,
         raw_text = excluded.raw_text,
         parsed_json = excluded.parsed_json,
         updated_at = excluded.updated_at`
    )
    .run(id, input.songId, input.source, input.rawText, JSON.stringify(parsed), timestamp, timestamp);
  return getLyrics(input.songId)!;
};

export const listThemes = (): ThemeSettings[] =>
  getDb()
    .prepare('SELECT * FROM themes ORDER BY is_default DESC, updated_at DESC')
    .all()
    .map((row) => mapTheme(row as Record<string, unknown>));

export const saveTheme = (input: SaveThemeInput): ThemeSettings => {
  const database = getDb();
  const id = input.id ?? nanoid();
  const existing = database.prepare('SELECT created_at FROM themes WHERE id = ?').get(id) as
    | { created_at: string }
    | undefined;
  const timestamp = now();
  database
    .prepare(
      `INSERT INTO themes VALUES (
        @id, @name, @accentColor, @backgroundA, @backgroundB, @backgroundC,
        @glassBlur, @glassOpacity, @borderGlow, @shadowIntensity, @animationSpeed,
        @cornerRadius, @visualizerType, @layoutDensity, @fontSize, @colorPreference,
        0, @createdAt, @updatedAt
      )
      ON CONFLICT(id) DO UPDATE SET
        name = excluded.name,
        accent_color = excluded.accent_color,
        background_a = excluded.background_a,
        background_b = excluded.background_b,
        background_c = excluded.background_c,
        glass_blur = excluded.glass_blur,
        glass_opacity = excluded.glass_opacity,
        border_glow = excluded.border_glow,
        shadow_intensity = excluded.shadow_intensity,
        animation_speed = excluded.animation_speed,
        corner_radius = excluded.corner_radius,
        visualizer_type = excluded.visualizer_type,
        layout_density = excluded.layout_density,
        font_size = excluded.font_size,
        color_preference = excluded.color_preference,
        updated_at = excluded.updated_at`
    )
    .run({ ...input, id, createdAt: existing?.created_at ?? timestamp, updatedAt: timestamp });
  return listThemes().find((theme) => theme.id === id)!;
};

export const removeTheme = (themeId: string): void => {
  getDb().prepare('DELETE FROM themes WHERE id = ? AND is_default = 0').run(themeId);
};

const mapTheme = (row: Record<string, unknown>): ThemeSettings => ({
  id: String(row.id),
  name: String(row.name),
  accentColor: String(row.accent_color),
  backgroundA: String(row.background_a),
  backgroundB: String(row.background_b),
  backgroundC: String(row.background_c),
  glassBlur: Number(row.glass_blur),
  glassOpacity: Number(row.glass_opacity),
  borderGlow: Number(row.border_glow),
  shadowIntensity: Number(row.shadow_intensity),
  animationSpeed: Number(row.animation_speed),
  cornerRadius: Number(row.corner_radius),
  visualizerType: row.visualizer_type as ThemeSettings['visualizerType'],
  layoutDensity: row.layout_density as ThemeSettings['layoutDensity'],
  fontSize: Number(row.font_size),
  colorPreference: row.color_preference as ThemeSettings['colorPreference'],
  isDefault: Number(row.is_default) === 1,
  createdAt: String(row.created_at),
  updatedAt: String(row.updated_at)
});

export const getSettings = (): AppSettings => {
  const rows = getDb().prepare('SELECT key, value FROM settings').all() as Array<{ key: string; value: string }>;
  return Object.fromEntries(rows.map((row) => [row.key, JSON.parse(row.value)])) as AppSettings;
};

export const updateSettings = (settings: Partial<AppSettings>): AppSettings => {
  const database = getDb();
  const insert = database.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
  for (const [key, value] of Object.entries(settings)) insert.run(key, JSON.stringify(value));
  return getSettings();
};

const mapFocusSession = (row: Record<string, unknown>): FocusSession => ({
  id: String(row.id),
  startedAt: String(row.started_at),
  endedAt: row.ended_at ? String(row.ended_at) : undefined,
  plannedMinutes: Number(row.planned_minutes),
  completedMinutes: Number(row.completed_minutes ?? 0),
  mode: row.mode as FocusSession['mode'],
  breakFadeEnabled: Number(row.break_fade_enabled) === 1
});

export const listFocusSessions = (): FocusSession[] =>
  getDb()
    .prepare('SELECT * FROM focus_sessions ORDER BY started_at DESC LIMIT 20')
    .all()
    .map((row) => mapFocusSession(row as Record<string, unknown>));

export const saveFocusSession = (input: SaveFocusSessionInput): FocusSession => {
  const id = nanoid();
  getDb()
    .prepare(
      `INSERT INTO focus_sessions (
        id, started_at, ended_at, planned_minutes, completed_minutes, mode, break_fade_enabled
      ) VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      id,
      input.startedAt,
      input.endedAt,
      input.plannedMinutes,
      input.completedMinutes,
      input.mode,
      input.breakFadeEnabled ? 1 : 0
    );
  return listFocusSessions().find((session) => session.id === id)!;
};
