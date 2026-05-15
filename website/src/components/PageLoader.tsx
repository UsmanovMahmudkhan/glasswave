import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
          aria-label="Loading GlassWave landing page"
        >
          <div className="relative flex flex-col items-center gap-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.3, repeat: Infinity, ease: 'linear' }}
              className="h-16 w-16 rounded-[1.35rem] border border-white/20 bg-white/[0.035] shadow-[0_0_80px_rgba(132,92,255,0.28)]"
            >
              <div className="mx-auto mt-7 h-2 w-9 rounded-full bg-cyan-200" />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xs font-semibold uppercase tracking-[0.4em] text-white/56"
            >
              GlassWave
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
