import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { CLUB_INFO, HERO_FRAMES, MARQUEE_ITEMS } from '../data/clubData';
import { PixelHeart } from './PixelHeart';
import { BlurText } from './ui/BlurText';
import { DecryptedText } from './ui/DecryptedText';
import { Magnet } from './ui/Magnet';
import { VelocityScrollBand } from './ui/VelocityScrollBand';

interface HeroProps {
  onContactClick: () => void;
}

export function Hero({ onContactClick }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Subtle mouse-driven parallax for the full-bleed backdrop
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const bgX = useSpring(mx, { stiffness: 120, damping: 24 });
  const bgY = useSpring(my, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_FRAMES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const px = (e.clientX / window.innerWidth - 0.5) * -22;
    const py = (e.clientY / window.innerHeight - 0.5) * -14;
    mx.set(px);
    my.set(py);
  };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      onPointerCancel={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative bg-[#050505] overflow-hidden"
    >
      {/* Full-bleed unobstructed editorial stage */}
      <div className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-28 pb-10">
        {/* Layer 1: Smooth crossfading monochrome photography (no zoom snap) */}
        <motion.div
          style={{ x: bgX, y: bgY }}
          className="absolute -inset-6 pointer-events-none"
        >
          <div className="relative w-full h-full animate-hero-breath">
            {HERO_FRAMES.map((frame, idx) => {
              const isActive = idx === activeIndex;
              return (
                <img
                  key={frame.id}
                  src={frame.src}
                  alt={frame.alt}
                  aria-hidden={!isActive}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover ${frame.objectPosition} bw-hero-film select-none transition-opacity duration-1000 ease-in-out ${
                    isActive ? 'opacity-90' : 'opacity-0'
                  }`}
                />
              );
            })}
          </div>
        </motion.div>

        {/* Layer 2: Restrained editorial gradient scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-black/15 to-[#050505]/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050505]/25 via-transparent to-transparent"
        />

        {/* Layer 3: Film grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 film-grain opacity-[0.16] mix-blend-overlay"
        />

        {/* Layer 4: Foreground lockup — centered poster composition */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 flex-1 flex flex-col items-center justify-center text-center py-8">
          <div className="flex flex-col items-center gap-6 sm:gap-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 max-w-full px-4 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.14em] text-white"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-dot" />
              <DecryptedText text={CLUB_INFO.cityShort} animateOnMount />
              <span className="text-white/40">/</span>
              <a
                href={CLUB_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline underline-offset-4"
              >
                <DecryptedText text={CLUB_INFO.handle} animateOnMount speed={22} />
              </a>
            </motion.div>

            {/* Giant centered interactive wordmark */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-extrabold text-white uppercase leading-[0.82] tracking-[-0.035em] text-[clamp(3.6rem,15vw,12.5rem)] flex items-center justify-center gap-x-[0.05em] drop-shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
            >
              <span className="inline-flex">
                {'BRAVE'.split('').map((ch, i) => (
                  <motion.span
                    key={i}
                    whileHover={{ y: -12, scale: 1.06 }}
                    whileTap={{ y: -12, scale: 1.08 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 18 }}
                    className="inline-block cursor-pointer select-none"
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
              <motion.span
                whileHover={{ scale: 1.18, rotate: -6 }}
                whileTap={{ scale: 1.22, rotate: -8 }}
                transition={{ type: 'spring', stiffness: 400, damping: 14 }}
                className="inline-flex cursor-pointer select-none"
              >
                <PixelHeart
                  variant="light"
                  className="w-[0.78em] h-[0.66em] inline-block -translate-y-[0.03em] shrink-0 drop-shadow-[0_0_24px_rgba(255,255,255,0.3)]"
                />
              </motion.span>
              <motion.span
                whileHover={{ y: -12, scale: 1.06 }}
                whileTap={{ y: -12, scale: 1.08 }}
                transition={{ type: 'spring', stiffness: 450, damping: 18 }}
                className="inline-block cursor-pointer select-none"
              >
                S
              </motion.span>
              <span className="sr-only"> — Bravehearts Run Club</span>
            </motion.h1>

            <p className="text-lg sm:text-2xl text-white/90 font-normal leading-snug max-w-xl drop-shadow-[0_4px_18px_rgba(0,0,0,0.7)]">
              <BlurText
                text="Run with us. Stay for the people. Sunday mornings in Nashik."
                className="justify-center"
                delay={0.2}
                stepDelay={0.05}
              />
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Magnet strength={0.24}>
                <a
                  href={CLUB_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#f2f2ef] text-black hover:bg-white font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-colors shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
                >
                  <span>Join WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnet>

              <Magnet strength={0.2}>
                <button
                  type="button"
                  onClick={onContactClick}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-white/30 bg-black/45 backdrop-blur-md text-white hover:border-white hover:bg-white/10 font-mono text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  <span>Explore / Collab</span>
                  <ArrowDownRight className="w-4 h-4" />
                </button>
              </Magnet>
            </div>
          </div>
        </div>

        {/* Bottom minimal bar */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 pt-6 border-t border-white/15 flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.16em] text-white/65">
          <span>Scroll to explore</span>
        </div>
      </div>

      {/* Single Refined Scroll-Velocity Marquee Band */}
      <VelocityScrollBand items={MARQUEE_ITEMS} baseVelocity={-1.8} />
    </section>
  );
}
