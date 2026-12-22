import { motion } from 'motion/react';
import { POINTS_TO_NOTE } from '../data/clubData';
import { BlurText } from './ui/BlurText';
import { SpotlightCard } from './ui/SpotlightCard';

export function PlaybookSection() {
  return (
    <section id="playbook" className="bg-[#050505] py-20 lg:py-24 px-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="space-y-3">
          <h2 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.88] text-white">
            <BlurText text="POINTS TO NOTE." />
          </h2>
        </div>

        <div className="grid gap-3">
          {POINTS_TO_NOTE.map((note, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
            >
              <SpotlightCard
                spotlightColor="rgba(255,255,255,0.12)"
                className="group rounded-2xl bg-[#0d0d0d] border border-white/10 hover:border-white/35 transition-colors px-5 sm:px-7 py-5"
              >
                <div className="flex items-start gap-4 sm:gap-5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#f2f2ef] text-black font-mono text-xs font-bold tabular-nums shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-sm sm:text-base text-white/80 group-hover:text-white leading-relaxed transition-colors">
                    {note}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
