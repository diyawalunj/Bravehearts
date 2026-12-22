import { ArrowUpRight } from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';
import { BlurText } from './ui/BlurText';
import { DecryptedText } from './ui/DecryptedText';
import { Magnet } from './ui/Magnet';

export function ContactSection() {
  return (
    <section id="contact" className="bg-[#050505] text-white py-24 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold uppercase tracking-tight leading-[0.86] text-white">
              <BlurText text="SEE YOU AT DAWN." />
            </h2>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/55">
            {CLUB_INFO.city}
          </p>
        </div>

        <div className="divide-y divide-white/15 border-y border-white/15">
          <a
            href={CLUB_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group py-8 sm:py-10 flex items-center justify-between gap-4 px-2 sm:px-6 hover:bg-[#f2f2ef] hover:text-black transition-colors duration-200"
          >
            <div className="space-y-1 min-w-0">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-white/50 group-hover:text-black/60">
                WhatsApp
              </span>
              <p className="font-display text-[clamp(1.9rem,6vw,3.75rem)] font-extrabold uppercase tracking-tight leading-none">
                <DecryptedText text="Join the Group" speed={22} />
              </p>
            </div>
            <Magnet strength={0.3} className="shrink-0">
              <span className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/25 group-hover:border-black group-hover:bg-black group-hover:text-white transition-colors">
                <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </span>
            </Magnet>
          </a>

          <a
            href={CLUB_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group py-8 sm:py-10 flex items-center justify-between gap-4 px-2 sm:px-6 hover:bg-[#f2f2ef] hover:text-black transition-colors duration-200"
          >
            <div className="space-y-1 min-w-0">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-white/50 group-hover:text-black/60">
                Instagram
              </span>
              <p className="font-display text-[clamp(1.5rem,5.4vw,3.75rem)] font-extrabold uppercase tracking-tight leading-none break-all sm:break-normal">
                <DecryptedText text={CLUB_INFO.handle} speed={22} />
              </p>
            </div>
            <Magnet strength={0.3} className="shrink-0">
              <span className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/25 group-hover:border-black group-hover:bg-black group-hover:text-white transition-colors">
                <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </span>
            </Magnet>
          </a>

          <a
            href={CLUB_INFO.emailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group py-8 sm:py-10 flex items-center justify-between gap-4 px-2 sm:px-6 hover:bg-[#f2f2ef] hover:text-black transition-colors duration-200"
          >
            <div className="space-y-1 min-w-0">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-white/50 group-hover:text-black/60">
                Email
              </span>
              <p className="font-display text-[clamp(1.45rem,5.2vw,3.75rem)] font-extrabold uppercase tracking-tight leading-none break-all sm:break-normal">
                <DecryptedText text={CLUB_INFO.email} speed={22} />
              </p>
            </div>
            <Magnet strength={0.3} className="shrink-0">
              <span className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/25 group-hover:border-black group-hover:bg-black group-hover:text-white transition-colors">
                <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </span>
            </Magnet>
          </a>
        </div>
      </div>
    </section>
  );
}
