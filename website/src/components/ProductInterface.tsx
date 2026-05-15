import { motion } from 'framer-motion';
import { Activity, Music2, Pause, SkipForward, Volume2 } from 'lucide-react';

type ProductInterfaceProps = {
  compact?: boolean;
};

const tracks = ['Nocturne Drift', 'Silver Room', 'Focus Bloom', 'Afterglow'];

export default function ProductInterface({ compact = false }: ProductInterfaceProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#080a12]/88 shadow-[0_40px_140px_rgba(0,0,0,0.55)] backdrop-blur-xl ${
        compact ? 'p-4 sm:p-5' : 'p-4 sm:p-6'
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_22%,rgba(122,92,255,0.28),transparent_34%),radial-gradient(circle_at_20%_82%,rgba(66,220,255,0.15),transparent_32%)]" />
      <div className="relative grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
        <aside className="hidden rounded-[1.35rem] border border-white/8 bg-white/[0.035] p-4 lg:block">
          <div className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/38">
            <Activity className="h-4 w-4 text-cyan-200/70" />
            Rooms
          </div>
          <div className="space-y-2">
            {['Aurora', 'Focus', 'Lyrics', 'Library'].map((item, index) => (
              <div
                key={item}
                className={`rounded-2xl px-4 py-3 text-sm ${
                  index === 0 ? 'bg-white text-ink' : 'text-white/62 hover:bg-white/[0.05]'
                }`}
              >
                {item}
              </div>
            ))}
          </div>
        </aside>

        <div className="min-w-0">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-100/58">Now playing</p>
              <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">Aurora Room</h3>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow-[0_0_28px_rgba(255,255,255,0.22)]">
              <Pause className="h-4 w-4 fill-current" />
            </div>
          </div>

          <div className="relative mb-5 aspect-[1.55] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#101421]">
            <motion.div
              animate={{ scale: [1, 1.08, 1], rotate: [0, 2, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-[-16%] bg-[radial-gradient(circle_at_48%_42%,rgba(255,255,255,0.42),transparent_8%),radial-gradient(circle_at_50%_48%,rgba(108,83,255,0.85),transparent_22%),radial-gradient(circle_at_40%_70%,rgba(48,217,255,0.48),transparent_30%),linear-gradient(135deg,#070914,#191429_48%,#07131d)]"
            />
            <div className="absolute inset-x-8 bottom-7 h-px bg-white/30" />
            <div className="absolute bottom-6 left-8 right-8 flex items-end gap-1.5">
              {Array.from({ length: 28 }).map((_, index) => (
                <motion.span
                  key={index}
                  animate={{ height: [`${20 + (index % 7) * 5}%`, `${42 + (index % 9) * 5}%`, `${20 + (index % 7) * 5}%`] }}
                  transition={{ duration: 1.4 + (index % 5) * 0.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-full rounded-full bg-cyan-100/70"
                />
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <Music2 className="h-4 w-4 text-cyan-200" />
                <p className="truncate text-sm font-medium text-white">Vesper Lights - Nocturne Drift</p>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  animate={{ width: ['18%', '72%', '18%'] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full rounded-full bg-cyan-200"
                />
              </div>
            </div>
            <div className="flex items-center gap-3 text-white/72">
              <SkipForward className="h-5 w-5" />
              <Volume2 className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>

      {!compact ? (
        <div className="relative mt-5 grid gap-3 sm:grid-cols-4">
          {tracks.map((track, index) => (
            <div key={track} className="rounded-2xl border border-white/8 bg-white/[0.035] p-3">
              <div className="mb-3 h-10 rounded-xl bg-gradient-to-br from-cyan-200/30 via-violet-400/25 to-transparent" />
              <p className="truncate text-xs font-medium text-white/72">{track}</p>
              <p className="mt-1 text-[0.68rem] uppercase tracking-[0.18em] text-white/32">Local file</p>
              <span className="sr-only">Preview track {index + 1}</span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
