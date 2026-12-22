import { motion } from 'motion/react';
import { TEAM_MEMBERS } from '../data/clubData';
import { BlurText } from './ui/BlurText';
import { DecryptedText } from './ui/DecryptedText';
import { TiltedCard } from './ui/TiltedCard';

export function TeamSection() {
  return (
    <section id="team" className="bg-[#0b0b0b] border-y border-white/10 py-24 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
          <div className="space-y-3">
            <h2 className="font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-tight leading-[0.88] text-white">
              <BlurText text="THE PEOPLE RUNNING IT." />
            </h2>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/55">
            0{TEAM_MEMBERS.length} Crew Leads
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.figure
              key={member.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <TiltedCard maxTilt={10} className="rounded-2xl">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#141414] border border-white/12 group-hover:border-white/60 transition-colors">
                  <img
                    src={member.photo}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top bw-hero-film group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
                  />
                  <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 font-mono text-[10px] text-white tabular-nums">
                    {member.index}
                  </span>
                  <figcaption className="absolute bottom-3 left-3 right-3">
                    <span className="block font-display text-2xl font-extrabold uppercase tracking-tight text-white leading-none">
                      <DecryptedText text={member.name} speed={24} />
                    </span>
                  </figcaption>
                </div>
              </TiltedCard>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
