import { useEffect, useRef } from 'react';
import type { VisualizerType } from '../../../shared/types';
import type { AudioEngine } from '../../engine/AudioEngine';

interface VisualizerCanvasProps {
  engine: AudioEngine;
  type: VisualizerType;
  accent: string;
  playing: boolean;
  reducedMotion?: boolean;
  speed: number;
}

export const VisualizerCanvas = ({
  engine,
  type,
  accent,
  playing,
  reducedMotion,
  speed
}: VisualizerCanvasProps) => {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    let frame = 0;
    let raf = 0;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, rect.width, rect.height);

      const data = playing && !reducedMotion ? engine.readFrequencyData() : new Uint8Array(128);
      const energy = data.reduce((sum, value) => sum + value, 0) / data.length / 255;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const radius = Math.min(rect.width, rect.height) * 0.26;
      context.lineCap = 'round';

      if (type === 'glass-bars' || type === 'space-spectrum') {
        const bars = type === 'space-spectrum' ? 72 : 48;
        for (let i = 0; i < bars; i += 1) {
          const value = data[Math.floor((i / bars) * data.length)] / 255;
          const x = (i / bars) * rect.width;
          const h = 14 + value * rect.height * 0.58;
          const hue = type === 'space-spectrum' ? 180 + i * 2 : 174;
          context.strokeStyle = `hsla(${hue}, 92%, 72%, ${0.22 + value * 0.65})`;
          context.lineWidth = Math.max(2, rect.width / bars / 2.8);
          context.beginPath();
          context.moveTo(x, cy + h / 2);
          context.lineTo(x, cy - h / 2);
          context.stroke();
        }
      } else if (type === 'circular-orbit' || type === 'particle-field') {
        const points = type === 'particle-field' ? 96 : 80;
        for (let i = 0; i < points; i += 1) {
          const value = data[Math.floor((i / points) * data.length)] / 255;
          const angle = (Math.PI * 2 * i) / points + frame * 0.004 * speed;
          const r = radius + value * 86;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;
          context.fillStyle = `${accent}${Math.round((0.28 + value * 0.7) * 255)
            .toString(16)
            .padStart(2, '0')}`;
          context.beginPath();
          context.arc(x, y, type === 'particle-field' ? 1.4 + value * 3 : 2.5 + value * 5, 0, Math.PI * 2);
          context.fill();
        }
      } else if (type === 'retro-cassette') {
        for (let i = 0; i < 2; i += 1) {
          const sideEnergy = data.slice(i * 40, i * 40 + 40).reduce((sum, value) => sum + value, 0) / 10200;
          const x = cx + (i === 0 ? -90 : 90);
          context.strokeStyle = 'rgba(255, 196, 104, 0.85)';
          context.lineWidth = 8;
          context.beginPath();
          context.arc(x, cy, 48, Math.PI * 0.78, Math.PI * (0.78 + sideEnergy * 1.45));
          context.stroke();
          context.fillStyle = 'rgba(255, 255, 255, 0.65)';
          context.beginPath();
          context.arc(x, cy, 7, 0, Math.PI * 2);
          context.fill();
        }
      } else {
        const lines = type === 'rain-ripple' ? 5 : 3;
        for (let ring = 0; ring < lines; ring += 1) {
          context.strokeStyle = `${accent}${Math.round((0.22 + energy * 0.5 - ring * 0.03) * 255)
            .toString(16)
            .padStart(2, '0')}`;
          context.lineWidth = type === 'minimal-pulse' ? 2 : 3;
          context.beginPath();
          for (let i = 0; i <= 180; i += 1) {
            const x = (i / 180) * rect.width;
            const value = data[i % data.length] / 255;
            const wave = Math.sin(i * 0.12 + frame * 0.035 * speed + ring) * (18 + value * 54);
            const y = cy + wave + (ring - 1) * 24;
            if (i === 0) context.moveTo(x, y);
            else context.lineTo(x, y);
          }
          context.stroke();
        }
      }

      frame += 1;
      raf = window.requestAnimationFrame(draw);
    };

    draw();
    return () => window.cancelAnimationFrame(raf);
  }, [accent, engine, playing, reducedMotion, speed, type]);

  return <canvas ref={ref} className="h-full w-full" aria-label="Audio visualizer" />;
};
