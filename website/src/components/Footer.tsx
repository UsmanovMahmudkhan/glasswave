import { Apple, MonitorDown } from 'lucide-react';
import { downloadLinks, navItems } from '../data/content';

export default function Footer() {
  return (
    <footer className="border-t border-white/8 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <a href="#hero" className="inline-flex items-center gap-3">
            <span className="h-8 w-8 rounded-xl border border-white/12 bg-white/[0.045]" />
            <span className="text-sm font-semibold tracking-[0.16em] text-white">GLASSWAVE</span>
          </a>
          <p className="mt-3 max-w-md text-sm leading-6 text-white/46">
            A cinematic, privacy-first desktop player for local music libraries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/54">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </a>
          ))}
          <a href="#download" className="transition hover:text-white">
            Download
          </a>
        </div>

        <div className="flex gap-3">
          <a
            href={downloadLinks.windows}
            download
            aria-label="Download GlassWave for Windows"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:bg-white hover:text-ink"
          >
            <MonitorDown className="h-5 w-5" />
          </a>
          <a
            href={downloadLinks.macos}
            download
            aria-label="Download GlassWave for macOS"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:bg-white hover:text-ink"
          >
            <Apple className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
