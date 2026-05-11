import { useEffect, useMemo, useState } from 'react';
import type { LyricsRecord, Song } from '../../shared/types';
import { LyricsCard } from '../components/LyricsCard';

const sampleLyrics = `[00:12.00]I don't wanna wait
[00:18.00]For the night to end
[00:25.00]I don't wanna wait
[00:31.00]For the time to bend
[00:38.00]Across the room
[00:44.00]I can see you now
[00:50.00]We're drifting closer
[00:56.00]The light between us`;

export const Lyrics = ({ song, time }: { song: Song | null; time: number }) => {
  const [record, setRecord] = useState<LyricsRecord | null>(null);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    if (!song) return;
    window.glasswave.lyrics.get(song.id).then((next) => {
      setRecord(next);
      setDraft(next?.rawText ?? '');
    });
  }, [song]);

  const activeIndex = useMemo(() => {
    if (!record) return -1;
    return record.parsedLines.reduce(
      (last, line, index) => (line.time !== null && line.time <= time + 0.25 ? index : last),
      -1
    );
  }, [record, time]);

  const save = async () => {
    if (!song) return;
    const saved = await window.glasswave.lyrics.save({ songId: song.id, rawText: draft, source: 'manual' });
    setRecord(saved);
  };

  const importFile = async () => {
    if (!song) return;
    const imported = await window.glasswave.lyrics.importFile(song.id);
    if (imported) {
      setRecord(imported);
      setDraft(imported.rawText);
    }
  };

  return (
    <main className="grid h-full grid-cols-[1fr_0.9fr] gap-5">
      <section className="glass-panel flex flex-col p-5">
        <h2 className="text-3xl font-semibold">Lyrics</h2>
        <p className="mt-1 text-sm text-white/55">{song ? `${song.title} · ${song.artist}` : 'Select a track'}</p>
        <div className="mt-5 min-h-0 flex-1">
          {record?.parsedLines.length ? (
            <div className="h-full overflow-auto rounded-3xl bg-black/16 p-5">
              {record.parsedLines.map((line, index) => (
                <p
                  key={`${line.time}-${index}`}
                  className={index === activeIndex ? 'lyric-line lyric-line-active' : 'lyric-line'}
                >
                  {line.text}
                </p>
              ))}
            </div>
          ) : (
            <LyricsCard song={song} time={time} expanded />
          )}
        </div>
      </section>
      <section className="glass-panel flex flex-col gap-3 p-5">
        <textarea
          className="lyrics-editor"
          value={draft}
          placeholder={sampleLyrics}
          onChange={(event) => setDraft(event.currentTarget.value)}
        />
        <div className="flex gap-3">
          <button className="primary-button" type="button" onClick={save} disabled={!song}>
            Save lyrics
          </button>
          <button className="secondary-button" type="button" onClick={importFile} disabled={!song}>
            Import .lrc
          </button>
        </div>
      </section>
    </main>
  );
};
