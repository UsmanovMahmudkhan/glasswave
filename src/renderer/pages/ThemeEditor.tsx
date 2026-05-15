import { useState } from 'react';
import type { ThemeSettings, VisualizerType } from '../../shared/types';
import { visualizerLabels } from '../engine/AudioEngine';

const visualizerTypes = Object.keys(visualizerLabels) as VisualizerType[];

export const ThemeEditor = ({
  theme,
  onChange,
  onSave
}: {
  theme: ThemeSettings | null;
  onChange: (theme: ThemeSettings) => void;
  onSave: (theme: ThemeSettings) => Promise<void>;
}) => {
  const [isSaving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  if (!theme) return null;
  const update = <K extends keyof ThemeSettings>(key: K, value: ThemeSettings[K]) => onChange({ ...theme, [key]: value });
  const save = async () => {
    setMessage('');
    setError('');
    if (!theme.name.trim()) {
      setError('Theme name is required.');
      return;
    }
    setSaving(true);
    try {
      await onSave({ ...theme, name: theme.name.trim() });
      setMessage('Theme saved locally and applied.');
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save theme.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="grid h-full grid-cols-[0.9fr_1.2fr] gap-5">
      <section className="glass-panel flex flex-col gap-4 overflow-auto p-5">
        <h2 className="text-3xl font-semibold">Theme Editor</h2>
        <label className="field"><span>Name</span><input value={theme.name} onChange={(e) => update('name', e.currentTarget.value)} /></label>
        <label className="field"><span>Accent</span><input type="color" value={theme.accentColor} onChange={(e) => update('accentColor', e.currentTarget.value)} /></label>
        <div className="grid grid-cols-3 gap-3">
          {(['backgroundA', 'backgroundB', 'backgroundC'] as const).map((key) => (
            <label key={key} className="field"><span>{key.replace('background', 'BG ')}</span><input type="color" value={theme[key]} onChange={(e) => update(key, e.currentTarget.value)} /></label>
          ))}
        </div>
        {(['glassBlur', 'glassOpacity', 'borderGlow', 'shadowIntensity', 'animationSpeed', 'cornerRadius', 'fontSize'] as const).map((key) => (
          <label key={key} className="field">
            <span>{key}</span>
            <input type="range" min={key === 'fontSize' ? 12 : 0} max={key === 'glassBlur' ? 60 : key === 'cornerRadius' ? 40 : key === 'animationSpeed' ? 2 : key === 'fontSize' ? 20 : 1} step={key === 'glassBlur' || key === 'cornerRadius' || key === 'fontSize' ? 1 : 0.01} value={theme[key]} onChange={(e) => update(key, Number(e.currentTarget.value) as ThemeSettings[typeof key])} />
          </label>
        ))}
        <label className="field">
          <span>Visualizer</span>
          <select value={theme.visualizerType} onChange={(e) => update('visualizerType', e.currentTarget.value as VisualizerType)}>
            {visualizerTypes.map((type) => <option key={type} value={type}>{visualizerLabels[type]}</option>)}
          </select>
        </label>
        <button className="primary-button" type="button" onClick={save} disabled={isSaving}>{isSaving ? 'Saving...' : 'Save theme'}</button>
        {message ? <p className="status-copy">{message}</p> : null}
        {error ? <p className="status-copy error-copy">{error}</p> : null}
      </section>
      <section className="glass-panel preview-room p-8">
        <div className="glass-panel max-w-xl p-6">
          <p className="text-sm text-white/58">Live preview</p>
          <h3 className="mt-3 text-4xl font-semibold">A room tuned to your listening style</h3>
          <p className="mt-4 text-white/62">Glass blur, opacity, glow, radius, density, motion, color, and visualizer identity apply globally.</p>
        </div>
      </section>
    </main>
  );
};
