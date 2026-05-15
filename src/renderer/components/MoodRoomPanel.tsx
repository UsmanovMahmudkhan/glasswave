import { CloudRain, Moon, Orbit, Radio, Target, Volume2, Waves, Zap } from 'lucide-react';
import { moodProfiles } from '../../shared/moods';
import type { MoodId } from '../../shared/types';
import { visualizerLabels } from '../engine/AudioEngine';

const iconMap = {
  chill: Waves,
  focus: Target,
  night: Moon,
  energy: Zap,
  retro: Radio,
  'deep-work': Target,
  'rain-room': CloudRain,
  'space-room': Orbit
};

export const MoodRoomPanel = ({
  activeMoodId,
  onMood,
  volume,
  onVolume
}: {
  activeMoodId: MoodId;
  onMood: (mood: MoodId) => void;
  volume: number;
  onVolume: (volume: number) => void;
}) => {
  const activeMood = moodProfiles.find((mood) => mood.id === activeMoodId) ?? moodProfiles[0];
  return (
  <section className="mood-panel glass-panel">
    <div className="mood-grid-wrap">
      <h3>Mood Room</h3>
      <div className="mood-tile-grid">
        {moodProfiles.slice(0, 8).map((mood) => {
          const Icon = iconMap[mood.id];
          return (
            <button
              type="button"
              key={mood.id}
              className={activeMoodId === mood.id ? 'mood-room-tile active' : 'mood-room-tile'}
              onClick={() => onMood(mood.id)}
            >
              <Icon size={30} />
              <span>{mood.name.replace(' Mode', '').replace(' Room', '')}</span>
            </button>
          );
        })}
      </div>
    </div>
    <div className="ambience-module">
      <div>
        <p>Room Ambience</p>
        <strong>{activeMood.ambientSound ? activeMood.ambientSound.replace('-', ' ') : 'Off'}</strong>
      </div>
      <Waves size={28} className="text-[var(--cyan)]" />
      <div>
        <p>Visualizer</p>
        <strong>{visualizerLabels[activeMood.visualizerType]}</strong>
      </div>
      <div className="ambience-volume">
        <Volume2 size={18} />
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(event) => onVolume(Number(event.currentTarget.value))}
          aria-label="Volume"
        />
        <span>{Math.round(volume * 100)}%</span>
      </div>
    </div>
  </section>
  );
};
