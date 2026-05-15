import type { PropsWithChildren } from 'react';
import { motion } from 'framer-motion';

type RevealProps = PropsWithChildren<{
  className?: string;
  delay?: number;
}>;

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 42, filter: 'blur(12px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TextReveal({ children, className = '', delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.055,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {String(children)
        .split(' ')
        .map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            variants={{
              hidden: { y: '105%', opacity: 0 },
              show: { y: '0%', opacity: 1 },
            }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mr-[0.22em] inline-block overflow-hidden align-bottom"
          >
            {word}
          </motion.span>
        ))}
    </motion.div>
  );
}
