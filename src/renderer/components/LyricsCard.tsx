import { AlignCenter, ChevronDown, ChevronUp, MoreVertical, SlidersHorizontal, Type } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { LyricsRecord, Song } from '../../shared/types';

const fallbackLines = [
  { time: null, text: "I don't wanna wait" },
  { time: null, text: 'For the night to end' },
  { time: null, text: "I don't wanna wait" },
  { time: null, text: 'For the time to bend' },
  { time: null, text: "I don't wanna wait" },
  { time: null, text: 'Across the room' },
  { time: null, text: 'I can see you now' },
  { time: null, text: "We're drifting closer" },
  { time: null, text: 'The light between us' },
  { time: null, text: "It's getting louder" },
  { time: null, text: "I don't wanna miss" },
  { time: null, text: 'What we have found' }
];

export const LyricsCard = ({ song, time, expanded = false }: { song: Song | null; time: number; expanded?: boolean }) => {
  const [record, setRecord] = useState<LyricsRecord | null>(null);

  useEffect(() => {
    if (!song) {
      setRecord(null);
      return;
    }
    window.glasswave.lyrics.get(song.id).then(setRecord);
  }, [song]);

  const lines = record?.parsedLines.length ? record.parsedLines : fallbackLines;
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
        <span className="synced-dot" />
        <span>Synced</span>
        <MoreVertical size={18} />
      </div>
      <div className="lyrics-scroll">
        {lines.map((line, index) => (
          <p key={`${line.text}-${index}`} className={index === activeIndex ? 'reference-lyric active' : 'reference-lyric'}>
            {index === activeIndex ? <AlignCenter size={18} /> : null}
            {line.text}
          </p>
        ))}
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
