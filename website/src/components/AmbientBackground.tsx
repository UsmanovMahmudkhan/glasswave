import { useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { ambientIcons } from '../data/content';

export default function AmbientBackground() {
  const pointerX = useSpring(useMotionValue(50), { stiffness: 38, damping: 20, mass: 0.9 });
  const pointerY = useSpring(useMotionValue(38), { stiffness: 38, damping: 20, mass: 0.9 });
  const pointerLeft = useMotionTemplate`${pointerX}%`;
  const pointerTop = useMotionTemplate`${pointerY}%`;

  useEffect(() => {
    function onMove(event: PointerEvent) {
      pointerX.set((event.clientX / window.innerWidth) * 100);
      pointerY.set((event.clientY / window.innerHeight) * 100);
    }

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [pointerX, pointerY]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <motion.div
        style={{ left: pointerLeft, top: pointerTop }}
        className="absolute h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200/8 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, 42, -24, 0], y: [0, -28, 36, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-[-12rem] top-[-10rem] h-[34rem] w-[34rem] rounded-full bg-violet-600/18 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -38, 26, 0], y: [0, 40, -20, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[4rem] right-[-14rem] h-[38rem] w-[38rem] rounded-full bg-cyan-400/10 blur-3xl"
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.032)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.032)_1px,transparent_1px)] bg-[size:84px_84px] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_76%,transparent)]" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />

      {ambientIcons.map((Icon, index) => (
        <motion.div
          key={index}
          animate={{ y: [0, -20, 0], opacity: [0.12, 0.28, 0.12] }}
          transition={{ duration: 5 + index * 0.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute hidden text-white/20 lg:block"
          style={{
            left: `${10 + ((index * 17) % 78)}%`,
            top: `${18 + ((index * 13) % 64)}%`,
          }}
        >
          <Icon className="h-5 w-5" strokeWidth={1.4} />
        </motion.div>
      ))}
    </div>
  );
}
