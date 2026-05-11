import { useEffect, useState } from 'react';
import type { AmbientSound } from '../../shared/types';

const sounds: AmbientSound[] = ['rain', 'cafe', 'ocean', 'forest', 'fireplace', 'vinyl', 'white-noise'];

export const Focus = ({
  onAmbient,
  onAmbientVolume
}: {
  onAmbient: (sound: AmbientSound | null) => void;
  onAmbientVolume: (volume: number) => void;
}) => {
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [activeSound, setActiveSound] = useState<AmbientSound | null>(null);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(
      () =>
        setSeconds((value) => {
          const next = Math.max(0, value - 1);
          if (next === 0) setRunning(false);
          return next;
        }),
      1000
    );
    return () => window.clearInterval(interval);
  }, [running]);

  return (
    <main className="focus-page">
      <section className="glass-panel flex flex-col items-center justify-center p-6">
        <p className="text-sm text-white/56">Deep work timer</p>
        <h2 className="my-8 text-8xl font-semibold tabular-nums">{Math.floor(seconds / 60)}:{(seconds % 60).toString().padStart(2, '0')}</h2>
        <div className="flex gap-3">
          <button className="primary-button" type="button" onClick={() => setRunning((value) => !value)}>{running ? 'Pause' : 'Start'}</button>
          <button className="secondary-button" type="button" onClick={() => { setSeconds(25 * 60); setRunning(false); }}>Pomodoro</button>
          <button className="secondary-button" type="button" onClick={() => { setSeconds(90 * 60); setRunning(false); }}>Deep work</button>
        </div>
      </section>
      <section className="glass-panel p-5">
        <h2 className="text-2xl font-semibold">Ambient mixer</h2>
        <div className="mt-5 grid grid-cols-2 gap-3">
          {sounds.map((sound) => (
            <button
              key={sound}
              className={activeSound === sound ? 'mood-chip mood-chip-active' : 'mood-chip'}
              type="button"
              onClick={() => {
                setActiveSound(sound);
                onAmbient(sound);
              }}
            >
              {sound}
            </button>
          ))}
          <button
            className={!activeSound ? 'mood-chip mood-chip-active' : 'mood-chip'}
            type="button"
            onClick={() => {
              setActiveSound(null);
              onAmbient(null);
            }}
          >
            off
          </button>
        </div>
        <label className="field mt-6"><span>Ambient volume</span><input type="range" min={0} max={0.35} step={0.01} defaultValue={0.12} onChange={(e) => onAmbientVolume(Number(e.currentTarget.value))} /></label>
      </section>
    </main>
  );
};
