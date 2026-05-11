import { useEffect, useState } from 'react';
import type { AppSettings } from '../../shared/types';

export const Settings = ({ onWindowMode }: { onWindowMode: (mode: 'full' | 'mini') => void }) => {
  const [settings, setSettings] = useState<AppSettings | null>(null);

  useEffect(() => {
    window.glasswave.settings.get().then(setSettings);
  }, []);

  const update = async (patch: Partial<AppSettings>) => {
    const next = await window.glasswave.settings.update(patch);
    setSettings(next);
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
        onClick={() => update({ reducedMotion: !settings?.reducedMotion })}
      >
        <strong>Reduced motion</strong>
        <span>{settings?.reducedMotion ? 'Enabled' : 'Disabled'}</span>
      </button>
      <button
        className="settings-card action"
        type="button"
        onClick={async () => {
          const next = !settings?.alwaysOnTopMiniPlayer;
          await window.glasswave.window.setAlwaysOnTop(next);
          await update({ alwaysOnTopMiniPlayer: next });
        }}
      >
        <strong>Mini-player always on top</strong>
        <span>{settings?.alwaysOnTopMiniPlayer ? 'Enabled' : 'Disabled'}</span>
      </button>
      <button className="settings-card action" type="button" onClick={() => onWindowMode('mini')}>
        <strong>Switch to mini-player</strong>
        <span>Compact floating window</span>
      </button>
      <button className="settings-card action" type="button" onClick={() => onWindowMode('full')}>
        <strong>Return to full room</strong>
        <span>Restore dashboard window</span>
      </button>
    </section>
  </main>
  );
};
