import { AudioWaveform, Sun } from 'lucide-react';
import type { LibraryStats } from '../../shared/types';

const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return hours ? `${hours}h ${minutes}m indexed` : `${minutes}m indexed`;
};

export const RoomHeader = ({ stats }: { stats: LibraryStats }) => (
  <header className="room-header">
    <div className="room-title-group">
      <div className="room-badge">
        <AudioWaveform size={22} />
      </div>
      <div>
        <p className="room-title">GlassWave Room</p>
        <p className="room-subtitle">
          {stats.songCount ? `${stats.songCount} local tracks • ${formatDuration(stats.totalDuration)}` : 'Scan a local folder to start.'}{' '}
          <span className="status-dot" />
        </p>
      </div>
    </div>
    <div className="room-header-tools" aria-label="Room display controls">
      <div className="window-mode-toggle">
        <AudioWaveform size={17} />
        <Sun size={17} />
      </div>
    </div>
  </header>
);
