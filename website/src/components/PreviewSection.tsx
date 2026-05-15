import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { previewStats } from '../data/content';
import ProductInterface from './ProductInterface';
import { Reveal } from './Reveal';

export default function PreviewSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [110, -100]);

  return (
    <section ref={sectionRef} id="preview" className="relative overflow-hidden py-28 sm:py-36">
      <motion.div
        style={{ y }}
        className="absolute right-[-8rem] top-16 h-[36rem] w-[36rem] rounded-full bg-cyan-300/10 blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.18fr_0.82fr] lg:items-center">
          <Reveal>
            <ProductInterface />
          </Reveal>

          <div>
            <Reveal>
              <h2 className="text-[clamp(2.7rem,6vw,6.4rem)] font-semibold leading-[0.9] text-white">
                A real desktop surface, not another file grid.
              </h2>
              <p className="mt-7 text-lg leading-8 text-white/62">
                The product preview carries the same ideas as the app: room-based navigation, responsive ambience, playback focus, and a local library that stays close.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {previewStats.map((stat, index) => (
                <Reveal key={stat.label} delay={index * 0.07}>
                  <div className="rounded-[1.4rem] border border-white/9 bg-white/[0.035] p-5">
                    <p className="text-3xl font-semibold text-white">{stat.value}</p>
                    <p className="mt-2 text-sm text-white/48">{stat.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
