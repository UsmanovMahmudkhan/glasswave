import { useEffect, useMemo, useState } from 'react';
import type { LyricsRecord, Song } from '../../shared/types';
import { LyricsCard } from '../components/LyricsCard';

export const Lyrics = ({ song, time }: { song: Song | null; time: number }) => {
  const [record, setRecord] = useState<LyricsRecord | null>(null);
  const [draft, setDraft] = useState('');
  const [isLoading, setLoading] = useState(false);
  const [isSaving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setMessage('');
    setError('');
    if (!song) {
      setRecord(null);
      setDraft('');
      return;
    }
    setLoading(true);
    window.glasswave.lyrics
      .get(song.id)
      .then((next) => {
        setRecord(next);
        setDraft(next?.rawText ?? '');
      })
      .catch((loadError: unknown) => setError(loadError instanceof Error ? loadError.message : 'Unable to load lyrics.'))
      .finally(() => setLoading(false));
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
    setSaving(true);
    setError('');
    setMessage('');
    try {
      const saved = await window.glasswave.lyrics.save({ songId: song.id, rawText: draft.trim(), source: 'manual' });
      setRecord(saved);
      setMessage('Lyrics saved locally.');
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save lyrics.');
    } finally {
      setSaving(false);
    }
  };

  const importFile = async () => {
    if (!song) return;
    setSaving(true);
    setError('');
    setMessage('');
    try {
      const imported = await window.glasswave.lyrics.importFile(song.id);
      if (imported) {
        setRecord(imported);
        setDraft(imported.rawText);
        setMessage('Lyrics imported and saved locally.');
      } else {
        setMessage('Lyrics import canceled.');
      }
    } catch (importError) {
      setError(importError instanceof Error ? importError.message : 'Unable to import lyrics.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="grid h-full grid-cols-[1fr_0.9fr] gap-5">
      <section className="glass-panel flex flex-col p-5">
        <h2 className="text-3xl font-semibold">Lyrics</h2>
        <p className="mt-1 text-sm text-white/55">{song ? `${song.title} · ${song.artist}` : 'Select a track'}</p>
        {isLoading ? <p className="status-copy">Loading lyrics...</p> : null}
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
          aria-label="Lyrics text"
          onChange={(event) => setDraft(event.currentTarget.value)}
          disabled={!song || isSaving}
        />
        <div className="flex gap-3">
          <button className="primary-button" type="button" onClick={save} disabled={!song || isSaving}>
            {isSaving ? 'Saving...' : 'Save lyrics'}
          </button>
          <button className="secondary-button" type="button" onClick={importFile} disabled={!song || isSaving}>
            Import .lrc
          </button>
        </div>
        {message ? <p className="status-copy">{message}</p> : null}
        {error ? <p className="status-copy error-copy">{error}</p> : null}
      </section>
    </main>
  );
};
