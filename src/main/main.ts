import { app, BrowserWindow, dialog, ipcMain, net, protocol } from 'electron';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { readFile } from 'node:fs/promises';
import {
  getLyrics,
  getLibraryStats,
  getPlaylist,
  getSettings,
  getSong,
  listFocusSessions,
  listPlaylists,
  listSongs,
  listThemes,
  markPlayed,
  removePlaylist,
  removeTheme,
  saveFocusSession,
  saveLyrics,
  savePlaylist,
  saveTheme,
  toggleFavorite,
  updateSettings
} from './services/database';
import { scanFolder } from './services/libraryScanner';
import {
  alwaysOnTopPayload,
  folderPayload,
  libraryFiltersPayload,
  miniPlayerPayload,
  playlistIdPayload,
  saveFocusSessionPayload,
  saveLyricsPayload,
  savePlaylistPayload,
  saveThemePayload,
  settingsUpdatePayload,
  songIdPayload,
  themeIdPayload
} from './services/ipcValidation';

protocol.registerSchemesAsPrivileged([
  {
    scheme: 'glasswave-media',
    privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true }
  }
]);

let mainWindow: BrowserWindow | null = null;

const createWindow = (): void => {
  mainWindow = new BrowserWindow({
    width: 1360,
    height: 860,
    minWidth: 760,
    minHeight: 560,
    title: 'GlassWave',
    backgroundColor: '#071417',
    vibrancy: process.platform === 'darwin' ? 'under-window' : undefined,
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    webPreferences: {
      preload: join(__dirname, '../preload/preload.mjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true
    }
  });

  if (process.env.ELECTRON_RENDERER_URL) {
    mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL);
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'));
  }
};

const registerProtocol = (): void => {
  protocol.handle('glasswave-media', async (request) => {
    const url = new URL(request.url);
    const songId = decodeURIComponent(url.hostname || url.pathname.replace('/', ''));
    const song = getSong(songId);
    if (!song) return new Response('Not found', { status: 404 });
    return net.fetch(pathToFileURL(song.filePath).toString());
  });
};

const registerIpc = (): void => {
  ipcMain.handle('library:choose-and-scan-folder', async () => {
    const window = BrowserWindow.getFocusedWindow() ?? mainWindow;
    const result = await dialog.showOpenDialog(window!, {
      properties: ['openDirectory'],
      title: 'Choose a music folder'
    });
    if (result.canceled || !result.filePaths[0]) return null;
    return scanFolder(result.filePaths[0]);
  });

  ipcMain.handle('library:scan-folder', async (_event, payload) => {
    const { folderPath } = folderPayload.parse(payload);
    return scanFolder(folderPath);
  });

  ipcMain.handle('library:list-songs', (_event, payload) => listSongs(libraryFiltersPayload.parse(payload)));
  ipcMain.handle('library:get-stats', () => getLibraryStats());

  ipcMain.handle('library:get-song', (_event, payload) => {
    const { songId } = songIdPayload.parse(payload);
    return getSong(songId);
  });

  ipcMain.handle('library:toggle-favorite', (_event, payload) => {
    const { songId } = songIdPayload.parse(payload);
    return toggleFavorite(songId);
  });

  ipcMain.handle('library:mark-played', (_event, payload) => {
    const { songId } = songIdPayload.parse(payload);
    markPlayed(songId);
  });

  ipcMain.handle('media:url-for-song', (_event, payload) => {
    const { songId } = songIdPayload.parse(payload);
    if (!getSong(songId)) throw new Error('Song not found');
    return `glasswave-media://${encodeURIComponent(songId)}`;
  });

  ipcMain.handle('playlists:list', () => listPlaylists());
  ipcMain.handle('playlists:get', (_event, payload) => {
    const { playlistId } = playlistIdPayload.parse(payload);
    return getPlaylist(playlistId);
  });
  ipcMain.handle('playlists:save', (_event, payload) => savePlaylist(savePlaylistPayload.parse(payload)));
  ipcMain.handle('playlists:remove', (_event, payload) => {
    const { playlistId } = playlistIdPayload.parse(payload);
    removePlaylist(playlistId);
  });

  ipcMain.handle('themes:list', () => listThemes());
  ipcMain.handle('themes:save', (_event, payload) => saveTheme(saveThemePayload.parse(payload)));
  ipcMain.handle('themes:remove', (_event, payload) => {
    const { themeId } = themeIdPayload.parse(payload);
    removeTheme(themeId);
  });

  ipcMain.handle('lyrics:get', (_event, payload) => {
    const { songId } = songIdPayload.parse(payload);
    return getLyrics(songId);
  });

  ipcMain.handle('lyrics:save', (_event, payload) => saveLyrics(saveLyricsPayload.parse(payload)));

  ipcMain.handle('lyrics:import-file', async (_event, payload) => {
    const { songId } = songIdPayload.parse(payload);
    const window = BrowserWindow.getFocusedWindow() ?? mainWindow;
    const result = await dialog.showOpenDialog(window!, {
      properties: ['openFile'],
      filters: [{ name: 'Lyrics files', extensions: ['lrc', 'txt'] }]
    });
    if (result.canceled || !result.filePaths[0]) return null;
    const rawText = await readFile(result.filePaths[0], 'utf8');
    return saveLyrics({ songId, rawText, source: result.filePaths[0].endsWith('.lrc') ? 'lrc-file' : 'manual' });
  });

  ipcMain.handle('settings:get', () => getSettings());
  ipcMain.handle('settings:update', (_event, payload) => updateSettings(settingsUpdatePayload.parse(payload)));

  ipcMain.handle('focus:list', () => listFocusSessions());
  ipcMain.handle('focus:save', (_event, payload) => saveFocusSession(saveFocusSessionPayload.parse(payload)));

  ipcMain.handle('window:set-mini-player', (_event, payload) => {
    const { mode } = miniPlayerPayload.parse(payload);
    if (!mainWindow) return;
    if (mode === 'mini') {
      mainWindow.setMinimumSize(390, 210);
      mainWindow.setSize(430, 230, true);
    } else {
      mainWindow.setMinimumSize(760, 560);
      mainWindow.setSize(1360, 860, true);
    }
  });

  ipcMain.handle('window:set-always-on-top', (_event, payload) => {
    const { enabled } = alwaysOnTopPayload.parse(payload);
    mainWindow?.setAlwaysOnTop(enabled, 'floating');
  });

  ipcMain.handle('window:minimize', () => {
    mainWindow?.minimize();
  });

  ipcMain.handle('window:toggle-maximize', () => {
    if (!mainWindow) return;
    if (mainWindow.isMaximized()) mainWindow.unmaximize();
    else mainWindow.maximize();
  });

  ipcMain.handle('window:close', () => {
    mainWindow?.close();
  });
};

app.whenReady().then(() => {
  registerProtocol();
  registerIpc();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
