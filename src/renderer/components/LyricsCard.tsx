import { AlignCenter, ChevronDown, ChevronUp, MoreVertical, SlidersHorizontal, Type } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { LyricsRecord, Song } from '../../shared/types';

export const LyricsCard = ({ song, time, expanded = false }: { song: Song | null; time: number; expanded?: boolean }) => {
  const [record, setRecord] = useState<LyricsRecord | null>(null);

  useEffect(() => {
    if (!song) {
      setRecord(null);
      return;
    }
    window.glasswave.lyrics.get(song.id).then(setRecord);
  }, [song]);

  const lines = record?.parsedLines ?? [];
  const activeIndex = useMemo(() => {
    if (!record?.parsedLines.length) return 5;
    return record.parsedLines.reduce(
      (last, line, index) => (line.time !== null && line.time <= time + 0.25 ? index : last),
      0
    );
  }, [record, time]);

  return (
    <aside className={expanded ? 'lyrics-card lyrics-card-expanded' : 'lyrics-card'}>
      <div className="lyrics-card-head">
        <h3>Lyrics</h3>
        {record?.parsedLines.some((line) => line.time !== null) ? <span className="synced-dot" /> : null}
        <span>{record ? (record.source === 'lrc-file' ? 'Imported' : 'Manual') : 'Empty'}</span>
        <MoreVertical size={18} />
      </div>
      <div className="lyrics-scroll">
        {lines.length ? (
          lines.map((line, index) => (
            <p key={`${line.text}-${index}`} className={index === activeIndex ? 'reference-lyric active' : 'reference-lyric'}>
              {index === activeIndex ? <AlignCenter size={18} /> : null}
              {line.text}
            </p>
          ))
        ) : (
          <div className="lyrics-empty">
            {song ? 'No lyrics saved for this track yet.' : 'Select a track to view or add lyrics.'}
          </div>
        )}
      </div>
      <div className="lyrics-toolbar">
        <Type size={16} />
        <SlidersHorizontal size={18} className="text-[var(--cyan)]" />
        <ChevronUp size={17} />
        <ChevronDown size={17} />
      </div>
    </aside>
  );
};
