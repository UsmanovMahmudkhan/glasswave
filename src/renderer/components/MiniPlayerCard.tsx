import { ChevronDown, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import fallbackAlbum from '../assets/fallback-album-room.png';
import type { Song } from '../../shared/types';

const format = (seconds: number): string => {
  const safe = Number.isFinite(seconds) ? seconds : 0;
  return `${Math.floor(safe / 60)}:${Math.floor(safe % 60)
    .toString()
    .padStart(2, '0')}`;
};

export const MiniPlayerCard = ({
  song,
  playing,
  time,
  duration,
  onPlayPause,
  onSeek,
  onNext,
  onPrevious,
  onExpand
}: {
  song: Song | null;
  playing: boolean;
  time: number;
  duration: number;
  onPlayPause: () => void;
  onSeek: (value: number) => void;
  onNext: () => void;
  onPrevious: () => void;
  onExpand: () => void;
}) => {
  const cover = song?.coverDataUrl ?? fallbackAlbum;
  const playable = Boolean(song);
  return (
    <aside className="mini-player-card">
      <div className="mini-player-top">
        <img src={cover} alt="" className="mini-cover" />
        <div className="min-w-0">
          <p className="truncate font-semibold">{song?.title ?? 'No track selected'}</p>
          <p className="truncate text-sm text-white/58">{song?.artist ?? 'Scan your local library'}</p>
        </div>
        <button type="button" className="mini-expand" title="Expand full player" onClick={onExpand}>
          <ChevronDown size={17} />
        </button>
      </div>
      <div className="mini-controls">
        <button type="button" className="mini-icon" title="Previous" onClick={onPrevious} disabled={!playable}>
          <SkipBack size={19} fill="currentColor" />
        </button>
        <button type="button" className="mini-play" onClick={onPlayPause} title={playing ? 'Pause' : 'Play'} disabled={!playable}>
          {playing ? <Pause size={23} fill="currentColor" /> : <Play size={23} fill="currentColor" />}
        </button>
        <button type="button" className="mini-icon" title="Next" onClick={onNext} disabled={!playable}>
          <SkipForward size={19} fill="currentColor" />
        </button>
      </div>
      <div className="mini-progress-row">
        <span>{format(playable ? time : 0)}</span>
        <input
          type="range"
          min={0}
          max={duration || 0}
          value={Math.min(playable ? time : 0, duration || 0)}
          onChange={(event) => onSeek(Number(event.currentTarget.value))}
          aria-label="Mini player progress"
          disabled={!playable}
        />
        <span>{format(playable ? duration : 0)}</span>
      </div>
    </aside>
  );
};
