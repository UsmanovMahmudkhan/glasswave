import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { downloadLinks, navItems } from '../data/content';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed left-0 right-0 top-0 z-50 transition duration-500 ${
        scrolled ? 'border-b border-white/10 bg-ink/72 shadow-[0_18px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#hero" onClick={closeMenu} className="group flex items-center gap-3" aria-label="GlassWave home">
          <span className="relative h-9 w-9 overflow-hidden rounded-xl border border-white/12 bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
            <span className="absolute inset-x-1 bottom-1 h-3 rounded-lg bg-violet-400/80 blur-[1px]" />
            <span className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-md border border-white/60" />
          </span>
          <span className="text-sm font-semibold tracking-[0.16em] text-white">GLASSWAVE</span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-white/62 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={downloadLinks.macos}
            download
            className="rounded-full border border-white/12 px-4 py-2 text-sm font-medium text-white/74 transition hover:border-cyan-200/35 hover:text-white"
          >
            macOS Preview
          </a>
          <a
            href={downloadLinks.windows}
            download
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-cyan-50"
          >
            Windows
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.045] text-white transition hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200 lg:hidden"
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mx-4 mb-4 rounded-[1.6rem] border border-white/10 bg-ink-soft/94 p-4 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl lg:hidden"
          >
            <div className="grid gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-2xl px-4 py-3 text-base font-medium text-white/78 transition hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <a
                href={downloadLinks.windows}
                download
                onClick={closeMenu}
                className="rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-ink"
              >
                Download for Windows
              </a>
              <a
                href={downloadLinks.macos}
                download
                onClick={closeMenu}
                className="rounded-full border border-white/14 px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Download macOS Preview
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
