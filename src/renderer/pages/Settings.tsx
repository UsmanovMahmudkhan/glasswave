import { useEffect, useState } from 'react';
import type { AppSettings } from '../../shared/types';

export const Settings = ({ onWindowMode }: { onWindowMode: (mode: 'full' | 'mini') => void }) => {
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    window.glasswave.settings.get().then(setSettings).catch((loadError: unknown) => {
      setError(loadError instanceof Error ? loadError.message : 'Unable to load settings.');
    });
  }, []);

  const update = async (key: string, patch: Partial<AppSettings>) => {
    setBusyKey(key);
    setError('');
    setMessage('');
    try {
      const next = await window.glasswave.settings.update(patch);
      setSettings(next);
      setMessage('Settings saved locally.');
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : 'Unable to save settings.');
    } finally {
      setBusyKey(null);
    }
  };

  return (
  <main className="glass-panel page-panel">
    <div className="page-head">
      <div>
        <h2>Settings</h2>
        <p>Privacy, motion, and desktop behavior.</p>
      </div>
    </div>
    <section className="settings-card">
      <h3 className="text-xl font-medium">Privacy</h3>
      <p className="mt-3 leading-7 text-white/62">
        GlassWave is local-first. It does not require an account, does not upload your music library,
        and stores library metadata, themes, lyrics, playlists, and focus history in a local SQLite
        database on this device. Future sync should be opt-in and documented before release.
      </p>
    </section>
    <section className="settings-grid">
      <button
        className="settings-card action"
        type="button"
        onClick={() => void update('motion', { reducedMotion: !settings?.reducedMotion })}
        disabled={!settings || busyKey !== null}
      >
        <strong>Reduced motion</strong>
        <span>{busyKey === 'motion' ? 'Saving...' : settings?.reducedMotion ? 'Enabled' : 'Disabled'}</span>
      </button>
      <button
        className="settings-card action"
        type="button"
        onClick={async () => {
          const next = !settings?.alwaysOnTopMiniPlayer;
          setBusyKey('top');
          setError('');
          setMessage('');
          try {
            await window.glasswave.window.setAlwaysOnTop(next);
            const updated = await window.glasswave.settings.update({ alwaysOnTopMiniPlayer: next });
            setSettings(updated);
            setMessage('Window preference saved locally.');
          } catch (updateError) {
            setError(updateError instanceof Error ? updateError.message : 'Unable to update window preference.');
          } finally {
            setBusyKey(null);
          }
        }}
        disabled={!settings || busyKey !== null}
      >
        <strong>Mini-player always on top</strong>
        <span>{busyKey === 'top' ? 'Saving...' : settings?.alwaysOnTopMiniPlayer ? 'Enabled' : 'Disabled'}</span>
      </button>
      <button className="settings-card action" type="button" onClick={() => onWindowMode('mini')} disabled={busyKey !== null}>
        <strong>Switch to mini-player</strong>
        <span>Compact floating window</span>
      </button>
      <button className="settings-card action" type="button" onClick={() => onWindowMode('full')} disabled={busyKey !== null}>
        <strong>Return to full room</strong>
        <span>Restore dashboard window</span>
      </button>
    </section>
    {message ? <p className="status-copy">{message}</p> : null}
    {error ? <p className="status-copy error-copy">{error}</p> : null}
  </main>
  );
};
