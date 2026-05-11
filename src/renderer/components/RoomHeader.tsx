import { AudioWaveform, Maximize2, Minus, Sun, X } from 'lucide-react';

export const RoomHeader = () => (
  <header className="room-header">
    <div className="room-title-group">
      <div className="room-badge">
        <AudioWaveform size={22} />
      </div>
      <div>
        <p className="room-title">GlassWave Room</p>
        <p className="room-subtitle">
          Built for privacy. Designed for feeling. <span className="status-dot" />
        </p>
      </div>
    </div>
    <div className="window-cluster" aria-label="Window controls">
      <div className="window-mode-toggle">
        <AudioWaveform size={17} />
        <Sun size={17} />
      </div>
      <button type="button" title="Minimize" onClick={() => void window.glasswave.window.minimize()}>
        <Minus size={18} />
      </button>
      <button type="button" title="Maximize" onClick={() => void window.glasswave.window.toggleMaximize()}>
        <Maximize2 size={15} />
      </button>
      <button type="button" title="Close" onClick={() => void window.glasswave.window.close()}>
        <X size={18} />
      </button>
    </div>
  </header>
);
