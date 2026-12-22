import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CLUB_PARTNERS } from '../data/clubData';
import { BlurText } from './ui/BlurText';
import { DecryptedText } from './ui/DecryptedText';
import { Magnet } from './ui/Magnet';

export function PartnersSection() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section
      id="partners"
      className="bg-[#050505] py-24 lg:py-32 px-6 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold uppercase tracking-tight leading-[0.86] text-white">
            <BlurText text="PAST COLLABS." />
          </h2>

          <Magnet strength={0.2}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-white hover:bg-[#f2f2ef] hover:text-black font-mono text-xs uppercase tracking-[0.12em] transition-colors"
            >
              <span>Collab with us</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </Magnet>
        </div>

        {/* Full-width kinetic hover-invert editorial rows */}
        <div
          className="divide-y divide-white/15 border-y border-white/15"
          onMouseLeave={() => setHovered(null)}
        >
          {CLUB_PARTNERS.map((partner, idx) => {
            const isActive = hovered === partner.id;
            const someoneHovered = hovered !== null;

            return (
              <motion.article
                key={partner.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setHovered(partner.id);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse') setHovered(null);
                }}
                onClick={() => setHovered(isActive ? null : partner.id)}
                className={`relative overflow-hidden transition-colors duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#f2f2ef] text-black pixel-grid-light'
                    : 'bg-transparent text-white'
                } ${someoneHovered && !isActive ? 'opacity-45' : 'opacity-100'}`}
              >
                <div className="py-8 sm:py-10 px-3 sm:px-6 grid lg:grid-cols-12 gap-4 lg:gap-8 items-center">
                  {/* Index + Giant Partner Name */}
                  <div className="lg:col-span-7 flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={`font-mono text-xs tabular-nums transition-colors ${
                        isActive ? 'text-black/50' : 'text-white/40'
                      }`}
                    >
                      0{idx + 1}
                    </span>

                    <motion.h3
                      animate={{ x: isActive ? 10 : 0 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className={`font-display font-extrabold uppercase tracking-tight leading-[0.86] text-[clamp(2.2rem,5.8vw,4.8rem)] break-words transition-colors ${
                        isActive ? 'text-black' : 'text-white'
                      }`}
                    >
                      {partner.name}
                    </motion.h3>
                  </div>

                  {/* Role + Description */}
                  <div className="lg:col-span-5 space-y-1.5 pl-8 lg:pl-0">
                    <p
                      className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                        isActive ? 'text-black/65' : 'text-white/50'
                      }`}
                    >
                      <DecryptedText
                        text={`${partner.type} · ${partner.location}`}
                        speed={22}
                      />
                    </p>
                    <p
                      className={`text-sm sm:text-[15px] leading-relaxed transition-colors ${
                        isActive ? 'text-black/80' : 'text-white/65'
                      }`}
                    >
                      {partner.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
