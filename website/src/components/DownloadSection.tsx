import { Apple, MonitorDown } from 'lucide-react';
import { downloadLinks } from '../data/content';
import MagneticButton from './MagneticButton';
import { Reveal } from './Reveal';

export default function DownloadSection() {
  return (
    <section id="download" className="relative overflow-hidden border-y border-white/8 py-28 sm:py-36">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.12),transparent_24%),radial-gradient(circle_at_18%_76%,rgba(105,82,255,0.22),transparent_34%),radial-gradient(circle_at_82%_70%,rgba(60,216,255,0.14),transparent_30%)]" />
      <div className="relative mx-auto max-w-6xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="mx-auto max-w-5xl text-balance text-[clamp(3.6rem,10vw,9.5rem)] font-semibold leading-[0.84] text-white">
            Download the player your library has been waiting for.
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/66">
            Install GlassWave on Windows or macOS and bring your local collection into a calmer, richer listening environment.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <MagneticButton href={downloadLinks.windows} icon={MonitorDown}>
            Download for Windows
          </MagneticButton>
          <MagneticButton href={downloadLinks.macos} icon={Apple} variant="secondary">
            Download for macOS
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}
