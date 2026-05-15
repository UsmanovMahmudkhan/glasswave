import type { ComponentType, MouseEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import type { LucideProps } from 'lucide-react';

type MagneticButtonProps = {
  href: string;
  children: string;
  icon: ComponentType<LucideProps>;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
};

export default function MagneticButton({
  href,
  children,
  icon: Icon,
  variant = 'primary',
  onClick,
}: MagneticButtonProps) {
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 14, mass: 0.35 });
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 14, mass: 0.35 });

  function handleMouseMove(event: MouseEvent<HTMLAnchorElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.24);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.24);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  const classes =
    variant === 'primary'
      ? 'border-white/80 bg-white text-ink shadow-[0_0_44px_rgba(241,246,255,0.18)] hover:bg-cyan-50'
      : 'border-white/15 bg-white/[0.045] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-cyan-200/45 hover:bg-cyan-200/[0.08]';

  return (
    <motion.a
      href={href}
      download
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={{ x, y }}
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.97 }}
      className={`group inline-flex min-h-14 items-center justify-center gap-3 rounded-full border px-6 text-sm font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200 sm:px-7 ${classes}`}
    >
      <Icon className="h-5 w-5 transition duration-300 group-hover:scale-110" strokeWidth={1.8} />
      <span className="whitespace-nowrap">{children}</span>
    </motion.a>
  );
}
