import { motion } from 'framer-motion';
import { features } from '../data/content';
import { Reveal } from './Reveal';

export default function FeaturesSection() {
  return (
    <section id="features" className="relative overflow-hidden py-28 sm:py-36">
      <div className="absolute left-1/2 top-0 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="text-[clamp(2.8rem,7vw,7rem)] font-semibold leading-[0.9] text-white">
            A desktop player with atmosphere and backbone.
          </h2>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/62">
            Every detail is tuned for people who keep a real library: privacy, metadata, lyrics, mood, and polished playback in one focused app.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-white/9 bg-white/10 md:grid-cols-2">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.36 }}
              transition={{ duration: 0.75, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group min-h-[18rem] bg-ink-soft p-7 transition duration-500 hover:bg-[#111524] sm:p-9"
            >
              <div className="mb-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.045] text-cyan-200 transition duration-500 group-hover:scale-110 group-hover:bg-cyan-200 group-hover:text-ink">
                <feature.icon className="h-5 w-5" strokeWidth={1.8} />
              </div>
              <h3 className="text-2xl font-semibold text-white">{feature.title}</h3>
              <p className="mt-4 max-w-md text-base leading-7 text-white/58">{feature.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
