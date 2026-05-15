import fg from 'fast-glob';
import { parseFile } from 'music-metadata';
import { stat } from 'node:fs/promises';
import { extname } from 'node:path';
import type { ScanResult } from '../../shared/types';
import { upsertSong, updateSettings, getSettings } from './database';

const audioExtensions = ['mp3', 'flac', 'wav', 'm4a', 'aac', 'ogg', 'opus', 'aiff', 'alac'];

const pictureToDataUrl = (picture?: { data: Uint8Array; format: string }): string | undefined => {
  if (!picture) return undefined;
  return `data:${picture.format};base64,${Buffer.from(picture.data).toString('base64')}`;
};

const titleFromPath = (filePath: string): string => {
  const name = filePath.split(/[\\/]/).pop() ?? 'Unknown Title';
  return name.replace(extname(name), '').replace(/[_-]+/g, ' ').trim();
};

export const scanFolder = async (folderPath: string): Promise<ScanResult> => {
  const files = await fg(audioExtensions.map((ext) => `**/*.${ext}`), {
    cwd: folderPath,
    absolute: true,
    onlyFiles: true,
    suppressErrors: true,
    unique: true
  });

  const result: ScanResult = { folderPath, scanned: files.length, imported: 0, skipped: 0, failed: [] };

  for (const filePath of files) {
    try {
      const metadata = await parseFile(filePath, { duration: true });
      const fileStat = await stat(filePath);
      const common = metadata.common;
      const extension = extname(filePath).replace('.', '').toUpperCase();
      upsertSong({
        title: common.title?.trim() || titleFromPath(filePath),
        artist: common.artist?.trim() || common.albumartist?.trim() || 'Unknown Artist',
        album: common.album?.trim() || 'Unknown Album',
        duration: metadata.format.duration ?? 0,
        fileSize: fileStat.size,
        fileFormat: metadata.format.container?.toUpperCase() || extension || 'AUDIO',
        filePath,
        folderPath,
        coverDataUrl: pictureToDataUrl(common.picture?.[0]),
        trackNo: common.track.no ?? undefined,
        year: common.year ?? undefined
      });
      result.imported += 1;
    } catch (error) {
      result.failed.push({ filePath, reason: error instanceof Error ? error.message : 'Unknown error' });
    }
  }

  const settings = getSettings();
  if (!settings.libraryFolders.includes(folderPath)) {
    updateSettings({ libraryFolders: [...settings.libraryFolders, folderPath] });
  }

  return result;
};
