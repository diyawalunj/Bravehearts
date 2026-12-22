import { motion } from 'motion/react';
import { BlurText } from './ui/BlurText';
import { CountUp } from './ui/CountUp';

const STATS = [
  { value: 2025, from: 2018, suffix: '', label: 'Started' },
  { value: 50, from: 0, suffix: '+', label: 'Events' },
  { text: 'FREE', label: 'For Everyone' },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#080808] border-b border-white/10 py-24 lg:py-28 px-6"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Row: Title + Inline Stats */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-white/10">
          <div className="space-y-3">
            <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl font-extrabold uppercase tracking-tight leading-[0.84] text-white">
              <BlurText text="ABOUT US" />
            </h2>
          </div>

          <div className="flex flex-wrap items-end gap-8 sm:gap-12">
            {STATS.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                  {stat.label}
                </p>
                <p className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-white">
                  {'text' in stat && stat.text ? (
                    stat.text
                  ) : (
                    <CountUp
                      from={stat.from ?? 0}
                      to={stat.value ?? 0}
                      suffix={stat.suffix ?? ''}
                    />
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Split: Summarised Paragraph Left + Photo Right */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-4 text-sm sm:text-base text-white/75 leading-relaxed"
          >
            <p className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight leading-none text-white pb-1">
              More than a run. It&apos;s a whole vibe.
            </p>
            <p>
              What started in 2025 as a few friends running together has grown
              into a community of 500+ runners, fitness enthusiasts and people
              who simply love showing up for a good time.
            </p>
            <p>
              With 50+ events, exciting brand collaborations and unforgettable
              experiences, Bravehearts Run Club (BRC) is bringing people
              together through movement, fun and friendship.
            </p>
            <p>
              From themed runs and fitness challenges to games, food, music and
              everything in between, we&apos;re making fitness less about
              competition and more about connection.
            </p>
            <p>
              Our goal? To build a fitness and lifestyle community that goes
              beyond Nashik, creates unforgettable experiences and turns
              strangers into lifelong friends.
            </p>
            <p>
              No experience needed. No fitness goals required. Just bring
              yourself and the energy to show up.
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-white pt-1">
              Run with us. Stay for the people.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/15 bg-black"
          >
            <img
              src="/src/assets/images/brc_hero_01_banner_crowd.jpg"
              alt="Bravehearts Run Club community holding the BRC banner"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_38%] bw-hero-film"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
