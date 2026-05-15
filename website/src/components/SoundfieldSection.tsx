import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { soundfieldCards } from '../data/content';
import { Reveal } from './Reveal';

function SoundOrb() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full border border-cyan-200/18"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 44, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-[10%] rounded-full border border-violet-300/16"
      />
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-[22%] rounded-full bg-[radial-gradient(circle_at_46%_42%,rgba(255,255,255,0.96),rgba(165,243,252,0.55)_15%,rgba(124,58,237,0.44)_42%,rgba(4,6,12,0)_72%)] blur-[1px]"
      />
      <div className="absolute inset-[29%] rounded-full border border-white/12 bg-ink-soft/76 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_100px_rgba(103,232,249,0.16)] backdrop-blur-xl">
        <div className="absolute inset-x-[24%] top-[26%] h-px bg-cyan-100/50" />
        <div className="absolute bottom-[28%] left-[24%] right-[24%] flex h-20 items-end gap-1.5">
          {Array.from({ length: 22 }).map((_, index) => (
            <motion.span
              key={index}
              animate={{ height: [`${18 + (index % 6) * 7}%`, `${56 + (index % 5) * 7}%`, `${18 + (index % 6) * 7}%`] }}
              transition={{ duration: 1.2 + index * 0.035, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full rounded-full bg-cyan-100/75"
            />
          ))}
        </div>
      </div>

      {soundfieldCards.map((card, index) => {
        const angle = index * 90 - 20;
        return (
          <div
            key={card.title}
            className="absolute left-1/2 top-1/2 hidden sm:block"
            style={{
              transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-15.8rem) rotate(${-angle}deg)`,
            }}
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4.5 + index * 0.35, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.055] text-cyan-100 shadow-[0_18px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl"
            >
              <card.icon className="h-6 w-6" strokeWidth={1.7} />
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

export default function SoundfieldSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-28 sm:py-36">
      <motion.div
        style={{ y, rotate }}
        className="absolute left-[-16rem] top-16 h-[34rem] w-[34rem] rounded-full border border-white/8 bg-white/[0.025] blur-[0.2px]"
      />
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div>
          <Reveal>
            <h2 className="text-[clamp(2.8rem,7vw,7rem)] font-semibold leading-[0.9] text-white">
              A visual soundfield for every local track.
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/62">
              GlassWave turns rooms, spectral motion, lyrics, and local metadata into a listening surface that moves with the track while staying calm enough for long sessions.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {soundfieldCards.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.05}>
                <article className="group rounded-[1.4rem] border border-white/9 bg-white/[0.035] p-5 transition duration-500 hover:-translate-y-1 hover:border-cyan-200/28 hover:bg-white/[0.06]">
                  <div className="flex items-center justify-between">
                    <card.icon className="h-5 w-5 text-cyan-200" strokeWidth={1.8} />
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/34">{card.value}</span>
                  </div>
                  <h3 className="mt-7 text-xl font-semibold text-white">{card.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/54">{card.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <SoundOrb />
        </Reveal>
      </div>
    </section>
  );
}
