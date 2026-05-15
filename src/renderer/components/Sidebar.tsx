import {
  Brush,
  Home,
  Library,
  ListMusic,
  Mic2,
  Music2,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Timer,
  Waves
} from 'lucide-react';
import { clsx } from 'clsx';
import type { LibraryStats } from '../../shared/types';

const items = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'library', label: 'Library', icon: Music2 },
  { id: 'playlists', label: 'Playlists', icon: ListMusic },
  { id: 'moods', label: 'Mood Rooms', icon: Waves },
  { id: 'lyrics', label: 'Lyrics', icon: Mic2 },
  { id: 'theme', label: 'Theme Editor', icon: Brush },
  { id: 'focus', label: 'Focus', icon: Timer },
  { id: 'settings', label: 'Settings', icon: Settings }
] as const;

export type ScreenId = (typeof items)[number]['id'];

const formatBytes = (bytes: number): string => {
  if (!bytes) return '0 MB';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** index).toFixed(index < 2 ? 0 : 1)} ${units[index]}`;
};

export const Sidebar = ({
  active,
  onChange,
  searchQuery,
  onSearchQuery,
  onSearchSubmit,
  stats
}: {
  active: ScreenId;
  onChange: (screen: ScreenId) => void;
  searchQuery: string;
  onSearchQuery: (query: string) => void;
  onSearchSubmit: () => void;
  stats: LibraryStats;
}) => {
  const meterWidth = stats.songCount ? Math.min(100, Math.round((stats.favoriteCount / stats.songCount) * 100)) : 0;
  return (
  <aside className="sidebar-panel">
    <div className="brand-lockup">
      <Waves size={34} />
      <span>GlassWave</span>
    </div>

    <label className="sidebar-search">
      <Search size={18} />
      <input
        value={searchQuery}
        aria-label="Search local music"
        onChange={(event) => onSearchQuery(event.currentTarget.value)}
        onFocus={() => onChange('library')}
        onKeyDown={(event) => {
          if (event.key === 'Enter') onSearchSubmit();
        }}
      />
      <kbd>⌘K</kbd>
    </label>

    <nav className="sidebar-nav">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            className={clsx('nav-item', active === item.id && 'nav-item-active')}
            onClick={() => onChange(item.id)}
          >
            <Icon size={21} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>

    <div className="sidebar-spacer" />

    <section className="privacy-card">
      <ShieldCheck size={25} />
      <div>
        <strong>Local & Private</strong>
        <p>Your music stays on this device.</p>
      </div>
      <span className="green-pulse" />
    </section>

    <section className="library-meter">
      <div className="flex items-center gap-2">
        <Library size={18} />
        <span>Music Library</span>
      </div>
      <p>
        {stats.songCount} {stats.songCount === 1 ? 'song' : 'songs'} • {formatBytes(stats.totalBytes)}
      </p>
      <p>{stats.favoriteCount} favorites across {stats.folderCount} folders</p>
      <div className="meter">
        <span style={{ width: `${meterWidth}%` }} />
      </div>
      <SlidersHorizontal size={16} className="absolute bottom-5 right-5 text-white/46" />
    </section>
  </aside>
  );
};
