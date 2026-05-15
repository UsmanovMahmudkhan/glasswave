import type { ReactNode } from 'react';
import auroraBg from '../assets/aurora-room-bg.png';
import type { LibraryStats, Song } from '../../shared/types';
import { MiniPlayerCard } from './MiniPlayerCard';
import { ScreenId, Sidebar } from './Sidebar';

export const GlassShell = ({
  active,
  onChange,
  searchQuery,
  onSearchQuery,
  onSearchSubmit,
  stats,
  children,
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
  active: ScreenId;
  onChange: (screen: ScreenId) => void;
  searchQuery: string;
  onSearchQuery: (query: string) => void;
  onSearchSubmit: () => void;
  stats: LibraryStats;
  children: ReactNode;
  song: Song | null;
  playing: boolean;
  time: number;
  duration: number;
  onPlayPause: () => void;
  onSeek: (value: number) => void;
  onNext: () => void;
  onPrevious: () => void;
  onExpand: () => void;
}) => (
  <div className="app-shell" style={{ '--room-bg': `url(${auroraBg})` } as React.CSSProperties}>
    <div className="app-vignette" />
    <div className="app-frame">
      <Sidebar
        active={active}
        onChange={onChange}
        searchQuery={searchQuery}
        onSearchQuery={onSearchQuery}
        onSearchSubmit={onSearchSubmit}
        stats={stats}
      />
      <section className="workspace">
        {children}
        <MiniPlayerCard
          song={song}
          playing={playing}
          time={time}
          duration={duration}
          onPlayPause={onPlayPause}
          onSeek={onSeek}
          onNext={onNext}
          onPrevious={onPrevious}
          onExpand={onExpand}
        />
      </section>
    </div>
  </div>
);
