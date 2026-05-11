import type { LyricsLine } from '../../shared/types';

const timestampPattern = /\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]/g;

export const parseLyrics = (rawText: string): LyricsLine[] => {
  const lines = rawText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  return lines.flatMap((line): LyricsLine[] => {
    const matches = [...line.matchAll(timestampPattern)];
    const text = line.replace(timestampPattern, '').trim();
    if (!matches.length) return [{ time: null, text: line }];
    return matches.map((match) => {
      const minutes = Number(match[1]);
      const seconds = Number(match[2]);
      const fraction = Number((match[3] ?? '0').padEnd(3, '0'));
      return { time: minutes * 60 + seconds + fraction / 1000, text };
    });
  });
};
