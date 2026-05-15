import { useEffect, useState } from 'react';
import type { AmbientSound, FocusSession } from '../../shared/types';

const sounds: AmbientSound[] = ['rain', 'cafe', 'ocean', 'forest', 'fireplace', 'vinyl', 'white-noise'];

export const Focus = ({
  onAmbient,
  onAmbientVolume
}: {
  onAmbient: (sound: AmbientSound | null) => void;
  onAmbientVolume: (volume: number) => void;
}) => {
  const [seconds, setSeconds] = useState(25 * 60);
  const [plannedSeconds, setPlannedSeconds] = useState(25 * 60);
  const [mode, setMode] = useState<FocusSession['mode']>('pomodoro');
  const [running, setRunning] = useState(false);
  const [startedAt, setStartedAt] = useState<string | null>(null);
  const [activeSound, setActiveSound] = useState<AmbientSound | null>(null);
  const [sessions, setSessions] = useState<FocusSession[]>([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    window.glasswave.focus
      .list()
      .then(setSessions)
      .catch((loadError: unknown) => setError(loadError instanceof Error ? loadError.message : 'Unable to load focus history.'));
  }, []);

  const saveSession = async (completedSeconds: number) => {
    if (!startedAt || completedSeconds <= 0) return;
    setError('');
    setMessage('');
    try {
      const saved = await window.glasswave.focus.save({
        startedAt,
        endedAt: new Date().toISOString(),
        plannedMinutes: Math.round(plannedSeconds / 60),
        completedMinutes: Math.max(1, Math.round(completedSeconds / 60)),
        mode,
        breakFadeEnabled: true
      });
      setSessions((items) => [saved, ...items].slice(0, 20));
      setMessage('Focus session saved locally.');
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save focus session.');
    }
  };

  const selectPreset = (nextMode: FocusSession['mode'], nextSeconds: number) => {
    void saveSession(plannedSeconds - seconds);
    setMode(nextMode);
    setPlannedSeconds(nextSeconds);
    setSeconds(nextSeconds);
    setStartedAt(null);
    setRunning(false);
  };

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(
      () =>
        setSeconds((value) => {
          const next = Math.max(0, value - 1);
          if (next === 0) {
            setRunning(false);
            void saveSession(plannedSeconds);
            setStartedAt(null);
          }
          return next;
        }),
      1000
    );
    return () => window.clearInterval(interval);
  }, [mode, plannedSeconds, running, startedAt]);

  return (
    <main className="focus-page">
      <section className="glass-panel flex flex-col items-center justify-center p-6">
        <p className="text-sm text-white/56">Deep work timer</p>
        <h2 className="my-8 text-8xl font-semibold tabular-nums">{Math.floor(seconds / 60)}:{(seconds % 60).toString().padStart(2, '0')}</h2>
        <div className="flex gap-3">
          <button
            className="primary-button"
            type="button"
            onClick={() => {
              if (!running && !startedAt) setStartedAt(new Date().toISOString());
              setRunning((value) => !value);
            }}
          >
            {running ? 'Pause' : 'Start'}
          </button>
          <button className="secondary-button" type="button" onClick={() => selectPreset('pomodoro', 25 * 60)}>Pomodoro</button>
          <button className="secondary-button" type="button" onClick={() => selectPreset('deep-work', 90 * 60)}>Deep work</button>
        </div>
        {message ? <p className="status-copy">{message}</p> : null}
        {error ? <p className="status-copy error-copy">{error}</p> : null}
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
        <div className="focus-history">
          <h3>Recent sessions</h3>
          {sessions.length ? (
            sessions.slice(0, 4).map((session) => (
              <p key={session.id}>
                {session.mode === 'pomodoro' ? 'Pomodoro' : 'Deep work'} · {session.completedMinutes} min
              </p>
            ))
          ) : (
            <p>No completed focus sessions yet.</p>
          )}
        </div>
      </section>
    </main>
  );
};
