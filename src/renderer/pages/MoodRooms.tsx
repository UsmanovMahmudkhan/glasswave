import { CloudRain, Moon, Orbit, Radio, Target, Waves, Zap } from 'lucide-react';
import { moodProfiles } from '../../shared/moods';
import type { MoodId } from '../../shared/types';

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

export const MoodRooms = ({ activeMoodId, onMood }: { activeMoodId: MoodId; onMood: (mood: MoodId) => void }) => (
  <main className="page-panel glass-panel mood-page">
    <div className="page-head">
      <div>
        <h2>Mood Rooms</h2>
        <p>Switch visual identity, ambience, and realistic EQ presets together.</p>
      </div>
    </div>
    <div className="mood-page-grid">
      {moodProfiles.map((mood) => {
        const Icon = iconMap[mood.id];
        return (
          <button
            key={mood.id}
            type="button"
            className={activeMoodId === mood.id ? 'mood-page-card active' : 'mood-page-card'}
            onClick={() => onMood(mood.id)}
          >
            <Icon size={30} />
            <div>
              <h3>{mood.name}</h3>
              <p>{mood.visualizerType.replaceAll('-', ' ')} · ambient {mood.ambientSound ?? 'off'}</p>
            </div>
            <span>
              EQ {mood.eqPreset.lowShelfGain}/{mood.eqPreset.midGain}/{mood.eqPreset.highShelfGain}
            </span>
          </button>
        );
      })}
    </div>
  </main>
);
