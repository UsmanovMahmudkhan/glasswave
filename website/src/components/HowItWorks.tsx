import { motion } from 'framer-motion';
import { steps } from '../data/content';
import { Reveal } from './Reveal';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden border-y border-white/8 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
          <Reveal>
            <h2 className="text-[clamp(2.6rem,6vw,6.2rem)] font-semibold leading-[0.92] text-white">
              From folder to full-screen feeling.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-2xl text-lg leading-8 text-white/62">
              The onboarding path stays simple, but the payoff feels tactile: scan, shape the room, and play from an interface that reacts with restraint.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {steps.map((step, index) => (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.78, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative min-h-[25rem] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] p-7 shadow-[0_30px_120px_rgba(0,0,0,0.26)] sm:p-8"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-200 via-violet-300 to-transparent" />
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white/34">0{index + 1}</span>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-ink">
                  <step.icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
              </div>
              <h3 className="mt-24 text-3xl font-semibold leading-tight text-white">{step.title}</h3>
              <p className="mt-5 text-base leading-7 text-white/58">{step.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
