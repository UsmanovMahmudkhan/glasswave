import { motion, useScroll, useTransform } from 'framer-motion';
import { storyBeats } from '../data/content';
import { Reveal, TextReveal } from './Reveal';

export default function ProductStory() {
  const { scrollYProgress } = useScroll();
  const lineScale = useTransform(scrollYProgress, [0.08, 0.38], [0, 1]);

  return (
    <section id="story" className="relative border-y border-white/8 bg-white/[0.015] py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.86fr_1.14fr]">
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <TextReveal className="max-w-xl text-[clamp(2.6rem,6vw,5.8rem)] font-semibold leading-[0.92] text-white">
              Built for the music you refused to stream away.
            </TextReveal>
          </div>

          <div className="relative space-y-8 lg:pl-14">
            <motion.div
              style={{ scaleY: lineScale, transformOrigin: 'top' }}
              className="absolute left-0 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-200 via-violet-300 to-transparent lg:block"
            />
            {storyBeats.map((beat, index) => (
              <Reveal key={beat.title} delay={index * 0.08}>
                <article className="group relative overflow-hidden rounded-[2rem] border border-white/9 bg-white/[0.035] p-7 shadow-[0_28px_100px_rgba(0,0,0,0.25)] transition duration-500 hover:border-cyan-200/24 hover:bg-white/[0.055] sm:p-9">
                  <div className="absolute right-6 top-5 text-[5rem] font-semibold leading-none text-white/[0.035] transition group-hover:text-cyan-100/[0.08]">
                    {beat.stat}
                  </div>
                  <h3 className="relative max-w-2xl text-2xl font-semibold text-white sm:text-4xl">
                    {beat.title}
                  </h3>
                  <p className="relative mt-5 max-w-2xl text-base leading-8 text-white/62 sm:text-lg">{beat.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
