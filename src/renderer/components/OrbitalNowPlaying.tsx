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
  onEditLyrics,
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
  onEditLyrics: () => void;
  shuffle: boolean;
  repeat: boolean;
}) => {
  const cover = song?.coverDataUrl ?? fallbackAlbum;
  const playable = Boolean(song);
  const [moreOpen, setMoreOpen] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const formatLabel = song?.fileFormat || (song?.filePath.split('.').pop() ?? '').toUpperCase() || 'LOCAL';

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
              setMoreOpen((value) => !value);
            }}
            disabled={!playable}
          >
            <MoreHorizontal size={20} />
          </GlassIconButton>
          {moreOpen ? (
            <div className="track-menu" role="menu">
              <button
                type="button"
                onClick={() => {
                  setShowInfo(true);
                  setMoreOpen(false);
                }}
              >
                Track info
              </button>
              <button
                type="button"
                onClick={() => {
                  onEditLyrics();
                  setMoreOpen(false);
                }}
              >
                Edit lyrics
              </button>
            </div>
          ) : null}
        </div>
        <h2>{song?.title ?? 'No track selected'}</h2>
        <p>
          {song ? (
            <>
              {song.artist} <span>•</span> {song.album} <b>{formatLabel}</b>
            </>
          ) : (
            'Scan a folder and choose a local track.'
          )}
        </p>
        <div className="progress-line">
          <span>{format(playable ? time : 0)}</span>
          <input
            type="range"
            min={0}
            max={duration || 0}
            value={Math.min(playable ? time : 0, duration || 0)}
            onChange={(event) => onSeek(Number(event.currentTarget.value))}
            disabled={!playable}
            aria-label="Track progress"
          />
          <span>{format(playable ? duration : 0)}</span>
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
        <div className="wavesync" aria-live="polite">
          <Waves size={15} />
          {playable ? 'Visualizer follows live audio' : 'Visualizer ready'}
        </div>
        {showInfo && song ? (
          <div className="track-info-panel" role="dialog" aria-label="Track information">
            <button type="button" className="track-info-close" onClick={() => setShowInfo(false)}>
              Close
            </button>
            <dl>
              <div>
                <dt>Title</dt>
                <dd>{song.title}</dd>
              </div>
              <div>
                <dt>Artist</dt>
                <dd>{song.artist}</dd>
              </div>
              <div>
                <dt>Album</dt>
                <dd>{song.album}</dd>
              </div>
              <div>
                <dt>Format</dt>
                <dd>{formatLabel}</dd>
              </div>
              <div>
                <dt>File</dt>
                <dd>{song.filePath}</dd>
              </div>
            </dl>
          </div>
        ) : null}
      </div>
    </section>
  );
};
