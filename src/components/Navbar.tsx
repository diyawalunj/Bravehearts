import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';
import { Magnet } from './ui/Magnet';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'team', label: 'Crew', href: '#team' },
  { id: 'partners', label: 'Partners', href: '#partners' },
  { id: 'contact', label: 'Contact Us', href: '#contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 pt-4 pointer-events-none">
      <div className="max-w-7xl mx-auto grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-4">
        {/* Left spacer to keep nav pill centered on desktop */}
        <div className="hidden md:block" aria-hidden="true" />

        {/* Center floating glass pill nav (beUI shared layoutId indicator) */}
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto hidden md:flex items-center gap-1 p-1 rounded-full bg-black/65 backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={`relative px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] transition-colors whitespace-nowrap ${
                  isActive ? 'text-black font-semibold' : 'text-white/75 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#f2f2ef]"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Magnetic CTA pill + Mobile menu toggle */}
        <div className="pointer-events-auto flex items-center justify-end gap-2 shrink-0 justify-self-end">
          <Magnet strength={0.25} className="hidden sm:inline-block">
            <a
              href={CLUB_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#f2f2ef] text-black hover:bg-white font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors shadow-[0_8px_24px_rgba(0,0,0,0.4)] whitespace-nowrap"
            >
              <span>Join Us!</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </Magnet>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/75 backdrop-blur-xl border border-white/20 text-white cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Animated mobile sheet with tap-outside backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
              className="pointer-events-auto md:hidden fixed inset-0 bg-black/50 backdrop-blur-[2px] -z-10"
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className="pointer-events-auto md:hidden mt-3 max-w-sm ml-auto rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-2xl border border-white/15 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.75)]"
            >
              <nav className="flex flex-col">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => {
                      setActiveId(link.id);
                      setMenuOpen(false);
                    }}
                    className="px-4 py-3 rounded-xl font-display text-2xl font-bold uppercase tracking-tight text-white hover:bg-white hover:text-black active:bg-white active:text-black transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={CLUB_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 w-full inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#f2f2ef] text-black font-mono text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  <span>Join Us!</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
