import { useState } from 'react';
import { Heart, MoreHorizontal, Pause, Play, Repeat, Shuffle, SkipBack, SkipForward, Waves } from 'lucide-react';
import fallbackAlbum from '../assets/fallback-album-room.png';
import waveRibbon from '../assets/glass-wave-ribbon.png';
import type { Song, ThemeSettings } from '../../shared/types';
import type { AudioEngine } from '../engine/AudioEngine';
import { VisualizerCanvas } from './visualizers/VisualizerCanvas';
import { GlassIconButton } from './GlassIconButton';

const format = (seconds: number): string => {
  const safe = Number.isFinite(seconds) ? seconds : 0;
  return `${Math.floor(safe / 60)}:${Math.floor(safe % 60)
    .toString()
    .padStart(2, '0')}`;
};

export const OrbitalNowPlaying = ({
  song,
  theme,
  playing,
  time,
  duration,
  engine,
  onPlayPause,
  onSeek,
  onFavorite,
  onNext,
  onPrevious,
  onShuffle,
  onRepeat,
  shuffle,
  repeat
}: {
  song: Song | null;
  theme: ThemeSettings | null;
  playing: boolean;
  time: number;
  duration: number;
  engine: AudioEngine;
  onPlayPause: () => void;
  onSeek: (value: number) => void;
  onFavorite: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onShuffle: () => void;
  onRepeat: () => void;
  shuffle: boolean;
  repeat: boolean;
}) => {
  const cover = song?.coverDataUrl ?? fallbackAlbum;
  const playable = Boolean(song);
  const [moreOpen, setMoreOpen] = useState(false);
  const [syncOpen, setSyncOpen] = useState(false);
  const [syncMode, setSyncMode] = useState('Wavesync');

  return (
    <section className="orbital-stage" aria-label="Now playing">
      <img src={waveRibbon} alt="" className="wave-ribbon" />
      <div className="orbit-wrap">
        <div className="orbit-ring orbit-ring-outer" />
        <div className="orbit-ring orbit-ring-dotted" />
        <div className="orbit-marker orbit-marker-top" />
        <div className="orbit-marker orbit-marker-left" />
        <div className="orbit-marker orbit-marker-right" />
        <div className="orbit-marker orbit-marker-coral" />
        <div className="orbit-visualizer">
          <VisualizerCanvas
            engine={engine}
            type={theme?.visualizerType ?? 'circular-orbit'}
            accent={theme?.accentColor ?? '#75efff'}
            playing={playing}
            speed={theme?.animationSpeed ?? 0.8}
          />
        </div>
        <img src={cover} alt="" className="album-orb" />
      </div>
      <div className="track-center">
        <div className="track-action-pair">
          <GlassIconButton onClick={onFavorite} title="Favorite" active={song?.favorite} disabled={!playable}>
            <Heart size={20} fill={song?.favorite ? 'currentColor' : 'none'} />
          </GlassIconButton>
          <GlassIconButton
            title="More"
            onClick={() => {
              setSyncOpen(false);
              setMoreOpen((value) => !value);
            }}
          >
            <MoreHorizontal size={20} />
          </GlassIconButton>
          {moreOpen ? (
            <div className="track-menu" role="menu">
              <button type="button" onClick={() => setMoreOpen(false)}>
                Track info
              </button>
              <button type="button" disabled={!playable} onClick={() => setMoreOpen(false)}>
                Queue next
              </button>
              <button type="button" disabled={!playable} onClick={() => setMoreOpen(false)}>
                Attach lyrics
              </button>
            </div>
          ) : null}
        </div>
        <h2>{song?.title ?? 'Across the Room'}</h2>
        <p>
          {song?.artist ?? 'ODESZA'} <span>•</span> {song?.album ?? 'A Moment Apart'} <b>FLAC</b>
        </p>
        <div className="progress-line">
          <span>{format(time || 138)}</span>
          <input
            type="range"
            min={0}
            max={duration || 283}
            value={Math.min(time || 138, duration || 283)}
            onChange={(event) => onSeek(Number(event.currentTarget.value))}
            disabled={!playable}
            aria-label="Track progress"
          />
          <span>{format(duration || 283)}</span>
        </div>
        <div className="transport-row">
          <GlassIconButton title="Shuffle" active={shuffle} onClick={onShuffle}>
            <Shuffle size={18} />
          </GlassIconButton>
          <GlassIconButton title="Previous" onClick={onPrevious} disabled={!playable}>
            <SkipBack size={22} fill="currentColor" />
          </GlassIconButton>
          <button
            type="button"
            className="central-play"
            onClick={onPlayPause}
            title={playing ? 'Pause' : 'Play'}
            disabled={!playable}
          >
            {playing ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" />}
          </button>
          <GlassIconButton title="Next" onClick={onNext} disabled={!playable}>
            <SkipForward size={22} fill="currentColor" />
          </GlassIconButton>
          <GlassIconButton title="Repeat" active={repeat} onClick={onRepeat}>
            <Repeat size={18} />
          </GlassIconButton>
        </div>
        <button
          type="button"
          className="wavesync"
          onClick={() => {
            setMoreOpen(false);
            setSyncOpen((value) => !value);
          }}
        >
          <Waves size={15} />
          {syncMode}
          <span>⌄</span>
        </button>
        {syncOpen ? (
          <div className="wavesync-menu" role="menu">
            {['Wavesync', 'Lyrics sync', 'Visualizer sync'].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => {
                  setSyncMode(mode);
                  setSyncOpen(false);
                }}
              >
                {mode}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
};
