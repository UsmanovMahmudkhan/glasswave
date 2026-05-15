import { motion, useScroll, useTransform } from 'framer-motion';
import { Apple, MonitorDown } from 'lucide-react';
import heroLayer from '../assets/hero.png';
import { downloadLinks } from '../data/content';
import MagneticButton from './MagneticButton';
import ProductInterface from './ProductInterface';

export default function HeroSection() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 900], [0, 180]);
  const productY = useTransform(scrollY, [0, 900], [0, -90]);
  const opacity = useTransform(scrollY, [0, 620], [1, 0.28]);

  return (
    <section id="hero" className="relative min-h-[100svh] overflow-hidden pt-24">
      <motion.div
        aria-hidden="true"
        style={{ y: heroY, opacity }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_54%_18%,rgba(104,73,255,0.34),transparent_28%),radial-gradient(circle_at_78%_50%,rgba(47,211,255,0.16),transparent_30%),linear-gradient(180deg,rgba(4,6,12,0)_0%,#04060c_92%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 film-grain opacity-[0.13]" />
      <motion.img
        src={heroLayer}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, y: 40, rotate: -10 }}
        animate={{ opacity: 0.82, y: 0, rotate: -4 }}
        transition={{ duration: 1.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute left-[58%] top-[16%] hidden w-[22rem] -translate-x-1/2 opacity-80 blur-[0.2px] lg:block"
      />

      <div className="relative mx-auto grid min-h-[calc(100svh-6rem)] max-w-7xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[0.98fr_1.02fr] lg:pb-20">
        <motion.div style={{ y: heroY, opacity }} className="max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 54, filter: 'blur(16px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.05, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-5xl text-balance text-[clamp(3.55rem,7.2vw,7.2rem)] font-semibold leading-[0.92] text-white"
          >
            Hear your library become cinematic.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-2xl text-lg leading-8 text-white/68 sm:text-xl"
          >
            GlassWave is a privacy-first desktop music player that turns local files into immersive rooms, rich metadata, and focused playback for Windows and macOS.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col gap-4 sm:flex-row"
          >
            <MagneticButton href={downloadLinks.windows} icon={MonitorDown}>
              Download for Windows
            </MagneticButton>
            <MagneticButton href={downloadLinks.macos} icon={Apple} variant="secondary">
              Download for macOS
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: productY }}
          initial={{ opacity: 0, y: 80, rotateX: 12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-2xl lg:mt-24"
        >
          <div className="absolute -inset-6 rounded-[2.4rem] bg-cyan-200/10 blur-3xl" />
          <ProductInterface compact />
        </motion.div>
      </div>
    </section>
  );
}
