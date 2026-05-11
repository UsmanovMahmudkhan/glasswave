import { useEffect, useMemo, useState } from 'react';
import { moodProfiles } from '../../shared/moods';
import type { Song } from '../../shared/types';
import { AudioEngine } from './AudioEngine';
import { AmbientMixer } from './AmbientMixer';

export const usePlayer = (activeMoodId: string) => {
  const engine = useMemo(() => new AudioEngine(), []);
  const ambient = useMemo(() => new AmbientMixer(() => engine.getAudioContext()), [engine]);
  const [isPlaying, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [volume, setVolumeState] = useState(0.84);

  useEffect(() => {
    const sync = () => {
      setTime(engine.currentTime);
      setPlaying(!engine.paused);
    };
    engine.audio.addEventListener('timeupdate', sync);
    engine.audio.addEventListener('play', sync);
    engine.audio.addEventListener('pause', sync);
    engine.audio.addEventListener('ended', sync);
    return () => {
      engine.audio.removeEventListener('timeupdate', sync);
      engine.audio.removeEventListener('play', sync);
      engine.audio.removeEventListener('pause', sync);
      engine.audio.removeEventListener('ended', sync);
    };
  }, [engine]);

  useEffect(() => {
    const mood = moodProfiles.find((item) => item.id === activeMoodId);
    if (mood) engine.applyEq(mood.eqPreset);
  }, [activeMoodId, engine]);

  const play = async (song?: Song) => {
    await engine.play(song);
    if (song) await window.glasswave.library.markPlayed(song.id);
    setPlaying(true);
  };

  const pause = () => {
    engine.pause();
    setPlaying(false);
  };

  const setVolume = (value: number) => {
    setVolumeState(value);
    engine.setVolume(value);
  };

  return {
    engine,
    ambient,
    isPlaying,
    time,
    duration: engine.duration,
    volume,
    play,
    pause,
    seek: (value: number) => engine.seek(value),
    setVolume
  };
};
